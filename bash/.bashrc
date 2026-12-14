if [ -f /etc/bashrc ]; then
    . /etc/bashrc
fi
C_USER='\[\e[35m\]'
C_HOST='\[\e[35m\]'
C_DIR='\[\e[94m\]'
C_SYMBOL='\[\e[32m\]'
C_SEPARATOR='\[\e[95m\]'
C_RESET='\[\e[0m\]'
PS1="${C_USER}\u${C_RESET}${C_SEPARATOR}[\$?]${C_RESET}${C_HOST}\h${C_RESET}${C_SEPARATOR}:${C_RESET}${C_DIR}\w${C_RESET} ${C_SYMBOL}\$ ${C_RESET} "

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
alias removeFirefoxtempContainer="rm -fr ~/.config/mozilla/firefox//nqd06ncs.default-release/storage/default/*userContextId=6*; \
sqlite3 ~/.config/mozilla/firefox/nqd06ncs.default-release/cookies.sqlite \"DELETE FROM moz_cookies WHERE originAttributes LIKE '%userContextId=6%';\" "
alias removeBraveTempContainers="find ~/.*/BraveSoftware/Brave-Origin/Default/Storage/ext/containers/* -maxdepth 0 \
	 ! '(' -name "E93684865FC6" -o -name "27EC905822C4"  -o -name "A00C42F2696B" -o -name "4E3C38ED43D3" ')' -exec rm -fr {} +"
alias clearFirefoxCache='rm -fr ~/.cache/mozilla/firefox/*/cache2/*/'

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
function ,wanip() (
	curl ifconfig.me/all
)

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
    fun) 	  $EDITOR ~/projects/shell-functions;;
    todo) 	  $EDITOR ~/.local/temp/todo.txt;;
	temp)     $EDITOR -c "setlocal buftype=nofile bufhidden=wipe noswapfile";;
	firefox)  $EDITOR ~/.config/mozilla/firefox/nqd06ncs.default-release/user.js;;
	*)		  echo   "config\nsway\nnvim\nzsh\nbash\nfun\ntodo\ntemp\nfirefox" ;;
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

# ------------------------------------
_mw_clean() {
	sed -E '
		s/\{bc\}/: /g;
		s/\{(it|b|sup|inf|wi)\}//g;
		s/\{\/(it|b|sup|inf|wi)\}//g;
		s/\{sx\|([^|]*)\|[^}]*\}/\1/g;
		s/\{a_link\|([^}]*)\}/\1/g;
		s/\{d_link\|([^|]*)\|[^}]*\}/\1/g;
		s/\{ldquo\}/"/g;
		s/\{rdquo\}/"/g;
		s/\{dx\}.*\{\/dx\}//g;
		s/\{[^}]*\}//g
	'
}

define() {
	if [ -z "$1" ]; then
		echo "usage: define <word>" >&2
		return 1
	fi
	local response
	response=$(curl -s "https://www.dictionaryapi.com/api/v3/references/collegiate/json/$1?key=nokey")

	if [ -z "$response" ]; then
		echo "define: no response (network error?)" >&2
		return 1
	fi

	if echo "$response" | jq -e 'type == "array" and (.[0] | type) == "string"' >/dev/null 2>&1; then
		echo "define: '$1' not found. Did you mean:" >&2
		echo "$response" | jq -r '.[]' | head -5
		return 1
	fi

	local fls
	fls=$(echo "$response" | jq -r '.[].fl // empty' | awk '!seen[$0]++')

	if [ -z "$fls" ]; then
		echo "define: no usable entries for '$1'" >&2
		return 1
	fi

	echo "$fls" | while read -r fl; do
		[ -z "$fl" ] && continue
		echo "== $1 ($fl) =="

		echo "$response" | jq -r --arg fl "$fl" '
			[.[] | select(.fl == $fl)][0].shortdef[:3][]?
		' | _mw_clean | nl -ba -s'. ' -w1

		local example
		example=$(echo "$response" | jq -r --arg fl "$fl" '
			[.[] | select(.fl == $fl)][0] |
			try (.. | objects | select(has("dt")) | .dt[]? | select(.[0]=="vis") | .[1][0].t) catch empty
		' | head -1 | _mw_clean)
		[ -n "$example" ] && echo "   e.g. $example"

		#local origin
		#locorigin=$(echo "$response" | jq -r --arg fl "$fl" '
		#loc	[.[] | select(.fl == $fl)][0].et[]? | select(.[0]=="text") | .[1]
		#loc' | _mw_clean | head -1)
		#loc[ -n "$origin" ] && echo "origin: $origin"

		echo
	done
	___synonyms "$1"
}

___synonyms() {
	if [ -z "$1" ]; then
		echo "usage: ___synonyms <word>" >&2
		return 1
	fi

	local response
	response=$(curl -s "https://www.dictionaryapi.com/api/v3/references/thesaurus/json/$1?key=nokey")

	if [ -z "$response" ]; then
		echo "___synonyms: no response (network error?)" >&2
		return 1
	fi

	if echo "$response" | jq -e 'type == "array" and (.[0] | type) == "string"' >/dev/null 2>&1; then
		echo "___synonyms: '$1' not found." >&2
		return 1
	fi

	local syns ants
	syns=$(echo "$response" | jq -r '.[0].meta.syns[0][]?' | paste -sd, -)
	ants=$(echo "$response" | jq -r '.[0].meta.ants[0][]?' | paste -sd, -)

	[ -n "$syns" ] && echo "___synonyms: $syns"
	[ -n "$ants" ] && echo "antonyms: $ants"
}
# ------------------------------------
_dm() {
    [[ -z "$1" ]] && {
         echo -e "dm [v/a] {url} {video quality} {save-location} [f/s]\n" >&2
         echo -e "OPTIONS:\nv=video\na=audio\n" >&2
         echo -e "if f; full media download, if s; segment\nsegment structure: h:m:s h:m:s\nfor example: 00:05:20 00:07:00" >&2
        return 1
	}

    local flag=$1
    [[ "$flag" != "v" ]] && [[ "$flag" != "a" ]] && return 1

    [[ -z "$2" ]] && { echo "url is missing" >&2; return 1;}

	local url=$2

    case $1 in
        v)
            [[ -z "$3" ]] && { echo "video-quality is missing" >&2; return 1;}

            local quality=$3

            [[ -z "$4" ]] && { printf "location to save is missing\n" >&2; ls "$HOME/videos"; return 1;}

            local location=$4

            [[ "$quality" != 720 && "$quality" != 480 ]] && { echo "qualities supported = 720 and 480" >&2; return 1; }

            #if not empty
            [[ -n "$5" ]] && {
                local sflag=$5
                case "$sflag" in

                    f);;
                    s)
                        if [ -z "$6" ]; then
                            echo "first segment not spesified" >&2
                            return 1
                        fi

                        if [ -z "$7" ]; then
                            echo "second segment not spesified" >&2
                            return 1
                        fi
                        local firstSegment=$6
                        local secondSegment=$7
                        yd -f "(bv*[vcodec=h264][height<=$quality]/bv*[vcodec=vp9][height<=$quality])+ba/b" \
                                    -P ~/videos/"$location" \
                                    --download-sections "*$firstSegment-$secondSegment"  \
                                    --replace-in-metadata "title" " " "-" "$url"
                        return 0;;
                    *)
                        echo "f or s please!" >&2
                        return 1;;

                esac
			}

            yd -f "(bv*[vcodec=h264][height<=$quality]/bv*[vcodec=vp9][height<=$quality])+ba/b" \
            -P ~/videos/"$location" --js-runtimes "deno:/home/romeo/.local/bin/deno" \
            --replace-in-metadata "title" " " "-" "$url" ;;

        a)
            [[ -z "$3" ]] && { echo "location to save is missing" >&2; ls "$HOME/music"; return 1;}
            local location=$3
            yd -x --audio-quality 0 -P ~/music/"$location" --js-runtimes "deno:/home/romeo/.local/bin/deno" --replace-in-metadata "title" " " "-" "$url"
		;;

        *) ;;
    esac
}
# ------------------------------------
_proc() {
    [[ -z $1 ]] || [[ -z $2 ]] && {
		printf "usgae: proc <flag> <process Name>\nFlags:\np:Parent\nmf:Memory footprint\n"
        return 0
    }
	local parent=$(pgrep -o $2)
	[[ -z $parent ]] && { printf "Process not found\n"; return; }
	case $1 in
		p)
			local ppid=$(awk '/^PPid:/ {print $2}' "/proc/"$parent"/status" 2>/dev/null )
			(( ppid == 0 )) && { echo "(its ADAM himself)"; return 0; }
			local name=$(awk '/^Name:/ {print $2}' "/proc/"$ppid"/status" 2>/dev/null)
			printf "parent:"$name"\nparent Id:"$ppid"\n"
		;;

		mf)
    		local pids="$parent $(_returnAllChildren "$parent")"

    		[[ -z "$pids" ]] && {
    		    echo "process children lookup error" >&2
    		    return 1
    		}

    		local totalmem=0
    		local pid psize

    		for pid in ${pids}; do
    		    psize=$(awk '/^Pss:/ {print $2}' "/proc/$pid/smaps_rollup" 2>/dev/null)

    		    [[ -z "$psize" ]] && {
    		        echo "can't read file memory (lack of permission): $pid"
    		        continue
    		    }

    		    (( totalmem += psize ))
    		done

    		printf "%d MB\n" "$(( totalmem / 1024 ))"
		;;

		*) printf "Flag not known";;
	esac
	return 0
}
_returnAllChildren() {
    local child
    # $# = args
    (( $# == 0 )) && return

    if (( $# == 1 )); then
        child=$(pgrep -P "$1")
    else
        child=$(for i in "$@"; do pgrep -P "$i"; done )
    fi

    echo "$child"
    _returnAllChildren ${child}
}
_returnNameOFchildren() {
	for pid in $(_returnAllChildren $(pgrep -o $1)); do
		echo $(cat "/proc/$pid/status" | head -n 1)
	done
}

