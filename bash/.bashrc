if [ -f /etc/bashrc ]; then
    . /etc/bashrc
fi
if ! [[ "$PATH" =~ "$HOME/.local/bin:$HOME/bin:" ]]; then
    PATH="$HOME/.local/bin:$HOME/bin:$PATH"
fi
export PATH="/home/romeo/opt/rust/.cargo/bin:$PATH"

alias reload='source ~/.bashrc'
alias ls='ls --color=auto'
alias lsa='ls -A --color'
alias l.='ls -d .* --color=auto'
alias ll='ls -lh --color=auto'
alias lla='ls -Alh --color'
alias ll.='ls -lhd .* --color=auto'
alias bat='bat --style=plain --paging=always'
alias ,git='printf ",gis:status\n,gic:commit -a\n,gil:log,,gid:diff HEAD\n,gia:add .\n"'
alias ,gis='git status'
alias ,gil='git log | bat'
alias ,gic='git commit -a'
alias ,gia='git add .'
alias v-record='wf-recorder --audio=alsa_output.pci-0000_03_00.6.analog-stereo.monitor \
	-c h264_vaapi -d /dev/dri/renderD128 -f /home/romeo/videos/recording/recording-$(date +%Y%m%d_%H%M%S).mkv'
alias removeTemp="rm -fr ~/.config/mozilla/firefox//hrwn26ht.default-release/storage/default/*userContextId=6*; \
sqlite3 ~/.config/mozilla/firefox/hrwn26ht.default-release/cookies.sqlite \"DELETE FROM moz_cookies WHERE originAttributes LIKE '%userContextId=6%';\" "
alias clearFirefoxCache='rm -fr ~/.cache/mozilla/firefox/*/cache2/*/'
alias removeBraveTempContainers='find ~/.config/BraveSoftware/Brave-Origin/Default/Storage/ext/containers/* -maxdepth 0 ! -name "E93684865FC6" -exec rm -fr {} +'

function PlybrownNoise() {
	pkill -f "pWbxeTYEc84" || \
	,bh mpv --no-video --loop=inf "$HOME/music/brownNoise/Brown-Noise---Thunderstorm-Sounds,-Loopable [pWbxeTYEc84].opus"
}

function ,gid() {
	local DIFFF
	if ! DIFFF=$(git diff HEAD --color=never "$@" 2>/dev/null); then
	  printf "diff failed\n" >&2
	  return 1
	fi
	if [[ -z $DIFFF ]]; then
		printf "%s\n" "No Changes"
		return 1
	fi
	printf "%s\n" "$DIFFF" | bat --language=diff
}

function ,STATUS() {
	echo $?
}

function ,gatewayPortal(){
	firefox $(awk 'NR==2 {print $1}' < /proc/net/arp)
	# firefox $(netdig g | sed -n 1p | awk '{print $3}')
}
function ,wanip() {
	curl ifconfig.me/all
}

function ,ipinfo() {
	curl ipinfo.io/"$1"
	printf "\n"
}
function ,idle() {
	systemd-inhibit --what=idle sleep infinity
}

function ,bh() (
	"$@" >/dev/null 2>&1 &
)

function ,mkdircd() {
	[[ -z "$1" ]] && return 1
	mkdir "$1"
	cd "$1"
}
function ,stg() {
    case $1 in
	config)   $EDITOR ~/.config;;
    sway) 	  $EDITOR ~/.config/sway/config;;
    nvim) 	  $EDITOR ~/.config/nvim/init.lua;;
    zsh)  	  $EDITOR ~/.zshrc;;
    bash)  	  $EDITOR ~/.bashrc;;
    alias) 	  $EDITOR ~/.config/zsh/zsh_alias;;
    fun) 	  $EDITOR ~/projects/shell-functions;;
    todo) 	  $EDITOR ~/.local/temp/todo.txt;;
	temp)     if [ -f ~/.local/temp/temp.txt ]; then
				rm ~/.local/temp/temp.txt
			  fi
			  $EDITOR ~/.local/temp/temp.txt;;
	firefox)  $EDITOR ~/.config/mozilla/firefox/nqd06ncs.default-release/user.js;;
	*)		  cat ~/temp/stgError.txt;;
    esac
}

function ,vpn() {
    case $1 in
   c-on)      sudo systemctl start   wg-quick@wgcf;;
   c-off)     sudo systemctl stop    wg-quick@wgcf;;
   p-on)	  sudo systemctl start   wg-quick@usProton;;
   p-off)     sudo systemctl stop    wg-quick@usProton;;
   p-restart) sudo systemctl restart wg-quick@usProton;;
   p-status)  sudo systemctl status  wg-quick@usProton;;
   c-status)  sudo systemctl status  wg-quick@wgcf;;
   c-restart) sudo systemctl restart wg-quick@wgcf;;
   *)		  printf "p-on | c-on | p-off | c-off\n"
    esac
}
function ,sdu() {
	local toList location err=false
	if [[ -z $1 ]]; then
		location=$(pwd)
		err=true
	else
		location=$1
	fi
	if [[ -z $2 ]]; then
		toList=-0
		err=true
	else
		toList="$2"
	fi
	[[ ! -e "$location" ]] && {	echo "path not found" >&2; return 1;}
	[[ $err = true ]] && echo "sdu {path} {how many to list}"
	du -h -d 1 "$location" 2>/dev/null | sort -rh | head -n "$toList"
}

export PYTHON_HISTORY=/dev/null
export GIT_CONFIG_GLOBAL=~/.config/git/.gitconfig
export EDITOR=$(which nvim)
export interface=wlp2s0
export RUSTUP_HOME="/home/romeo/opt/rust/.rustup"
export CARGO_HOME="/home/romeo/opt/rust/.cargo"
export HISTFILE="/home/romeo/.cache/.bash_history"
export HISTSIZE=1000
export HISTFILESIZE=2000
for file in ~/projects/shell-functions/*.sh; do
    source "$file"
done
