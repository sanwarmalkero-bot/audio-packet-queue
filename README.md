# audio-packet-queue
A zero-dependency JavaScript utility managing real-time audio chunk packets. Acting as a client-side jitter buffer, it automatically reorders missequenced packets, handles late-arriving network frames, and manages memory boundaries. This ensures seamless audio stream playbacks across unstable WebSocket networks.
