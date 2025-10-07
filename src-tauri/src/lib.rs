use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::fs::File;
use std::io::{Read, Write};
use std::path::PathBuf;
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::Duration;
use sysinfo::System;
use tauri::{AppHandle, Emitter};

// ==================== Timer State ====================

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "PascalCase")]
enum TimerState {
    Stopped,
    Running,
    Paused,
    Break,
}

#[derive(Debug, Clone, Serialize)]
struct TimerTick {
    state: String,
    remaining_time: u32,
}

// ==================== Todo State ====================

#[derive(Debug, Clone, Serialize, Deserialize)]
struct Todo {
    id: u32,
    content: String,
    completed: bool,
    priority: u32,
}

// ==================== App Usage Monitoring ====================

#[derive(Debug, Clone, Serialize)]
struct AppUsage {
    app_name: String,
    usage_seconds: u64,
}

// ==================== Global State ====================

struct AppState {
    timer_state: Arc<Mutex<TimerState>>,
    timer_remaining: Arc<Mutex<u32>>,
    todos: Arc<Mutex<Vec<Todo>>>,
    app_usage: Arc<Mutex<HashMap<String, u64>>>,
    monitoring_active: Arc<Mutex<bool>>,
}

// ==================== Helper Functions ====================

fn get_todos_path() -> PathBuf {
    let mut path = std::env::current_dir().unwrap_or_default();
    path.push("todos.json");
    path
}

fn load_todos() -> Vec<Todo> {
    let path = get_todos_path();
    if let Ok(mut file) = File::open(&path) {
        let mut contents = String::new();
        if file.read_to_string(&mut contents).is_ok() {
            if let Ok(todos) = serde_json::from_str(&contents) {
                return todos;
            }
        }
    }
    Vec::new()
}

fn save_todos(todos: &Vec<Todo>) -> Result<(), String> {
    let path = get_todos_path();
    let json = serde_json::to_string_pretty(todos).map_err(|e| e.to_string())?;
    let mut file = File::create(&path).map_err(|e| e.to_string())?;
    file.write_all(json.as_bytes())
        .map_err(|e| e.to_string())?;
    Ok(())
}

// ==================== Timer Commands ====================

#[tauri::command]
fn start_timer(state: tauri::State<AppState>, app_handle: AppHandle) -> Result<(), String> {
    let timer_state = state.timer_state.clone();
    let timer_remaining = state.timer_remaining.clone();
    let app_usage = state.app_usage.clone();
    let monitoring_active = state.monitoring_active.clone();

    // Set timer to running with 25 minutes (1500 seconds)
    {
        let mut ts = timer_state.lock().unwrap();
        *ts = TimerState::Running;
        let mut tr = timer_remaining.lock().unwrap();
        *tr = 1500; // 25 minutes
    }

    // Start monitoring thread
    {
        let mut monitoring = monitoring_active.lock().unwrap();
        *monitoring = true;
    }

    let monitoring_app_handle = app_handle.clone();
    let monitoring_app_usage = app_usage.clone();
    let monitoring_active_clone = monitoring_active.clone();

    thread::spawn(move || {
        let mut sys = System::new_all();

        while *monitoring_active_clone.lock().unwrap() {
            sys.refresh_all();

            // Get active window process (simplified - just track all processes)
            for (_, process) in sys.processes() {
                let process_name = process.name().to_str().unwrap_or("").to_string();
                if !process_name.is_empty() {
                    let mut usage = monitoring_app_usage.lock().unwrap();
                    *usage.entry(process_name).or_insert(0) += 5;
                }
            }

            thread::sleep(Duration::from_secs(5));
        }
    });

    // Start timer thread
    thread::spawn(move || {
        loop {
            thread::sleep(Duration::from_secs(1));

            let current_state = {
                let ts = timer_state.lock().unwrap();
                ts.clone()
            };

            match current_state {
                TimerState::Running | TimerState::Break => {
                    let mut remaining = timer_remaining.lock().unwrap();
                    if *remaining > 0 {
                        *remaining -= 1;

                        let state_str = match current_state {
                            TimerState::Running => "Running",
                            TimerState::Break => "Break",
                            _ => "Stopped",
                        };

                        let tick = TimerTick {
                            state: state_str.to_string(),
                            remaining_time: *remaining,
                        };

                        let _ = app_handle.emit("timer-tick", tick);
                    } else {
                        // Timer finished
                        let mut ts = timer_state.lock().unwrap();
                        match *ts {
                            TimerState::Running => {
                                // Switch to break
                                *ts = TimerState::Break;
                                drop(ts);
                                let mut remaining = timer_remaining.lock().unwrap();
                                *remaining = 300; // 5 minutes break

                                // Stop monitoring
                                let mut monitoring = monitoring_active.lock().unwrap();
                                *monitoring = false;

                                let _ = app_handle.emit(
                                    "timer-tick",
                                    TimerTick {
                                        state: "Break".to_string(),
                                        remaining_time: 300,
                                    },
                                );
                            }
                            TimerState::Break => {
                                // Break finished, stop timer
                                *ts = TimerState::Stopped;
                                drop(ts);
                                let mut remaining = timer_remaining.lock().unwrap();
                                *remaining = 0;

                                let _ = app_handle.emit(
                                    "timer-tick",
                                    TimerTick {
                                        state: "Stopped".to_string(),
                                        remaining_time: 0,
                                    },
                                );
                                break;
                            }
                            _ => break,
                        }
                    }
                }
                TimerState::Stopped => break,
                TimerState::Paused => {
                    // Do nothing, just wait
                }
            }
        }
    });

    Ok(())
}

#[tauri::command]
fn pause_timer(state: tauri::State<AppState>) -> Result<(), String> {
    let mut timer_state = state.timer_state.lock().unwrap();
    match *timer_state {
        TimerState::Running | TimerState::Break => {
            *timer_state = TimerState::Paused;
            Ok(())
        }
        _ => Err("Timer is not running".to_string()),
    }
}

#[tauri::command]
fn reset_timer(state: tauri::State<AppState>) -> Result<(), String> {
    {
        let mut timer_state = state.timer_state.lock().unwrap();
        *timer_state = TimerState::Stopped;
    }
    {
        let mut timer_remaining = state.timer_remaining.lock().unwrap();
        *timer_remaining = 0;
    }
    {
        let mut monitoring = state.monitoring_active.lock().unwrap();
        *monitoring = false;
    }
    {
        let mut app_usage = state.app_usage.lock().unwrap();
        app_usage.clear();
    }
    Ok(())
}

#[tauri::command]
fn get_timer_state(state: tauri::State<AppState>) -> Result<TimerTick, String> {
    let timer_state = state.timer_state.lock().unwrap();
    let timer_remaining = state.timer_remaining.lock().unwrap();

    let state_str = match *timer_state {
        TimerState::Running => "Running",
        TimerState::Paused => "Paused",
        TimerState::Break => "Break",
        TimerState::Stopped => "Stopped",
    };

    Ok(TimerTick {
        state: state_str.to_string(),
        remaining_time: *timer_remaining,
    })
}

// ==================== Todo Commands ====================

#[tauri::command]
fn get_todos(state: tauri::State<AppState>) -> Result<Vec<Todo>, String> {
    let todos = state.todos.lock().unwrap();
    Ok(todos.clone())
}

#[tauri::command]
fn add_todo(content: String, state: tauri::State<AppState>) -> Result<(), String> {
    let mut todos = state.todos.lock().unwrap();
    let id = todos.iter().map(|t| t.id).max().unwrap_or(0) + 1;

    let new_todo = Todo {
        id,
        content,
        completed: false,
        priority: 1,
    };

    todos.push(new_todo);
    // Removed: save_todos(&todos)?;
    // Will save on app exit only

    Ok(())
}

#[tauri::command]
fn update_todo(id: u32, completed: bool, state: tauri::State<AppState>) -> Result<(), String> {
    let mut todos = state.todos.lock().unwrap();

    if let Some(todo) = todos.iter_mut().find(|t| t.id == id) {
        todo.completed = completed;
        // Removed: save_todos(&todos)?;
        // Will save on app exit only
        Ok(())
    } else {
        Err("Todo not found".to_string())
    }
}

#[tauri::command]
fn delete_todo(id: u32, state: tauri::State<AppState>) -> Result<(), String> {
    let mut todos = state.todos.lock().unwrap();
    todos.retain(|t| t.id != id);
    // Removed: save_todos(&todos)?;
    // Will save on app exit only
    Ok(())
}

// ==================== Monitoring Commands ====================

#[tauri::command]
fn get_session_summary(state: tauri::State<AppState>) -> Result<Vec<AppUsage>, String> {
    let app_usage = state.app_usage.lock().unwrap();

    let mut usage_vec: Vec<AppUsage> = app_usage
        .iter()
        .map(|(name, seconds)| AppUsage {
            app_name: name.clone(),
            usage_seconds: *seconds,
        })
        .collect();

    usage_vec.sort_by(|a, b| b.usage_seconds.cmp(&a.usage_seconds));

    Ok(usage_vec)
}

// ==================== App Initialization ====================

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let initial_todos = load_todos();
    let app_state = AppState {
        timer_state: Arc::new(Mutex::new(TimerState::Stopped)),
        timer_remaining: Arc::new(Mutex::new(0)),
        todos: Arc::new(Mutex::new(initial_todos)),
        app_usage: Arc::new(Mutex::new(HashMap::new())),
        monitoring_active: Arc::new(Mutex::new(false)),
    };

    let todos_for_cleanup = app_state.todos.clone();

    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .manage(app_state)
        .invoke_handler(tauri::generate_handler![
            start_timer,
            pause_timer,
            reset_timer,
            get_timer_state,
            get_todos,
            add_todo,
            update_todo,
            delete_todo,
            get_session_summary
        ])
        .setup(move |app| {
            let todos_clone = todos_for_cleanup.clone();

            // Save todos on app exit
            app.handle().plugin(
                tauri_plugin_opener::init()
            );

            Ok(())
        })
        .on_window_event(move |window, event| {
            if let tauri::WindowEvent::CloseRequested { .. } = event {
                // Save todos when window is closing
                let todos = todos_for_cleanup.lock().unwrap();
                let _ = save_todos(&todos);
            }
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
