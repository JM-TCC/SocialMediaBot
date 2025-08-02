# Set up Rust PATH
$env:PATH = "$env:USERPROFILE\.cargo\bin;" + $env:PATH

# Verify cargo is available
Write-Host "Checking cargo..."
cargo --version

# Run Tauri dev
Write-Host "Starting Tauri development server..."
npm run tauri dev 