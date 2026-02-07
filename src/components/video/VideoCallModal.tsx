import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Copy,
  Users,
  Link2,
  X,
  Check,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface VideoCallModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function VideoCallModal({ open, onOpenChange }: VideoCallModalProps) {
  const [mode, setMode] = useState<'select' | 'create' | 'join' | 'call'>('select');
  const [roomId, setRoomId] = useState('');
  const [generatedRoomId, setGeneratedRoomId] = useState('');
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [copied, setCopied] = useState(false);
  const [participants] = useState([
    { id: 1, name: 'You', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=you' },
  ]);

  const generateRoomId = () => {
    const id = `BT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    setGeneratedRoomId(id);
    setMode('create');
  };

  const copyRoomId = async () => {
    await navigator.clipboard.writeText(generatedRoomId || roomId);
    setCopied(true);
    toast.success('Room ID copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const startCall = () => {
    setMode('call');
    toast.success('Call started! Waiting for participants...');
  };

  const joinCall = () => {
    if (!roomId.trim()) {
      toast.error('Please enter a Room ID');
      return;
    }
    setGeneratedRoomId(roomId);
    setMode('call');
    toast.success(`Joined room: ${roomId}`);
  };

  const endCall = () => {
    setMode('select');
    setRoomId('');
    setGeneratedRoomId('');
    toast.info('Call ended');
  };

  const resetModal = () => {
    setMode('select');
    setRoomId('');
    setGeneratedRoomId('');
  };

  return (
    <Dialog open={open} onOpenChange={(open) => {
      onOpenChange(open);
      if (!open) resetModal();
    }}>
      <DialogContent className="sm:max-w-lg bg-background/95 backdrop-blur-xl border-border/50">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <div className="p-2 rounded-lg bg-primary/10">
              <Video className="w-5 h-5 text-primary" />
            </div>
            Video Call
          </DialogTitle>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {mode === 'select' && (
            <motion.div
              key="select"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 py-4"
            >
              <p className="text-muted-foreground text-center">
                Start a team video call or join an existing one
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={generateRoomId}
                  className="p-6 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 hover:border-primary/40 transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/30 transition-colors">
                    <Video className="w-6 h-6 text-primary" />
                  </div>
                  <p className="font-semibold">Create Room</p>
                  <p className="text-xs text-muted-foreground mt-1">Start a new call</p>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setMode('join')}
                  className="p-6 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 hover:border-accent/40 transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/30 transition-colors">
                    <Link2 className="w-6 h-6 text-accent" />
                  </div>
                  <p className="font-semibold">Join Room</p>
                  <p className="text-xs text-muted-foreground mt-1">Enter Room ID</p>
                </motion.button>
              </div>
            </motion.div>
          )}

          {mode === 'create' && (
            <motion.div
              key="create"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6 py-4"
            >
              <div className="text-center">
                <p className="text-muted-foreground mb-4">Share this Room ID with your team</p>
                <div className="flex items-center justify-center gap-2 p-4 rounded-xl bg-muted/50 border border-border">
                  <code className="text-2xl font-mono font-bold tracking-wider text-primary">
                    {generatedRoomId}
                  </code>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={copyRoomId}
                    className="shrink-0"
                  >
                    {copied ? (
                      <Check className="w-5 h-5 text-green-500" />
                    ) : (
                      <Copy className="w-5 h-5" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Preview */}
              <div className="relative aspect-video rounded-xl bg-gradient-to-br from-muted to-muted/50 overflow-hidden border border-border">
                <div className="absolute inset-0 flex items-center justify-center">
                  {isVideoOn ? (
                    <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-3xl">👤</span>
                    </div>
                  ) : (
                    <VideoOff className="w-12 h-12 text-muted-foreground" />
                  )}
                </div>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  <Button
                    variant={isVideoOn ? "secondary" : "destructive"}
                    size="icon"
                    onClick={() => setIsVideoOn(!isVideoOn)}
                    className="rounded-full"
                  >
                    {isVideoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                  </Button>
                  <Button
                    variant={isMicOn ? "secondary" : "destructive"}
                    size="icon"
                    onClick={() => setIsMicOn(!isMicOn)}
                    className="rounded-full"
                  >
                    {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setMode('select')}
                  className="flex-1"
                >
                  Back
                </Button>
                <Button
                  onClick={startCall}
                  className="flex-1 bg-gradient-to-r from-primary to-primary/80"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Start Call
                </Button>
              </div>
            </motion.div>
          )}

          {mode === 'join' && (
            <motion.div
              key="join"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6 py-4"
            >
              <div className="space-y-3">
                <label className="text-sm font-medium">Enter Room ID</label>
                <Input
                  placeholder="e.g., BT-ABC123"
                  value={roomId}
                  onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                  className="text-center text-lg font-mono tracking-wider"
                />
              </div>

              {/* Preview */}
              <div className="relative aspect-video rounded-xl bg-gradient-to-br from-muted to-muted/50 overflow-hidden border border-border">
                <div className="absolute inset-0 flex items-center justify-center">
                  {isVideoOn ? (
                    <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center">
                      <span className="text-3xl">👤</span>
                    </div>
                  ) : (
                    <VideoOff className="w-12 h-12 text-muted-foreground" />
                  )}
                </div>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  <Button
                    variant={isVideoOn ? "secondary" : "destructive"}
                    size="icon"
                    onClick={() => setIsVideoOn(!isVideoOn)}
                    className="rounded-full"
                  >
                    {isVideoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                  </Button>
                  <Button
                    variant={isMicOn ? "secondary" : "destructive"}
                    size="icon"
                    onClick={() => setIsMicOn(!isMicOn)}
                    className="rounded-full"
                  >
                    {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setMode('select')}
                  className="flex-1"
                >
                  Back
                </Button>
                <Button
                  onClick={joinCall}
                  disabled={!roomId.trim()}
                  className="flex-1 bg-gradient-to-r from-accent to-accent/80"
                >
                  <Link2 className="w-4 h-4 mr-2" />
                  Join Call
                </Button>
              </div>
            </motion.div>
          )}

          {mode === 'call' && (
            <motion.div
              key="call"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-4 py-4"
            >
              {/* Room Info */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm">Room: <code className="font-mono font-bold text-primary">{generatedRoomId}</code></span>
                </div>
                <Button variant="ghost" size="sm" onClick={copyRoomId}>
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>

              {/* Video Grid */}
              <div className="grid grid-cols-2 gap-3">
                {participants.map((participant) => (
                  <div
                    key={participant.id}
                    className="relative aspect-video rounded-xl bg-gradient-to-br from-muted to-muted/50 overflow-hidden border border-border"
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      {isVideoOn ? (
                        <img
                          src={participant.avatar}
                          alt={participant.name}
                          className="w-16 h-16 rounded-full"
                        />
                      ) : (
                        <VideoOff className="w-8 h-8 text-muted-foreground" />
                      )}
                    </div>
                    <div className="absolute bottom-2 left-2 px-2 py-1 rounded bg-background/80 backdrop-blur-sm text-xs font-medium">
                      {participant.name}
                    </div>
                  </div>
                ))}
                
                {/* Waiting for others */}
                <div className="relative aspect-video rounded-xl bg-muted/30 border border-dashed border-border flex items-center justify-center">
                  <div className="text-center">
                    <Users className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">Waiting for<br />participants...</p>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-3 pt-2">
                <Button
                  variant={isVideoOn ? "secondary" : "destructive"}
                  size="icon"
                  onClick={() => setIsVideoOn(!isVideoOn)}
                  className="rounded-full w-12 h-12"
                >
                  {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </Button>
                <Button
                  variant={isMicOn ? "secondary" : "destructive"}
                  size="icon"
                  onClick={() => setIsMicOn(!isMicOn)}
                  className="rounded-full w-12 h-12"
                >
                  {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={endCall}
                  className="rounded-full w-12 h-12"
                >
                  <PhoneOff className="w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
