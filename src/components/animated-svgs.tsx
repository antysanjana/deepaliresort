"use client"

import { motion } from "framer-motion"

export const HeroSVG = () => (
  <motion.svg
    width="500"
    height="400"
    viewBox="0 0 500 400"
    className="w-full h-auto max-w-lg"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1 }}
  >
    {/* Sky gradient */}
    <defs>
      <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#87CEEB" />
        <stop offset="100%" stopColor="#E0F6FF" />
      </linearGradient>
      <linearGradient id="buildingGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#059669" />
      </linearGradient>
      <radialGradient id="sunGradient" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FCD34D" />
        <stop offset="100%" stopColor="#F59E0B" />
      </radialGradient>
    </defs>

    {/* Background */}
    <rect width="500" height="400" fill="url(#skyGradient)" />

    {/* Mountains in background */}
    <motion.path
      d="M0 250 L100 180 L200 220 L300 160 L400 200 L500 180 L500 400 L0 400 Z"
      fill="#6B7280"
      opacity="0.3"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 0.3 }}
      transition={{ delay: 0.5, duration: 1 }}
    />

    {/* Sun */}
    <motion.circle
      cx="400"
      cy="80"
      r="40"
      fill="url(#sunGradient)"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
    />

    {/* Sun rays */}
    {[...Array(8)].map((_, i) => (
      <motion.line
        key={i}
        x1="400"
        y1="80"
        x2={400 + Math.cos((i * Math.PI) / 4) * 60}
        y2={80 + Math.sin((i * Math.PI) / 4) * 60}
        stroke="#FCD34D"
        strokeWidth="3"
        opacity="0.6"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 1 + i * 0.1, duration: 0.5 }}
      />
    ))}

    {/* Main resort building */}
    <motion.rect
      x="150"
      y="200"
      width="200"
      height="120"
      fill="url(#buildingGradient)"
      rx="10"
      initial={{ y: 400, opacity: 0 }}
      animate={{ y: 200, opacity: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
    />

    {/* Building roof */}
    <motion.path
      d="M140 200 L250 150 L360 200 Z"
      fill="#DC2626"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.8 }}
    />

    {/* Windows */}
    {[...Array(6)].map((_, i) => (
      <motion.rect
        key={i}
        x={170 + (i % 3) * 50}
        y={220 + Math.floor(i / 3) * 40}
        width="25"
        height="25"
        fill="#FFF"
        rx="3"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.7, 1] }}
        transition={{
          delay: 1.5 + i * 0.2,
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
        }}
      />
    ))}

    {/* Palm trees */}
    <motion.g
      initial={{ x: -100, rotate: -20 }}
      animate={{ x: 0, rotate: 0 }}
      transition={{ delay: 1.8, type: "spring", stiffness: 80 }}
    >
      {/* Left palm tree */}
      <rect x="80" y="250" width="12" height="70" fill="#8B4513" rx="6" />
      <motion.ellipse
        cx="86"
        cy="240"
        rx="35"
        ry="20"
        fill="#22C55E"
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
      />
      <motion.ellipse
        cx="86"
        cy="240"
        rx="30"
        ry="15"
        fill="#16A34A"
        animate={{ rotate: [0, -8, 8, 0] }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
      />
    </motion.g>

    <motion.g
      initial={{ x: 100, rotate: 20 }}
      animate={{ x: 0, rotate: 0 }}
      transition={{ delay: 2, type: "spring", stiffness: 80 }}
    >
      {/* Right palm tree */}
      <rect x="380" y="240" width="12" height="80" fill="#8B4513" rx="6" />
      <motion.ellipse
        cx="386"
        cy="230"
        rx="40"
        ry="25"
        fill="#22C55E"
        animate={{ rotate: [0, -12, 12, 0] }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY }}
      />
      <motion.ellipse
        cx="386"
        cy="230"
        rx="35"
        ry="20"
        fill="#16A34A"
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
      />
    </motion.g>

    {/* Swimming pool */}
    <motion.ellipse
      cx="250"
      cy="350"
      rx="120"
      ry="30"
      fill="#3B82F6"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ delay: 2.2, duration: 1 }}
    />

    {/* Pool waves */}
    <motion.path
      d="M150 350 Q200 345 250 350 T350 350"
      stroke="#1D4ED8"
      strokeWidth="2"
      fill="none"
      animate={{ x: [0, 10, 0] }}
      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
    />

    {/* Clouds */}
    <motion.g animate={{ x: [0, 30, 0] }} transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}>
      <ellipse cx="100" cy="60" rx="25" ry="15" fill="white" opacity="0.8" />
      <ellipse cx="120" cy="55" rx="30" ry="18" fill="white" opacity="0.8" />
      <ellipse cx="140" cy="60" rx="20" ry="12" fill="white" opacity="0.8" />
    </motion.g>

    <motion.g animate={{ x: [0, -20, 0] }} transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}>
      <ellipse cx="350" cy="50" rx="20" ry="12" fill="white" opacity="0.7" />
      <ellipse cx="365" cy="45" rx="25" ry="15" fill="white" opacity="0.7" />
    </motion.g>
  </motion.svg>
)

export const RoomsSVG = () => (
  <motion.svg
    width="400"
    height="300"
    viewBox="0 0 400 300"
    className="w-full h-auto max-w-md"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8 }}
  >
    <defs>
      <linearGradient id="bedGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#F3F4F6" />
        <stop offset="100%" stopColor="#E5E7EB" />
      </linearGradient>
      <linearGradient id="wallGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FEF3C7" />
        <stop offset="100%" stopColor="#FDE68A" />
      </linearGradient>
    </defs>

    {/* Room background */}
    <rect width="400" height="300" fill="url(#wallGradient)" />

    {/* Floor */}
    <motion.rect
      x="0"
      y="220"
      width="400"
      height="80"
      fill="#92400E"
      initial={{ y: 300 }}
      animate={{ y: 220 }}
      transition={{ delay: 0.3, duration: 0.8 }}
    />

    {/* Bed base */}
    <motion.rect
      x="80"
      y="160"
      width="240"
      height="80"
      fill="#6B7280"
      rx="8"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ delay: 0.6, duration: 0.6 }}
    />

    {/* Mattress */}
    <motion.rect
      x="85"
      y="140"
      width="230"
      height="25"
      fill="url(#bedGradient)"
      rx="5"
      initial={{ y: 120, opacity: 0 }}
      animate={{ y: 140, opacity: 1 }}
      transition={{ delay: 0.9, duration: 0.6 }}
    />

    {/* Pillows */}
    <motion.ellipse
      cx="130"
      cy="135"
      rx="25"
      ry="12"
      fill="#FFF"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
    />
    <motion.ellipse
      cx="180"
      cy="135"
      rx="25"
      ry="12"
      fill="#FFF"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.4, type: "spring", stiffness: 200 }}
    />
    <motion.ellipse
      cx="230"
      cy="135"
      rx="25"
      ry="12"
      fill="#FFF"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.6, type: "spring", stiffness: 200 }}
    />
    <motion.ellipse
      cx="270"
      cy="135"
      rx="25"
      ry="12"
      fill="#FFF"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.8, type: "spring", stiffness: 200 }}
    />

    {/* Window */}
    <motion.rect
      x="30"
      y="50"
      width="80"
      height="100"
      fill="#DBEAFE"
      stroke="#3B82F6"
      strokeWidth="4"
      rx="5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.8 }}
    />

    {/* Window cross */}
    <line x1="70" y1="50" x2="70" y2="150" stroke="#3B82F6" strokeWidth="2" />
    <line x1="30" y1="100" x2="110" y2="100" stroke="#3B82F6" strokeWidth="2" />

    {/* Curtains */}
    <motion.path
      d="M25 45 Q35 55 25 65 Q35 75 25 85 Q35 95 25 105 Q35 115 25 125 Q35 135 25 145 Q35 155 25 155 L25 45"
      fill="#DC2626"
      initial={{ x: -50 }}
      animate={{ x: 0 }}
      transition={{ delay: 1.5, duration: 0.8 }}
    />
    <motion.path
      d="M115 45 Q105 55 115 65 Q105 75 115 85 Q105 95 115 105 Q105 115 115 125 Q105 135 115 145 Q105 155 115 155 L115 45"
      fill="#DC2626"
      initial={{ x: 50 }}
      animate={{ x: 0 }}
      transition={{ delay: 1.5, duration: 0.8 }}
    />

    {/* Bedside table */}
    <motion.rect
      x="340"
      y="180"
      width="40"
      height="40"
      fill="#8B4513"
      rx="4"
      initial={{ x: 400 }}
      animate={{ x: 340 }}
      transition={{ delay: 2, duration: 0.6 }}
    />

    {/* Lamp */}
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 0.5 }}>
      <rect x="355" y="160" width="4" height="20" fill="#4B5563" />
      <ellipse cx="357" cy="155" rx="12" ry="8" fill="#FCD34D" />
      <motion.circle
        cx="357"
        cy="155"
        r="15"
        fill="#FCD34D"
        opacity="0.3"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />
    </motion.g>

    {/* Decorative elements */}
    <motion.circle
      cx="200"
      cy="80"
      r="3"
      fill="#10B981"
      animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
    />
    <motion.circle
      cx="250"
      cy="60"
      r="2"
      fill="#EF4444"
      animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
      transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
    />
  </motion.svg>
)

export const DiningSVG = () => (
  <motion.svg
    width="400"
    height="300"
    viewBox="0 0 400 300"
    className="w-full h-auto max-w-md"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8 }}
  >
    <defs>
      <radialGradient id="plateGradient" cx="50%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFF" />
        <stop offset="100%" stopColor="#F3F4F6" />
      </radialGradient>
      <linearGradient id="tableGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#92400E" />
        <stop offset="100%" stopColor="#78350F" />
      </linearGradient>
    </defs>

    {/* Background */}
    <rect width="400" height="300" fill="#FEF3C7" />

    {/* Table */}
    <motion.ellipse
      cx="200"
      cy="200"
      rx="150"
      ry="80"
      fill="url(#tableGradient)"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ delay: 0.3, duration: 0.8 }}
    />

    {/* Table shadow */}
    <ellipse cx="200" cy="220" rx="140" ry="70" fill="#000" opacity="0.1" />

    {/* Main plate */}
    <motion.circle
      cx="200"
      cy="180"
      r="60"
      fill="url(#plateGradient)"
      stroke="#D1D5DB"
      strokeWidth="3"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
    />

    {/* Food items on plate */}
    <motion.circle
      cx="180"
      cy="170"
      r="12"
      fill="#EF4444"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 300 }}
    />
    <motion.circle
      cx="220"
      cy="170"
      r="12"
      fill="#22C55E"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.4, type: "spring", stiffness: 300 }}
    />
    <motion.circle
      cx="200"
      cy="190"
      r="15"
      fill="#F59E0B"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.6, type: "spring", stiffness: 300 }}
    />
    <motion.ellipse
      cx="200"
      cy="160"
      rx="20"
      ry="8"
      fill="#8B4513"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.8, type: "spring", stiffness: 300 }}
    />

    {/* Fork */}
    <motion.g
      initial={{ x: -50, rotate: -45 }}
      animate={{ x: 0, rotate: 0 }}
      transition={{ delay: 2, type: "spring", stiffness: 150 }}
    >
      <rect x="120" y="160" width="3" height="40" fill="#9CA3AF" />
      <rect x="118" y="158" width="2" height="8" fill="#9CA3AF" />
      <rect x="121" y="158" width="2" height="8" fill="#9CA3AF" />
      <rect x="124" y="158" width="2" height="8" fill="#9CA3AF" />
    </motion.g>

    {/* Knife */}
    <motion.g
      initial={{ x: 50, rotate: 45 }}
      animate={{ x: 0, rotate: 0 }}
      transition={{ delay: 2.2, type: "spring", stiffness: 150 }}
    >
      <rect x="277" y="160" width="3" height="40" fill="#9CA3AF" />
      <rect x="275" y="158" width="7" height="12" fill="#E5E7EB" />
    </motion.g>

    {/* Wine glass */}
    <motion.g
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.5, duration: 0.8 }}
    >
      <rect x="298" y="140" width="2" height="20" fill="#9CA3AF" />
      <ellipse cx="299" cy="160" rx="8" ry="3" fill="#9CA3AF" />
      <path d="M291 140 Q299 120 307 140 Q303 135 295 135 Z" fill="#DBEAFE" opacity="0.7" />
      <motion.path
        d="M293 138 Q299 125 305 138"
        fill="#3B82F6"
        opacity="0.6"
        animate={{ scaleY: [0.8, 1, 0.8] }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
      />
    </motion.g>

    {/* Candle */}
    <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 3, type: "spring", stiffness: 200 }}>
      <rect x="99" y="120" width="6" height="25" fill="#FCD34D" />
      <motion.ellipse
        cx="102"
        cy="115"
        rx="4"
        ry="8"
        fill="#F59E0B"
        animate={{ scaleY: [1, 1.3, 1], scaleX: [1, 0.8, 1] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />
      <motion.circle
        cx="102"
        cy="115"
        r="8"
        fill="#FCD34D"
        opacity="0.3"
        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />
    </motion.g>

    {/* Steam from food */}
    {[...Array(3)].map((_, i) => (
      <motion.path
        key={i}
        d={`M${190 + i * 10} 150 Q${195 + i * 10} 140 ${190 + i * 10} 130 Q${185 + i * 10} 120 ${190 + i * 10} 110`}
        stroke="#D1D5DB"
        strokeWidth="2"
        fill="none"
        opacity="0.6"
        animate={{ pathLength: [0, 1, 0], opacity: [0, 0.6, 0] }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          delay: i * 0.5,
        }}
      />
    ))}

    {/* Decorative sparkles */}
    {[...Array(5)].map((_, i) => (
      <motion.g key={i}>
        <motion.path
          d={`M${50 + i * 70} ${50 + (i % 2) * 20} L${52 + i * 70} ${55 + (i % 2) * 20} L${57 + i * 70} ${55 + (i % 2) * 20} L${53 + i * 70} ${58 + (i % 2) * 20} L${55 + i * 70} ${63 + (i % 2) * 20} L${50 + i * 70} ${60 + (i % 2) * 20} L${45 + i * 70} ${63 + (i % 2) * 20} L${47 + i * 70} ${58 + (i % 2) * 20} L${43 + i * 70} ${55 + (i % 2) * 20} L${48 + i * 70} ${55 + (i % 2) * 20} Z`}
          fill="#10B981"
          animate={{
            scale: [0, 1, 0],
            rotate: 360,
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.8,
          }}
        />
      </motion.g>
    ))}
  </motion.svg>
)

export const SpaSVG = () => (
  <motion.svg
    width="400"
    height="300"
    viewBox="0 0 400 300"
    className="w-full h-auto max-w-md"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8 }}
  >
    <defs>
      <radialGradient id="spaGradient" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F3E8FF" />
        <stop offset="100%" stopColor="#E9D5FF" />
      </radialGradient>
      <linearGradient id="tableGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#8B5CF6" />
        <stop offset="100%" stopColor="#7C3AED" />
      </linearGradient>
    </defs>

    {/* Background */}
    <rect width="400" height="300" fill="url(#spaGradient)" />

    {/* Massage table */}
    <motion.rect
      x="100"
      y="180"
      width="200"
      height="60"
      fill="url(#tableGradient)"
      rx="10"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ delay: 0.5, duration: 0.8 }}
    />

    {/* Table legs */}
    <motion.rect
      x="120"
      y="240"
      width="8"
      height="30"
      fill="#6B46C1"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ delay: 0.8, duration: 0.5 }}
    />
    <motion.rect
      x="272"
      y="240"
      width="8"
      height="30"
      fill="#6B46C1"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ delay: 0.8, duration: 0.5 }}
    />

    {/* Towel on table */}
    <motion.rect
      x="110"
      y="170"
      width="180"
      height="15"
      fill="#FFF"
      rx="3"
      initial={{ y: 150, opacity: 0 }}
      animate={{ y: 170, opacity: 1 }}
      transition={{ delay: 1, duration: 0.6 }}
    />

    {/* Candles */}
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
    >
      {/* Left candle */}
      <rect x="50" y="120" width="8" height="30" fill="#FCD34D" rx="4" />
      <motion.ellipse
        cx="54"
        cy="115"
        rx="5"
        ry="10"
        fill="#F59E0B"
        animate={{ scaleY: [1, 1.4, 1], scaleX: [1, 0.7, 1] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />
      <motion.circle
        cx="54"
        cy="115"
        r="12"
        fill="#FCD34D"
        opacity="0.3"
        animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0.1, 0.3] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />
    </motion.g>

    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.7, type: "spring", stiffness: 200 }}
    >
      {/* Right candle */}
      <rect x="342" y="130" width="8" height="25" fill="#FCD34D" rx="4" />
      <motion.ellipse
        cx="346"
        cy="125"
        rx="5"
        ry="8"
        fill="#F59E0B"
        animate={{ scaleY: [1, 1.3, 1], scaleX: [1, 0.8, 1] }}
        transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY }}
      />
      <motion.circle
        cx="346"
        cy="125"
        r="10"
        fill="#FCD34D"
        opacity="0.3"
        animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0.1, 0.3] }}
        transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY }}
      />
    </motion.g>

    {/* Lotus flower */}
    <motion.g
      initial={{ scale: 0, rotate: -90 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 2, type: "spring", stiffness: 150 }}
    >
      {/* Lotus petals */}
      <ellipse cx="200" cy="80" rx="20" ry="8" fill="#EC4899" />
      <ellipse cx="200" cy="80" rx="20" ry="8" fill="#F472B6" transform="rotate(45 200 80)" />
      <ellipse cx="200" cy="80" rx="20" ry="8" fill="#FBBF24" transform="rotate(90 200 80)" />
      <ellipse cx="200" cy="80" rx="20" ry="8" fill="#F472B6" transform="rotate(135 200 80)" />
      <ellipse cx="200" cy="80" rx="20" ry="8" fill="#EC4899" transform="rotate(180 200 80)" />
      <ellipse cx="200" cy="80" rx="20" ry="8" fill="#F472B6" transform="rotate(225 200 80)" />
      <ellipse cx="200" cy="80" rx="20" ry="8" fill="#FBBF24" transform="rotate(270 200 80)" />
      <ellipse cx="200" cy="80" rx="20" ry="8" fill="#F472B6" transform="rotate(315 200 80)" />

      {/* Lotus center */}
      <circle cx="200" cy="80" r="8" fill="#FCD34D" />
      <motion.circle
        cx="200"
        cy="80"
        r="12"
        fill="#FBBF24"
        opacity="0.4"
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.1, 0.4] }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
      />
    </motion.g>

    {/* Essential oil bottles */}
    <motion.g
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 2.5, duration: 0.8 }}
    >
      <rect x="320" y="200" width="12" height="20" fill="#22C55E" rx="2" />
      <rect x="322" y="195" width="8" height="8" fill="#16A34A" rx="1" />
      <circle cx="326" cy="199" r="2" fill="#FCD34D" />
    </motion.g>

    <motion.g
      initial={{ x: -30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 2.7, duration: 0.8 }}
    >
      <rect x="340" y="205" width="10" height="15" fill="#3B82F6" rx="2" />
      <rect x="341" y="202" width="8" height="6" fill="#1D4ED8" rx="1" />
      <circle cx="345" cy="205" r="1.5" fill="#FCD34D" />
    </motion.g>

    {/* Zen stones */}
    <motion.ellipse
      cx="80"
      cy="200"
      rx="15"
      ry="8"
      fill="#6B7280"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 3, type: "spring", stiffness: 200 }}
    />
    <motion.ellipse
      cx="85"
      cy="190"
      rx="12"
      ry="6"
      fill="#9CA3AF"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 3.2, type: "spring", stiffness: 200 }}
    />
    <motion.ellipse
      cx="90"
      cy="182"
      rx="10"
      ry="5"
      fill="#D1D5DB"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 3.4, type: "spring", stiffness: 200 }}
    />

    {/* Floating sparkles */}
    {[...Array(8)].map((_, i) => (
      <motion.circle
        key={i}
        cx={80 + i * 40}
        cy={40 + (i % 2) * 20}
        r="2"
        fill="#A855F7"
        animate={{
          y: [0, -15, 0],
          opacity: [0, 1, 0],
          scale: [0, 1, 0],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          delay: i * 0.4,
        }}
      />
    ))}
  </motion.svg>
)

export const LocationSVG = () => (
  <motion.svg
    width="400"
    height="300"
    viewBox="0 0 400 300"
    className="w-full h-auto max-w-md"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8 }}
  >
    <defs>
      <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ECFDF5" />
        <stop offset="100%" stopColor="#D1FAE5" />
      </linearGradient>
      <radialGradient id="pinGradient" cx="50%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#EF4444" />
        <stop offset="100%" stopColor="#DC2626" />
      </radialGradient>
    </defs>

    {/* Map background */}
    <rect width="400" height="300" fill="url(#mapGradient)" />

    {/* Map grid lines */}
    {[...Array(8)].map((_, i) => (
      <motion.line
        key={`v-${i}`}
        x1={i * 50}
        y1="0"
        x2={i * 50}
        y2="300"
        stroke="#10B981"
        strokeWidth="1"
        opacity="0.2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }}
      />
    ))}
    {[...Array(6)].map((_, i) => (
      <motion.line
        key={`h-${i}`}
        x1="0"
        y1={i * 50}
        x2="400"
        y2={i * 50}
        stroke="#10B981"
        strokeWidth="1"
        opacity="0.2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.8 + i * 0.1, duration: 0.8 }}
      />
    ))}

    {/* Roads */}
    <motion.path
      d="M50 150 Q150 120 250 150 Q300 160 350 140"
      stroke="#6B7280"
      strokeWidth="12"
      fill="none"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 1.5, duration: 2 }}
    />
    <motion.path
      d="M50 150 Q150 120 250 150 Q300 160 350 140"
      stroke="#FFF"
      strokeWidth="3"
      strokeDasharray="8,8"
      fill="none"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 2, duration: 1.5 }}
    />

    {/* Secondary road */}
    <motion.path
      d="M200 50 L200 250"
      stroke="#9CA3AF"
      strokeWidth="8"
      fill="none"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 2.5, duration: 1 }}
    />
    <motion.path
      d="M200 50 L200 250"
      stroke="#FFF"
      strokeWidth="2"
      strokeDasharray="6,6"
      fill="none"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 3, duration: 0.8 }}
    />

    {/* Buildings */}
    <motion.rect
      x="120"
      y="100"
      width="30"
      height="40"
      fill="#10B981"
      rx="3"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ delay: 3.5, duration: 0.5 }}
    />
    <motion.rect
      x="280"
      y="90"
      width="25"
      height="35"
      fill="#059669"
      rx="3"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ delay: 3.7, duration: 0.5 }}
    />
    <motion.rect
      x="320"
      y="180"
      width="35"
      height="45"
      fill="#10B981"
      rx="3"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ delay: 3.9, duration: 0.5 }}
    />

    {/* Main location pin */}
    <motion.g
      initial={{ y: -100, scale: 0 }}
      animate={{ y: 0, scale: 1 }}
      transition={{ delay: 4, type: "spring", stiffness: 200, damping: 10 }}
    >
      <path d="M200 80 Q200 50 230 50 Q260 50 260 80 Q260 110 230 150 Q200 110 200 80 Z" fill="url(#pinGradient)" />
      <circle cx="230" cy="70" r="15" fill="white" />
      <motion.circle
        cx="230"
        cy="70"
        r="25"
        stroke="#EF4444"
        strokeWidth="3"
        fill="none"
        animate={{ scale: [1, 2, 1], opacity: [1, 0, 1] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />
    </motion.g>

    {/* Smaller location markers */}
    <motion.circle
      cx="120"
      cy="200"
      r="8"
      fill="#3B82F6"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 4.5, type: "spring", stiffness: 300 }}
    />
    <motion.circle
      cx="320"
      cy="100"
      r="6"
      fill="#F59E0B"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 4.7, type: "spring", stiffness: 300 }}
    />

    {/* Distance indicators */}
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 5, duration: 0.8 }}>
      <path d="M230 150 Q250 170 280 160" stroke="#10B981" strokeWidth="2" fill="none" strokeDasharray="4,4" />
      <text x="255" y="175" fill="#059669" fontSize="12" fontWeight="bold">
        2.5km
      </text>
    </motion.g>

    {/* Compass */}
    <motion.g
      initial={{ rotate: -180, scale: 0 }}
      animate={{ rotate: 0, scale: 1 }}
      transition={{ delay: 5.5, type: "spring", stiffness: 150 }}
    >
      <circle cx="350" cy="50" r="25" fill="#FFF" stroke="#10B981" strokeWidth="2" />
      <path d="M350 30 L355 45 L350 50 L345 45 Z" fill="#EF4444" />
      <path d="M350 50 L355 65 L350 70 L345 65 Z" fill="#6B7280" />
      <text x="340" y="85" fill="#059669" fontSize="10" fontWeight="bold">
        N
      </text>
    </motion.g>

    {/* Animated route */}
    <motion.circle
      cx="0"
      cy="0"
      r="4"
      fill="#10B981"
      animate={{
        offsetDistance: ["0%", "100%"],
      }}
      transition={{
        duration: 4,
        repeat: Number.POSITIVE_INFINITY,
        ease: "linear",
      }}
      style={{
        offsetPath: "path('M50 150 Q150 120 250 150 Q300 160 350 140')",
      }}
    />
  </motion.svg>
)

export const ContactSVG = () => (
  <motion.svg
    width="350"
    height="250"
    viewBox="0 0 350 250"
    className="w-full h-auto max-w-sm"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8 }}
  >
    <defs>
      <linearGradient id="phoneGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#3B82F6" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>
      <linearGradient id="laptopGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#6B7280" />
        <stop offset="100%" stopColor="#4B5563" />
      </linearGradient>
    </defs>

    {/* Background */}
    <rect width="350" height="250" fill="#F8FAFC" />

    {/* Desk */}
    <motion.ellipse
      cx="175"
      cy="200"
      rx="150"
      ry="40"
      fill="#E2E8F0"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ delay: 0.3, duration: 0.8 }}
    />

    {/* Laptop */}
    <motion.g initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }}>
      {/* Laptop base */}
      <rect x="120" y="160" width="110" height="60" fill="url(#laptopGradient)" rx="8" />
      <rect x="125" y="165" width="100" height="50" fill="#1F2937" rx="4" />

      {/* Laptop screen */}
      <rect x="130" y="80" width="90" height="80" fill="#111827" rx="6" />
      <rect x="135" y="85" width="80" height="60" fill="#3B82F6" rx="3" />

      {/* Screen content */}
      <rect x="140" y="90" width="70" height="3" fill="#FFF" opacity="0.8" />
      <rect x="140" y="100" width="50" height="3" fill="#FFF" opacity="0.6" />
      <rect x="140" y="110" width="60" height="3" fill="#FFF" opacity="0.6" />
      <rect x="140" y="120" width="45" height="3" fill="#FFF" opacity="0.6" />

      {/* Keyboard */}
      {[...Array(30)].map((_, i) => (
        <rect
          key={i}
          x={130 + (i % 10) * 8}
          y={170 + Math.floor(i / 10) * 8}
          width="6"
          height="6"
          fill="#374151"
          rx="1"
        />
      ))}
    </motion.g>

    {/* Phone */}
    <motion.g
      initial={{ x: -100, rotate: -45 }}
      animate={{ x: 0, rotate: 0 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 150 }}
    >
      <rect x="60" y="100" width="40" height="80" fill="url(#phoneGradient)" rx="12" />
      <rect x="65" y="110" width="30" height="50" fill="#DBEAFE" rx="4" />
      <circle cx="80" cy="170" r="6" fill="#1D4ED8" />

      {/* Phone screen content */}
      <rect x="70" y="115" width="20" height="2" fill="#1D4ED8" />
      <rect x="70" y="125" width="15" height="2" fill="#1D4ED8" />
      <rect x="70" y="135" width="18" height="2" fill="#1D4ED8" />
    </motion.g>

    {/* Signal waves from phone */}
    {[...Array(3)].map((_, i) => (
      <motion.path
        key={i}
        d={`M110 120 Q${120 + i * 10} ${115 - i * 5} ${130 + i * 15} 120`}
        stroke="#22C55E"
        strokeWidth="3"
        fill="none"
        animate={{ opacity: [0, 1, 0] }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          delay: i * 0.3,
        }}
      />
    ))}

    {/* Email envelope */}
    <motion.g
      initial={{ x: 100, scale: 0 }}
      animate={{ x: 0, scale: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200 }}
    >
      <rect x="250" y="140" width="70" height="50" fill="#F59E0B" rx="6" />
      <motion.path
        d="M250 140 L285 165 L320 140"
        stroke="#D97706"
        strokeWidth="3"
        fill="none"
        animate={{ pathLength: [0, 1] }}
        transition={{ delay: 2.5, duration: 1 }}
      />

      {/* Email flying effect */}
      <motion.circle
        cx="285"
        cy="155"
        r="3"
        fill="#FCD34D"
        animate={{
          scale: [0, 1, 0],
          y: [-20, 0, -20],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          delay: 3,
        }}
      />
    </motion.g>

    {/* Chat bubbles */}
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2.8, type: "spring", stiffness: 200 }}
    >
      <ellipse cx="80" cy="50" rx="25" ry="15" fill="#10B981" />
      <path d="M70 60 Q80 70 90 60" fill="#10B981" />
      <rect x="65" y="45" width="30" height="2" fill="#FFF" />
      <rect x="65" y="50" width="20" height="2" fill="#FFF" />
    </motion.g>

    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 3.2, type: "spring", stiffness: 200 }}
    >
      <ellipse cx="270" cy="60" rx="30" ry="18" fill="#3B82F6" />
      <path d="M255 75 Q270 85 285 75" fill="#3B82F6" />
      <rect x="250" y="55" width="35" height="2" fill="#FFF" />
      <rect x="250" y="60" width="25" height="2" fill="#FFF" />
      <rect x="250" y="65" width="30" height="2" fill="#FFF" />
    </motion.g>

    {/* Connection lines */}
    <motion.path
      d="M100 140 Q150 100 200 120"
      stroke="#10B981"
      strokeWidth="2"
      strokeDasharray="5,5"
      fill="none"
      animate={{ pathLength: [0, 1, 0] }}
      transition={{
        duration: 3,
        repeat: Number.POSITIVE_INFINITY,
        delay: 4,
      }}
    />

    {/* Floating icons */}
    {[
      { x: 50, y: 30, icon: "📞" },
      { x: 300, y: 40, icon: "✉️" },
      { x: 30, y: 80, icon: "💬" },
      { x: 320, y: 90, icon: "📱" },
    ].map((item, i) => (
      <motion.text
        key={i}
        x={item.x}
        y={item.y}
        fontSize="20"
        animate={{
          y: [item.y, item.y - 10, item.y],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          delay: i * 0.5,
        }}
      >
        {item.icon}
      </motion.text>
    ))}
  </motion.svg>
)
