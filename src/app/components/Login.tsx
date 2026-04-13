import { useState, useEffect } from 'react';
import { LogIn, User, Lock, GraduationCap, BookOpen, Award, Trophy, Star, Sparkles, Zap } from 'lucide-react';
import { motion, useAnimation } from 'motion/react';

interface LoginProps {
  onLogin: (username: string, password: string) => void;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isHovering, setIsHovering] = useState(false);
  const logoControls = useAnimation();

  useEffect(() => {
    // Generate floating particles
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);

    // Animate logo continuously
    logoControls.start({
      rotate: [0, 360],
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: "linear"
      }
    });
  }, [logoControls]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password) {
      setError('Please enter both username and password');
      return;
    }

    if (username === 'admin' && password === 'admin123') {
      onLogin(username, password);
      setError('');
    } else {
      setError('Invalid credentials. Use admin/admin123');
    }
  };

  return (
    <div className="size-full flex items-center justify-center relative overflow-hidden">
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-purple-500/20 to-fuchsia-600/20"
        animate={{
          background: [
            "linear-gradient(to bottom right, rgba(124, 58, 237, 0.2), rgba(168, 85, 247, 0.2), rgba(192, 38, 211, 0.2))",
            "linear-gradient(to bottom right, rgba(168, 85, 247, 0.2), rgba(192, 38, 211, 0.2), rgba(124, 58, 237, 0.2))",
            "linear-gradient(to bottom right, rgba(192, 38, 211, 0.2), rgba(124, 58, 237, 0.2), rgba(168, 85, 247, 0.2))",
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white/30"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Large animated orbs */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-violet-500/30 to-transparent rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-fuchsia-500/30 to-transparent rounded-full blur-3xl"
        animate={{
          x: [0, -80, 0],
          y: [0, -60, 0],
          scale: [1.2, 1, 1.2],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Animated geometric shapes */}
      <motion.div
        className="absolute top-20 left-20"
        animate={{
          rotate: [0, 360],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="w-16 h-16 border-4 border-violet-400/30 rounded-lg" />
      </motion.div>
      <motion.div
        className="absolute bottom-32 right-32"
        animate={{
          rotate: [360, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="w-20 h-20 border-4 border-fuchsia-400/30 rounded-full" />
      </motion.div>
      <motion.div
        className="absolute top-1/3 right-1/4"
        animate={{
          rotate: [0, 180, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="w-12 h-12 border-4 border-purple-400/30" style={{ clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)' }} />
      </motion.div>

      {/* Floating icons with glow */}
      <motion.div
        className="absolute top-24 right-1/4"
        animate={{
          y: [0, -25, 0],
          rotate: [0, 15, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <motion.div
          className="relative"
          whileHover={{ scale: 1.2 }}
        >
          <div className="absolute inset-0 bg-violet-400/50 blur-xl rounded-full" />
          <GraduationCap className="size-16 text-violet-300 relative z-10" />
        </motion.div>
      </motion.div>
      <motion.div
        className="absolute bottom-1/4 left-20"
        animate={{
          y: [0, 20, 0],
          rotate: [0, -12, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <motion.div
          className="relative"
          whileHover={{ scale: 1.2 }}
        >
          <div className="absolute inset-0 bg-fuchsia-400/50 blur-xl rounded-full" />
          <BookOpen className="size-14 text-fuchsia-300 relative z-10" />
        </motion.div>
      </motion.div>
      <motion.div
        className="absolute top-40 left-1/3"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 20, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <motion.div
          className="relative"
          whileHover={{ scale: 1.2 }}
        >
          <div className="absolute inset-0 bg-purple-400/50 blur-xl rounded-full" />
          <Award className="size-12 text-purple-300 relative z-10" />
        </motion.div>
      </motion.div>
      <motion.div
        className="absolute bottom-40 right-1/3"
        animate={{
          y: [0, 18, 0],
          rotate: [0, -18, 0],
        }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <motion.div
          className="relative"
          whileHover={{ scale: 1.2 }}
        >
          <div className="absolute inset-0 bg-pink-400/50 blur-xl rounded-full" />
          <Trophy className="size-14 text-pink-300 relative z-10" />
        </motion.div>
      </motion.div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]" />

      {/* Main login container */}
      <div className="relative z-10 flex items-center justify-center w-full max-w-6xl mx-auto px-8">
        {/* Left side - Branding */}
        <motion.div
          className="hidden lg:flex flex-1 flex-col items-center justify-center pr-16"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="relative mb-8"
            animate={logoControls}
            onHoverStart={() => setIsHovering(true)}
            onHoverEnd={() => setIsHovering(false)}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-violet-500/50 via-purple-500/50 to-fuchsia-500/50 blur-3xl rounded-full"
              animate={{
                scale: isHovering ? 1.3 : 1,
                opacity: isHovering ? 0.8 : 0.5,
              }}
            />
            <div className="relative w-32 h-32 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-full flex items-center justify-center shadow-2xl">
              <GraduationCap className="size-16 text-white" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-center"
          >
            <motion.h1
              className="text-5xl mb-4 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0%", "100%", "0%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                backgroundSize: "200% 200%"
              }}
            >
              Student Management
            </motion.h1>
            <p className="text-muted-foreground text-lg mb-6">
              Empowering education through technology
            </p>

            <div className="flex gap-4 justify-center">
              {[Star, Sparkles, Zap].map((Icon, index) => (
                <motion.div
                  key={index}
                  className="w-12 h-12 bg-white/5 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/10"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                    ease: "easeInOut"
                  }}
                  whileHover={{
                    scale: 1.2,
                    backgroundColor: "rgba(168, 85, 247, 0.2)",
                  }}
                >
                  <Icon className="size-6 text-purple-400" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right side - Login form */}
        <motion.div
          className="flex-1 max-w-md"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="relative bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden"
            whileHover={{ boxShadow: "0 25px 50px -12px rgba(168, 85, 247, 0.5)" }}
          >
            {/* Animated border gradient */}
            <motion.div
              className="absolute inset-0 rounded-3xl"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.5), transparent)",
              }}
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear"
              }}
            />

            <div className="relative z-10 p-8">
              {/* Header */}
              <motion.div
                className="text-center mb-8"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <motion.div
                  className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-2xl mb-4 shadow-lg relative"
                  whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-white/30 rounded-2xl"
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <User className="size-10 text-white relative z-10" />
                </motion.div>
                <h2 className="text-white mb-2">Welcome Back</h2>
                <p className="text-white/70">Sign in to access your account</p>
              </motion.div>

              {/* Form */}
              <motion.form
                onSubmit={handleSubmit}
                className="space-y-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <motion.div
                  className="space-y-2"
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  <label htmlFor="username" className="text-white/90">Username</label>
                  <motion.div
                    className="relative group"
                    whileFocus={{ scale: 1.02 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl blur opacity-0 group-focus-within:opacity-50 transition-opacity"
                    />
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-white/50 z-10" />
                    <input
                      id="username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="relative w-full pl-12 pr-4 py-3.5 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-white placeholder:text-white/40"
                      placeholder="Enter your username"
                    />
                  </motion.div>
                </motion.div>

                <motion.div
                  className="space-y-2"
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                >
                  <label htmlFor="password" className="text-white/90">Password</label>
                  <motion.div
                    className="relative group"
                    whileFocus={{ scale: 1.02 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl blur opacity-0 group-focus-within:opacity-50 transition-opacity"
                    />
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-white/50 z-10" />
                    <input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="relative w-full pl-12 pr-4 py-3.5 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-white placeholder:text-white/40"
                      placeholder="Enter your password"
                    />
                  </motion.div>
                </motion.div>

                {error && (
                  <motion.div
                    className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200 backdrop-blur-sm"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {error}
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  className="relative w-full py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-xl overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-violet-600"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <LogIn className="size-5" />
                    Sign In
                  </span>
                </motion.button>
              </motion.form>

              {/* Demo credentials */}
              <motion.div
                className="mt-6 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <p className="text-sm text-white/60 text-center">
                  Demo credentials:<br />
                  <span className="text-white/90">admin</span> / <span className="text-white/90">admin123</span>
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
