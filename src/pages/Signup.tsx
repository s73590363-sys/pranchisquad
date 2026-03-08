import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User, Calendar, Camera } from "lucide-react";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="font-display text-3xl font-bold gradient-text">Alpha Squad</Link>
          <p className="text-muted-foreground mt-2 font-body">Join the squad — your memories await!</p>
        </div>

        <div className="glass-card rounded-2xl p-8">
          <h2 className="font-display text-2xl font-bold text-foreground mb-6">Sign Up</h2>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            {/* Profile Photo */}
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 rounded-full border-2 border-dashed border-muted-foreground/30 flex items-center justify-center cursor-pointer hover:border-primary/50 transition-colors bg-secondary">
                <Camera className="w-6 h-6 text-muted-foreground" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground font-body">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Your name" className="pl-10 bg-secondary border-border text-foreground placeholder:text-muted-foreground font-body" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground font-body">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input type="email" placeholder="you@example.com" className="pl-10 bg-secondary border-border text-foreground placeholder:text-muted-foreground font-body" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground font-body">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="pl-10 pr-10 bg-secondary border-border text-foreground placeholder:text-muted-foreground font-body"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground font-body">Batch Year</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="e.g. 2024" className="pl-10 bg-secondary border-border text-foreground placeholder:text-muted-foreground font-body" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground font-body">Bio</Label>
              <Textarea placeholder="Tell the squad about yourself..." className="bg-secondary border-border text-foreground placeholder:text-muted-foreground font-body resize-none" rows={3} />
            </div>

            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold py-5">
              Join Alpha Squad
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6 font-body">
            Already a member?{" "}
            <Link to="/login" className="text-primary hover:underline">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
