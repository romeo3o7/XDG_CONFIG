#!/bin/sh
get_status() {
    local __bat __key __val __tottal __available __gpucache
	while read -r __key __val _; do
		case "$__key" in
			MemTotal:)     __tottal=$__val     		;;
            MemAvailable:) __available=$__val; 		;;
			GPUReclaim:)   __gpucache=$__val; break ;;
        esac
	done < /proc/meminfo
	if [ -r /sys/class/power_supply/BAT1/capacity ]; then
		read -r __bat < /sys/class/power_supply/BAT1/capacity
    fi
    printf '%s | %s | %sMB\n' "$(date +'%a, %b %d at %I:%M %p')" "BAT: ${__bat:-N/A}%" "RAM USED: $(( (__tottal - __available - __gpucache) / 1024 ))"
}
while true; do
    get_status
    sleep $(( 60 - $(date +%-S) ))
done
