#!/usr/bin/env bash
# Records one take and cuts its files: run.sh <tour | first-session> [out folder]
#
# Every take starts from a throwaway home holding a fresh copy of the sample
# project and no sessions, so your own configuration, sessions and keychain
# are untouched; the model is standin.py on 127.0.0.1, so nothing leaves the
# machine and nothing is spent.
#
#   RECORDING_MODEL_NAME  the model's name on the status line (default: demo)
#   OPENCLANK             the binary to film (default: the one on PATH)
#   WORK                  the throwaway folder (default: /tmp/openclank-recording)
#   PORT                  the stand-in's port (default: 18741)
#   STANDIN_LOG           a folder for each request the stand-in gets (default: none)
set -euo pipefail

kit=$(cd "$(dirname "$0")" && pwd)
name=${1:?usage: run.sh <tape name> [out folder]}
out=${2:-$kit/out}
work=${WORK:-/tmp/openclank-recording}
port=${PORT:-18741}
model_name=${RECORDING_MODEL_NAME:-demo}
model_id=$(printf %s "$model_name" | tr '[:upper:]' '[:lower:]' | tr -c 'a-z0-9.\n' '-')
real=${OPENCLANK:-$(command -v openclank)}
[ -f "$kit/tapes/$name.tape" ] || { echo "no tape named $name" >&2; exit 2; }

# Both takes show tool calls at `normal`: each edit's diff and each command's
# output, which the tour opens whole with Ctrl+O off camera.
output=normal

home=$work/home
rm -rf "$work"
mkdir -p "$home/projects" "$home/.config/openclank" "$work/tapes" "$out"
out=$(cd "$out" && pwd)
# No prices: with any, the agents' rows would show dollars nobody spent.
cat > "$home/.config/openclank/config.toml" <<TOML
model = "local/$model_id"
theme = "dark"
output = "$output"

[endpoints.local]
protocol = "openai_compatible"
base_url = "http://127.0.0.1:$port/v1"

[[models]]
endpoint = "local"
model = "$model_id"
name = "$model_name"
context = 200000
max_output = 32000
images = false
tools = true
reasoning = "none"
TOML
"$kit/make-shop.sh" "$home/projects/shop"
cp "$kit/tapes/$name.tape" "$kit/tapes/look.tape" "$work/tapes/"

(cd "$kit" && PYTHONDONTWRITEBYTECODE=1 exec python3 standin.py "$port" "$model_id" ${STANDIN_LOG:-}) &
server=$!
trap 'kill $server 2>/dev/null || true' EXIT

export HOME=$home
export XDG_CONFIG_HOME=$HOME/.config XDG_DATA_HOME=$HOME/.local/share XDG_CACHE_HOME=$HOME/.cache
export PS1='\w $ '
export OPENCLANK=$real
# For the takes that start at the shell: `openclank` there is the build filmed.
mkdir -p "$work/bin" && ln -s "$real" "$work/bin/openclank"
export PATH=$work/bin:$PATH
unset PROMPT_COMMAND OPENCLANK_CONFIG_DIR OPENCLANK_DATA_DIR OPENCLANK_MODEL

cd "$work/tapes"
vhs "$name.tape" -o "$work/raw.mp4"
kill $server 2>/dev/null || true

# The site's files: WebM first, MP4 for browsers without it, and the poster.
ffmpeg -v error -y -i "$work/raw.mp4" -an -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 "$out/$name.webm"
ffmpeg -v error -y -i "$work/raw.mp4" -an -c:v libx264 -preset slow -crf 20 \
    -pix_fmt yuv420p -movflags +faststart "$out/$name.mp4"
cp shots/poster.png "$out/$name.png"
[ ! -f shots/tasks.png ] || cp shots/tasks.png "$out/agents-tasks.png"
# A take's stills, one per screen: the tour's.
if [ -d "shots/$name-stills" ]; then
    rm -rf "$out/$name-stills"
    cp -r "shots/$name-stills" "$out/"
fi
ls -la "$out"
