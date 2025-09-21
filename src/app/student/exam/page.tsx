
"use client";

import { useEffect, useRef, useState } from 'react';
import { AppLayout } from "@/components/layout/AppLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Camera, Send, ScreenShare, Bot, Timer, TriangleAlert } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

export default function StudentExamPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const screenShareRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [hasScreenSharePermission, setHasScreenSharePermission] = useState<boolean | null>(null);
  const [isExamStarted, setIsExamStarted] = useState(false);
  const [isExamTerminated, setIsExamTerminated] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds

  const [isAlarmActive, setIsAlarmActive] = useState(false);
  const [alarmCountdown, setAlarmCountdown] = useState(20);
  const { toast } = useToast();

 useEffect(() => {
    // This effect handles getting permissions once when the component loads.
    const getPermissions = async () => {
      // Get Camera Permission
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings.',
        });
      }

      // Get Screen Share Permission
      try {
        const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        setHasScreenSharePermission(true);
        if (screenShareRef.current) {
          screenShareRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing screen share:', error);
        setHasScreenSharePermission(false);
        toast({
          variant: 'destructive',
          title: 'Screen Share Access Denied',
          description: 'Please enable screen sharing permissions to start the exam.',
        });
      }
    };

    if(!isExamStarted) {
        getPermissions();
    }
  }, [isExamStarted, toast]);

  useEffect(() => {
    if (!isExamStarted || timeLeft <= 0 || isExamTerminated) return;

    const intervalId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isExamStarted, timeLeft, isExamTerminated]);

  // Effect for page visibility
  useEffect(() => {
    if (!isExamStarted || isExamTerminated) return;

    let awayTimer: NodeJS.Timeout | null = null;

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        awayTimer = setTimeout(() => {
            setIsAlarmActive(true);
            audioRef.current?.play();
            toast({
                variant: 'destructive',
                title: 'AI Proctor Alert',
                description: 'You have navigated away from the exam. Return immediately.',
                duration: 10000,
            });
        }, 2000); // 2-second delay
      } else {
        if (awayTimer) {
            clearTimeout(awayTimer);
            awayTimer = null;
        }
        // User returned before alarm triggered.
        // If alarm is active, user must click continue.
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (awayTimer) {
        clearTimeout(awayTimer);
      }
    };
  }, [isExamStarted, toast, isExamTerminated]);

  // Effect for alarm countdown
  useEffect(() => {
      if (!isAlarmActive || isExamTerminated) return;

      if (alarmCountdown <= 0) {
          setIsExamTerminated(true);
          setIsAlarmActive(false);
          toast({
              variant: "destructive",
              title: "Exam Terminated",
              description: "You did not respond to the proctoring alert in time."
          });
          return;
      }

      const countdownInterval = setInterval(() => {
          setAlarmCountdown(prev => prev - 1);
      }, 1000);

      return () => clearInterval(countdownInterval);
  }, [isAlarmActive, alarmCountdown, isExamTerminated, toast])

   const handleStartExam = () => {
      if(hasCameraPermission && hasScreenSharePermission) {
        setIsExamStarted(true);
        toast({
            title: "Exam Started",
            description: "The AI proctor is now monitoring your session. Good luck!",
        });
      } else {
          toast({
              variant: 'destructive',
              title: "Permissions Required",
              description: "You must enable both camera and screen sharing to start the exam."
          })
      }
  }

  const handleContinueExam = () => {
      setIsAlarmActive(false);
      setAlarmCountdown(20);
      audioRef.current?.pause();
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
      }
  }

  const handleEndExamFromAlert = () => {
      setIsExamTerminated(true);
      setIsAlarmActive(false);
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <AppLayout>
      {isAlarmActive && (
        <div className="fixed inset-0 bg-red-900/95 backdrop-blur-sm z-[200] flex items-center justify-center animate-pulse">
            <div className="text-center text-white p-8">
                <TriangleAlert className="h-24 w-24 mx-auto text-red-200 animate-bounce" />
                <h2 className="mt-4 text-5xl sm:text-6xl font-black font-headline tracking-wider uppercase">Proctoring Alert</h2>
                <p className="text-xl mt-2 text-red-200">You have navigated away from the exam window.</p>
                <div className="my-8 font-mono text-7xl font-bold">
                    {alarmCountdown}
                </div>
                <p className="text-lg mb-8">Return to the exam or it will be terminated.</p>
                <div className="flex gap-4 justify-center">
                    <Button size="lg" variant="secondary" onClick={handleContinueExam}>
                        Continue Exam
                    </Button>
                     <Button size="lg" variant="destructive" onClick={handleEndExamFromAlert}>
                        End Exam
                    </Button>
                </div>
            </div>
        </div>
      )}
       <audio ref={audioRef} src="https://www.soundjay.com/buttons/beep-01a.mp3" loop />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
             <Card className="sticky top-20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bot className="h-5 w-5" />
                        AI Proctoring
                    </CardTitle>
                     <CardDescription className={cn(
                         "flex items-center gap-2 font-semibold transition-colors text-red-500",
                         isExamStarted && !isExamTerminated && "animate-pulse"
                         )}>
                        <div className={cn("h-2 w-2 rounded-full", isExamStarted && !isExamTerminated ? "bg-red-500" : "bg-muted-foreground")} /> 
                        {isExamTerminated ? "Session Ended" : isExamStarted ? "REC: AI Proctor is Monitoring" : "Awaiting Start"}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label className="text-muted-foreground flex items-center gap-2 mb-2"><Camera className="h-4 w-4" /> Your Camera</Label>
                        <div className="aspect-video bg-muted rounded-md flex items-center justify-center">
                            <video ref={videoRef} className="w-full aspect-video rounded-md" autoPlay muted playsInline />
                        </div>
                    </div>
                     <div>
                        <Label className="text-muted-foreground flex items-center gap-2 mb-2"><ScreenShare className="h-4 w-4" /> Your Screen</Label>
                        <div className="aspect-video bg-muted rounded-md flex items-center justify-center">
                            <video ref={screenShareRef} className="w-full aspect-video rounded-md" autoPlay muted playsInline />
                        </div>
                    </div>
                    {hasCameraPermission === false && (
                        <Alert variant="destructive" className="mt-4">
                            <Camera className="h-4 w-4" />
                            <AlertTitle>Camera Access Required</AlertTitle>
                        </Alert>
                    )}
                    {hasScreenSharePermission === false && (
                         <Alert variant="destructive" className="mt-4">
                            <ScreenShare className="h-4 w-4" />
                            <AlertTitle>Screen Share Required</AlertTitle>
                        </Alert>
                    )}
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="font-headline text-2xl">Final Exam</CardTitle>
                  <CardDescription>
                    {isExamTerminated ? "Your exam has been terminated." : "Answer all questions to the best of your ability. Good luck!"}
                  </CardDescription>
                </div>
                {isExamStarted && (
                   <div className={cn(
                       "flex items-center gap-2 font-mono text-lg font-semibold",
                       timeLeft <= 60 ? "text-destructive" : ""
                       )}>
                      <Timer className="h-5 w-5"/>
                      {timeLeft > 0 ? formatTime(timeLeft) : "00:00"}
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-8">
              {isExamTerminated ? (
                  <div className="text-center p-8 border-dashed border-2 border-destructive rounded-lg flex flex-col items-center gap-4">
                      <h3 className="text-xl font-semibold text-destructive">Exam Session Ended</h3>
                      <p className="text-muted-foreground">Your exam has been terminated by the proctoring system.</p>
                  </div>
              ) : !isExamStarted ? (
                 <div className="text-center p-8 border-dashed border-2 rounded-lg flex flex-col items-center gap-4">
                    <h3 className="text-xl font-semibold">Ready to begin?</h3>
                    <p className="text-muted-foreground">The AI proctor will monitor your camera and screen during the exam.</p>
                    <Button size="lg" disabled={hasCameraPermission === null || hasScreenSharePermission === null} onClick={handleStartExam}>
                        Start Exam
                    </Button>
                    {(hasCameraPermission === null || hasScreenSharePermission === null) && <p className="text-xs text-muted-foreground">Waiting for permissions...</p>}
                </div>
              ) : (
                <fieldset disabled={isExamTerminated} className="space-y-8">
                    {/* MCQ Question 1 */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Question 1: Multiple Choice</CardTitle>
                            <CardDescription>What is the main purpose of an antivirus software?</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <RadioGroup>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-1-1" id="option-1-1" />
                                    <Label htmlFor="option-1-1">To speed up the computer</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-1-2" id="option-1-2" />
                                    <Label htmlFor="option-1-2">To protect against malware and viruses</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-1-3" id="option-1-3" />
                                    <Label htmlFor="option-1-3">To create documents</Label>
                                </div>
                            </RadioGroup>
                        </CardContent>
                    </Card>

                    {/* Paragraph Question 1 */}
                     <Card>
                        <CardHeader>
                            <CardTitle>Question 2: Written Answer</CardTitle>
                            <CardDescription>In 2-3 sentences, explain why it is important to use a strong, unique password for different websites.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Textarea placeholder="Type your answer here..." rows={4} />
                        </CardContent>
                    </Card>

                     {/* MCQ Question 2 */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Question 3: Multiple Choice</CardTitle>
                            <CardDescription>Which Microsoft Office application is best suited for creating presentations?</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <RadioGroup>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-2-1" id="option-2-1" />
                                    <Label htmlFor="option-2-1">Microsoft Word</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-2-2" id="option-2-2" />
                                    <Label htmlFor="option-2-2">Microsoft Excel</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-2-3" id="option-2-3" />
                                    <Label htmlFor="option-2-3">Microsoft PowerPoint</Label>
                                </div>
                            </RadioGroup>
                        </CardContent>
                    </Card>

                    {/* Paragraph Question 2 */}
                     <Card>
                        <CardHeader>
                            <CardTitle>Question 4: Written Answer</CardTitle>
                            <CardDescription>Describe one benefit of digital payments (like UPI) over using physical cash.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Textarea placeholder="Type your answer here..." rows={4} />
                        </CardContent>
                    </Card>
                    
                    <div className="text-center pt-4">
                        <Button size="lg">
                            <Send className="mr-2 h-4 w-4" />
                            Submit Exam
                        </Button>
                    </div>
                </fieldset>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}

    
