import type {Config} from "tailwindcss";
export default {content:["./app/**/*.tsx","./components/**/*.tsx"],theme:{extend:{
colors:{void:"#090A0C",graphite:"#111318",elev:"#1B1E24",steel:"#292D34",ti:"#B9C3CF",arctic:"#8DAAC6",warm:"#F0EEE9",muted:"#858B96"},
fontFamily:{serif:["var(--f-serif)","Georgia","serif"],sans:["var(--f-sans)","system-ui","sans-serif"],mono:["var(--f-mono)","ui-monospace","monospace"]},
transitionTimingFunction:{lux:"cubic-bezier(.2,.7,.2,1)"}}},plugins:[]} satisfies Config;
