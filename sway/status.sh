#!/bin/sh
get_status() {
    local __date __bat __batValue __key __val __tottal __available
	while read -r __key __val _; do
		case "$__key" in
			MemTotal:)     __tottal=$__val ;;
            MemAvailable:) __available=$__val; break ;;
        esac
	done < /proc/meminfo
	__date=$(date +'%Y-%m-%d %I:%M %p')
	if [ -r /sys/class/power_supply/BAT1/capacity ]; then
		read -r __bat < /sys/class/power_supply/BAT1/capacity
        __batValue="BAT: ${__bat}%"
    else
        __batValue=""
    fi
    printf '%s | %s | %sMB\n' "${__date}" "${__batValue}" "RAM USED: $(( (__tottal - __available) / 1024 ))"
}

while true; do
    get_status
    sleep $(( 60 - $(date +%-S) ))
done
