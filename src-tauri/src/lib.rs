use rand::seq::SliceRandom;
use std::fs;
use std::path::PathBuf;

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
use std::fs;
use std::path::PathBuf;
use rand::seq::SliceRandom;
use serde::{Deserialize, Serialize};
use tauri::AppHandle;

#[derive(Serialize, Deserialize, Default)]
struct ParagraphIndices {
    #[serde(flatten)]
    indices: std::collections::HashMap<String, usize>,
}

fn load_indices(app_handle: &AppHandle) -> ParagraphIndices {
    let data_dir = app_handle.path().app_local_data_dir().unwrap_or_else(|_| PathBuf::from("."));
    let index_path = data_dir.join("paragraph_index.json");
    if index_path.exists() {
        let content = fs::read_to_string(&index_path).unwrap_or_default();
        serde_json::from_str(&content).unwrap_or_default()
    } else {
        ParagraphIndices::default()
    }
}

fn save_indices(app_handle: &AppHandle, indices: &ParagraphIndices) {
    let data_dir = app_handle.path().app_local_data_dir().unwrap_or_else(|_| PathBuf::from("."));
    let index_path = data_dir.join("paragraph_index.json");
    if let Ok(json) = serde_json::to_string_pretty(indices) {
        let _ = fs::write(index_path, json);
    }
}

#[tauri::command]
fn get_random_paragraph(app_handle: AppHandle, category: String) -> Result<String, String> {
    // Determine paragraph file path (development mode uses src-tauri/Paragraphs)
    // Production (when bundled) uses the Tauri resource directory.
    let dev_path = std::env::current_dir()
        .unwrap()
        .join("src-tauri")
        .join("Paragraphs")
        .join(format!("{}.txt", category));
    let resource_path = app_handle.path().resource_dir()
        .unwrap_or_else(|_| std::path::PathBuf::from("."))
        .join("Paragraphs")
        .join(format!("{}.txt", category));
    let path = if dev_path.exists() { dev_path } else { resource_path };
    println!("[Backend] Loading paragraph from: {:?}", path);
    let contents = fs::read_to_string(&path)
        .map_err(|e| format!("Failed to read paragraph file: {} at path {:?}", e, path))?;
    // Split paragraphs by blank line
    let paragraphs: Vec<&str> = contents.lines().filter(|p| !p.trim().is_empty()).collect();
    if paragraphs.is_empty() {
        return Err("Paragraph file is empty".to_string());
    }
    // Load or init indices
    let mut indices = load_indices(&app_handle);
    let idx = indices.indices.entry(category.clone()).or_insert(0);
    let selected = paragraphs.get(*idx % paragraphs.len()).unwrap().to_string();
    // Increment for next call
    *idx = (*idx + 1) % paragraphs.len();
    save_indices(&app_handle, &indices);
    Ok(selected)
}


#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![get_random_paragraph])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
