# Set up Rust PATH
$env:PATH = "$env:USERPROFILE\.cargo\bin;" + $env:PATH

# Verify cargo is available
Write-Host "Checking cargo..."
cargo --version

# Build the frontend
Write-Host "Building frontend..."
npm run build

# Build Tauri executable
Write-Host "Building Tauri executable..."
npm run tauri build

Write-Host "Build complete! Check the src-tauri/target/release directory for your executable." 