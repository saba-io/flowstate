#!/usr/bin/env bash
set -e

SOURCE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DATA="${XDG_DATA_HOME:-$HOME/.local/share}"
DEST="$DATA/flowstate"

mkdir -p "$DEST"
mkdir -p "$DATA/applications"
mkdir -p "$DATA/icons/hicolor/512x512/apps"

install -m 755 "$SOURCE/Flowstate.AppImage" "$DEST/Flowstate.AppImage"
install -m 755 "$SOURCE/Flowstate.sh" "$DEST/Flowstate.sh"
install -m 644 "$SOURCE/icon.png" \
    "$DATA/icons/hicolor/512x512/apps/flowstate.png"

cat > "$DATA/applications/flowstate.desktop" <<DESKTOP
[Desktop Entry]
Name=Flowstate
Comment=Interactive GPU-powered fluid experience
Exec="$DEST/Flowstate.sh"
Icon=flowstate
Terminal=false
Type=Application
Categories=Graphics;Utility;
StartupNotify=true
StartupWMClass=flowstate
DESKTOP

if command -v update-desktop-database >/dev/null; then
    update-desktop-database "$DATA/applications"
fi

echo "Flowstate installed successfully."
echo "You can now launch Flowstate from All Apps."
