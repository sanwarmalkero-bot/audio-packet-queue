class AudioPacketQueue {
    constructor(config = {}) {
        this.queue = [];
        this.maxBufferSize = config.maxBufferSize || 50; 
        this.nextSequenceNumber = null;
    }

    enqueue(packet) {
        if (!packet || typeof packet.sequence !== 'number' || !packet.data) {
            return false;
        }
        if (this.nextSequenceNumber !== null && packet.sequence < this.nextSequenceNumber) {
            return false; 
        }
        const insertIndex = this.queue.findIndex(p => p.sequence > packet.sequence);
        if (insertIndex === -1) {
            this.queue.push(packet);
        } else {
            this.queue.splice(insertIndex, 0, packet);
        }
        if (this.queue.length > this.maxBufferSize) {
            this.queue.shift();
        }
        return true;
    }

    dequeue() {
        if (this.queue.length === 0) return null;
        if (this.nextSequenceNumber === null) {
            const firstPacket = this.queue.shift();
            this.nextSequenceNumber = firstPacket.sequence + 1;
            return firstPacket;
        }
        if (this.queue[0].sequence === this.nextSequenceNumber) {
            const nextPacket = this.queue.shift();
            this.nextSequenceNumber++;
            return nextPacket;
        }
        return null;
    }

    clear() {
        this.queue = [];
        this.nextSequenceNumber = null;
    }
}
export default AudioPacketQueue;
