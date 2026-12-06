#!/usr/bin/env bash
set -e

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APPIMAGE="$APP_DIR/Flowstate.AppImage"

if [ ! -f "$APPIMAGE" ]; then
    echo "Flowstate.AppImage not found."
    exit 1
fi

chmod +x "$APPIMAGE"

if ldconfig -p 2>/dev/null | grep 'libfuse.so.2' >/dev/null; then
    exec "$APPIMAGE" "$@"
fi

COMMAND="Check your distribution's FUSE 2 package."

if [ -f /etc/os-release ]; then
    . /etc/os-release
fi

if command -v apt-get >/dev/null; then
    if apt-cache show libfuse2t64 >/dev/null 2>&1; then
        COMMAND="sudo apt install libfuse2t64"
    else
        COMMAND="sudo apt install libfuse2"
    fi
elif command -v dnf >/dev/null; then
    COMMAND="sudo dnf install fuse-libs"
elif command -v pacman >/dev/null; then
    COMMAND="sudo pacman -S fuse2"
elif command -v zypper >/dev/null; then
    COMMAND="sudo zypper install libfuse2"
fi

MESSAGE="Flowstate requires FUSE 2 for portable mode.

To install FUSE 2, run:

$COMMAND

Alternatively, continue without FUSE using extraction mode."

if command -v zenity >/dev/null; then
    if zenity --question \
        --title="Flowstate - Setup required" \
        --text="$MESSAGE" \
        --ok-label="Continue without FUSE" \
        --cancel-label="Close" \
        --width=460; then
        exec "$APPIMAGE" --appimage-extract-and-run "$@"
    fi
elif command -v kdialog >/dev/null; then
    if kdialog --title "Flowstate - Setup required" \
        --yesno "$MESSAGE"; then
        exec "$APPIMAGE" --appimage-extract-and-run "$@"
    fi
else
    printf '%s\n' "$MESSAGE"
    echo "Starting in extraction mode..."
    exec "$APPIMAGE" --appimage-extract-and-run "$@"
fi
