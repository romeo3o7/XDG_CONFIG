#!/bin/sh
get_status()
{
    local __bat __key __val __tottal __available __gpucache __line __addr __iface __internet

	__line=$(ip -4 -o route get 1.1.1.1 2>/dev/null)
	__addr="${__line##* src }"  # remove everything before src
	__addr="${__addr%% *}"      # remove everything after
	__iface="${__line##* dev }" # remove everything before dev
	__iface="${__iface%% *}"    # remove everything after

	ping -c 1 -W 1 1.1.1.1 >/dev/null 2>&1 && __internet="Online" || __internet="Offline"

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

    printf '%s | %s | %sMB | %s | %s | %s\n' \
		"$(date +'%a, %b %d at %I:%M %p')" \
		"BAT: ${__bat:-N/A}%" \
		"RAM USED: $(( (__tottal - __available - __gpucache) / 1024 ))" \
		"Local IP: ${__addr:-N/A}" \
		"Interface: ${__iface:-N/A}" \
		"Global network status: $__internet"
}

while true; do
    get_status
    sleep $(( 60 - $(date +%-S) ))
done
