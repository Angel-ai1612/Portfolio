// ============================================
// MOHAMMED ABDUL RAHMAN — AWWWARDS-LEVEL PORTFOLIO
// 11 Design Systems at MAXIMUM INTENSITY
// 
// 1. Glassmorphism        5. Isometric Design      9. Motion Design
// 2. Skeuomorphism          6. Immersive 3D         10. Scroll Choreography (GSAP)
// 3. Liquid Glass           7. Kinetic UI           11. Physics-Based Motion (Spring)
// 4. Bento Grid             8. Morphing UI          + Three.js WebGL Background
//
// NOT your average AI-built website.
// ============================================

import { useEffect, useRef, useState, useCallback, useMemo } from 'react'
import {
  motion, useScroll, useTransform, useSpring, useMotionValue,
  useVelocity, AnimatePresence, useAnimationFrame
} from 'framer-motion'
import { useSpring as useReactSpring, animated as AnimatedDiv, config } from '@react-spring/web'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Github, Linkedin, Mail, ExternalLink, ChevronDown,
  Code2, Brain, Database, Globe, Terminal, Sparkles,
  ArrowUpRight, Zap, Layers, Cpu, Eye, Shield, Send,
  Star, Heart, Flame, Rocket, Target, Award, Coffee,
  MousePointer2, ArrowRight, Download, Play
} from 'lucide-react'
import './App.css'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

// ============================================
// THREE.JS WEBGL BACKGROUND — IMMERSIVE 3D
// ============================================

const WebGLBackground = () => {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: 0.5, y: 0.5 })
  const rendererRef = useRef(null)
  const frameRef = useRef(0)

  useEffect(() => {
    // Dynamic import to avoid SSR issues
    const initThree = async () => {
      const THREE = await import('three')
      const canvas = canvasRef.current
      if (!canvas) return

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
      camera.position.z = 5

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      rendererRef.current = renderer

      // Create floating particles
      const particleCount = 200
      const positions = new Float32Array(particleCount * 3)
      const colors = new Float32Array(particleCount * 3)
      const sizes = new Float32Array(particleCount)

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20
        positions[i * 3 + 1] = (Math.random() - 0.5) * 20
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10

        const isCyan = Math.random() > 0.5
        colors[i * 3] = isCyan ? 0.02 : 0.96
        colors[i * 3 + 1] = isCyan ? 0.71 : 0.59
        colors[i * 3 + 2] = isCyan ? 0.83 : 0.04

        sizes[i] = Math.random() * 3 + 1
      }

      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
      geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

      const material = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) }
        },
        vertexShader: `
          attribute float size;
          attribute vec3 color;
          varying vec3 vColor;
          uniform float uTime;
          uniform vec2 uMouse;

          void main() {
            vColor = color;
            vec3 pos = position;
            pos.x += sin(uTime * 0.5 + position.y) * 0.3;
            pos.y += cos(uTime * 0.3 + position.x) * 0.3;
            pos.z += sin(uTime * 0.4 + position.z) * 0.2;

            float dist = distance(uMouse, vec2(pos.x * 0.1 + 0.5, pos.y * 0.1 + 0.5));
            pos.z += smoothstep(0.5, 0.0, dist) * 2.0;

            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = size * (300.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;

          void main() {
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;
            float alpha = 1.0 - smoothstep(0.3, 0.5, dist);
            gl_FragColor = vec4(vColor, alpha * 0.8);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })

      const particles = new THREE.Points(geometry, material)
      scene.add(particles)

      // Mouse handler
      const handleMouseMove = (e) => {
        mouseRef.current = {
          x: e.clientX / window.innerWidth,
          y: 1 - e.clientY / window.innerHeight
        }
      }
      window.addEventListener('mousemove', handleMouseMove)

      // Resize handler
      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
      }
      window.addEventListener('resize', handleResize)

      // Animation loop
      const clock = new THREE.Clock()
      const animate = () => {
        frameRef.current = requestAnimationFrame(animate)
        const elapsedTime = clock.getElapsedTime()

        material.uniforms.uTime.value = elapsedTime
        material.uniforms.uMouse.value.set(mouseRef.current.x, mouseRef.current.y)

        particles.rotation.y = elapsedTime * 0.05
        particles.rotation.x = Math.sin(elapsedTime * 0.1) * 0.1

        renderer.render(scene, camera)
      }
      animate()

      return () => {
        cancelAnimationFrame(frameRef.current)
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('resize', handleResize)
        renderer.dispose()
        geometry.dispose()
        material.dispose()
      }
    }

    const cleanup = initThree()
    return () => {
      cleanup?.then?.(fn => fn())
    }
  }, [])

  return <canvas ref={canvasRef} className="webgl-canvas" />
}

// ============================================
// 10. SCROLL CHOREOGRAPHY — GSAP SCROLLTRIGGER
// ============================================

const useScrollChoreography = (containerRef, triggers) => {
  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      triggers.forEach(({ selector, animation, scrollTrigger }) => {
        const elements = containerRef.current.querySelectorAll(selector)
        if (elements.length === 0) return

        gsap.from(elements, {
          ...animation,
          scrollTrigger: {
            trigger: containerRef.current,
            start: scrollTrigger?.start || 'top 80%',
            end: scrollTrigger?.end || 'bottom 20%',
            toggleActions: scrollTrigger?.toggleActions || 'play none none reverse',
            scrub: scrollTrigger?.scrub || false,
            ...scrollTrigger
          }
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])
}

// ============================================
// 11. PHYSICS-BASED MOTION — REACT SPRING
// ============================================

const PhysicsCard = ({ children, delay = 0 }) => {
  const [ref, isInView] = useInView(0.2)

  const springProps = useReactSpring({
    from: { opacity: 0, y: 100, rotateX: 45, scale: 0.8 },
    to: isInView
      ? { opacity: 1, y: 0, rotateX: 0, scale: 1 }
      : { opacity: 0, y: 100, rotateX: 45, scale: 0.8 },
    config: { mass: 2, tension: 170, friction: 26 },
    delay: delay * 1000
  })

  return (
    <AnimatedDiv
      ref={ref}
      style={{
        ...springProps,
        transformOrigin: 'center bottom'
      }}
    >
      {children}
    </AnimatedDiv>
  )
}

const PhysicsButton = ({ children, onClick }) => {
  const [pressed, setPressed] = useState(false)

  const springProps = useReactSpring({
    scale: pressed ? 0.92 : 1,
    config: { mass: 1, tension: 500, friction: 30 }
  })

  return (
    <AnimatedDiv
      style={springProps}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onClick={onClick}
    >
      {children}
    </AnimatedDiv>
  )
}

// ============================================
// CUSTOM HOOKS
// ============================================

const useMousePosition = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const handler = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])
  return pos
}

const useInView = (threshold = 0.15) => {
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsInView(true) },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])
  return [ref, isInView]
}

// ============================================
// 8. MORPHING UI — SVG BLOB
// ============================================

const MorphingBlob = ({ color = 'cyan', className = '' }) => {
  const paths = useMemo(() => [
    'M440,320Q380,390,310,420Q240,450,170,410Q100,370,80,290Q60,210,110,150Q160,90,240,80Q320,70,390,110Q460,150,480,230Q500,310,440,320Z',
    'M420,310Q360,380,290,410Q220,440,150,400Q80,360,70,280Q60,200,120,140Q180,80,260,70Q340,60,410,100Q480,140,490,220Q500,300,420,310Z',
    'M450,330Q400,400,320,430Q240,460,170,420Q100,380,90,300Q80,220,130,160Q180,100,260,90Q340,80,410,120Q480,160,490,240Q500,320,450,330Z',
    'M440,320Q380,390,310,420Q240,450,170,410Q100,370,80,290Q60,210,110,150Q160,90,240,80Q320,70,390,110Q460,150,480,230Q500,310,440,320Z'
  ], [])

  return (
    <div className={`morphing-blob ${className}`}>
      <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`blobGrad-${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color === 'cyan' ? '#06b6d4' : '#f59e0b'} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color === 'cyan' ? '#0891b2' : '#d97706'} stopOpacity="0.05" />
          </linearGradient>
          <filter id={`blobFilter-${color}`}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
            <feColorMatrix in="blur" type="matrix" values="
              1 0 0 0 0
              0 1 0 0 0
              0 0 1 0 0
              0 0 0 18 -7
            " result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
        <motion.path
          fill={`url(#blobGrad-${color})`}
          filter={`url(#blobFilter-${color})`}
          animate={{ d: paths }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            times: [0, 0.33, 0.66, 1]
          }}
        />
      </svg>
    </div>
  )
}

// ============================================
// 7. KINETIC UI — LETTER ANIMATION
// ============================================

const KineticText = ({ text, className = '', delay = 0, type = 'words' }) => {
  const items = type === 'words' ? text.split(' ') : text.split('')
  const [ref, isInView] = useInView(0.3)

  return (
    <motion.span ref={ref} className={`kinetic-text ${className}`}>
      {items.map((item, i) => (
        <motion.span
          key={i}
          className="kinetic-item"
          initial={{ opacity: 0, y: 80, rotateX: -90, scale: 0.5 }}
          animate={isInView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
          transition={{
            duration: 0.8,
            delay: delay + i * 0.06,
            ease: [0.16, 1, 0.3, 1]
          }}
          whileHover={{
            scale: 1.2,
            color: '#06b6d4',
            textShadow: '0 0 30px rgba(6,182,212,0.6)',
            transition: { duration: 0.15 }
          }}
        >
          {item === ' ' ? '\u00A0' : item}
          {type === 'words' && i < items.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </motion.span>
  )
}

// ============================================
// 3. LIQUID GLASS — ADVANCED
// ============================================

const LiquidGlassCard = ({ children, className = '', intensity = 1 }) => {
  const cardRef = useRef(null)
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 })

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100
    })
  }, [])

  return (
    <div
      ref={cardRef}
      className={`liquid-glass-card ${className}`}
      onMouseMove={handleMouseMove}
    >
      <div
        className="liquid-glass-glow"
        style={{
          background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, rgba(6,182,212,${0.2 * intensity}), transparent 50%)`
        }}
      />
      <div className="liquid-glass-edge" />
      <div className="liquid-glass-highlight" />
      <div className="liquid-glass-content">
        {children}
      </div>
    </div>
  )
}

// ============================================
// 5. ISOMETRIC DESIGN — 3D CARDS
// ============================================

const IsometricCard = ({ icon: Icon, title, skills, color, level, delay = 0 }) => {
  const [ref, isInView] = useInView()
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      className="iso-wrapper"
      initial={{ opacity: 0, y: 100 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="iso-card"
        animate={{
          rotateX: isHovered ? 0 : 55,
          rotateZ: isHovered ? 0 : -45,
          scale: isHovered ? 1.1 : 1,
          z: isHovered ? 80 : 0
        }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className={`iso-face iso-front iso-${color}`}>
          <div className="iso-icon-box">
            <Icon size={36} strokeWidth={1.2} />
          </div>
          <h3 className="iso-title">{title}</h3>
          <div className="iso-skills">
            {skills.map((skill, i) => (
              <motion.span
                key={i}
                className="iso-skill"
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: delay + 0.6 + i * 0.1, type: 'spring', stiffness: 200 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
          <div className="iso-bar">
            <motion.div
              className="iso-fill"
              initial={{ width: 0 }}
              animate={isInView ? { width: `${level}%` } : {}}
              transition={{ duration: 2.5, delay: delay + 0.4, ease: 'easeOut' }}
            />
          </div>
          <span className="iso-level">{level}%</span>
        </div>
        <div className={`iso-face iso-side iso-${color}-side`} />
        <div className={`iso-face iso-top iso-${color}-top`} />
      </motion.div>
      <div className="iso-shadow" />
    </motion.div>
  )
}

// ============================================
// 2. SKEUOMORPHISM — 3D BUTTONS
// ============================================

const SkeuoButton = ({ children, href, icon: Icon, variant = 'primary', onClick, className = '' }) => {
  const [pressed, setPressed] = useState(false)
  const [ripples, setRipples] = useState([])

  const addRipple = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = Date.now()
    setRipples(prev => [...prev, { x, y, id }])
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 700)
  }

  const Component = href ? 'a' : 'button'

  return (
    <Component
      href={href}
      onClick={(e) => { addRipple(e); onClick?.(e) }}
      className={`skeuo-btn skeuo-${variant} ${className}`}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
    >
      <motion.span
        className="skeuo-inner"
        animate={{ y: pressed ? 3 : 0, scale: pressed ? 0.96 : 1 }}
        transition={{ duration: 0.12 }}
      >
        {Icon && <Icon size={18} />}
        <span>{children}</span>
      </motion.span>
      <span className="skeuo-shine" />
      {ripples.map(ripple => (
        <motion.span
          key={ripple.id}
          className="skeuo-ripple"
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 5, opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{ left: ripple.x, top: ripple.y }}
        />
      ))}
      <span className="skeuo-depth" />
    </Component>
  )
}

// ============================================
// 4. BENTO GRID — PROJECT CARDS
// ============================================

const BentoCard = ({ project, index, featured = false }) => {
  const [ref, isInView] = useInView()
  const [isHovered, setIsHovered] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 })

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100
    })
  }, [])

  return (
    <motion.div
      ref={ref}
      className={`bento-card ${featured ? 'bento-featured' : ''}`}
      initial={{ opacity: 0, scale: 0.8, y: 60 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{
        duration: 1,
        delay: index * 0.25,
        ease: [0.16, 1, 0.3, 1]
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
    >
      <div className="bento-glass">
        <motion.div
          className="bento-border"
          animate={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(6,182,212,0.5), transparent 60%)`
          }}
          transition={{ duration: 0.3 }}
        />

        <div className="bento-content">
          <div className="bento-header">
            <motion.div
              className="bento-icon"
              animate={{
                rotate: isHovered ? [0, -10, 10, -5, 0] : 0,
                scale: isHovered ? 1.15 : 1
              }}
              transition={{ duration: 0.6 }}
            >
              {project.icon}
            </motion.div>
            <div className="bento-links">
              {project.live && (
                <motion.a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-link"
                  whileHover={{ scale: 1.25, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ExternalLink size={16} />
                </motion.a>
              )}
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bento-link"
                whileHover={{ scale: 1.25, rotate: -15 }}
                whileTap={{ scale: 0.9 }}
              >
                <Github size={16} />
              </motion.a>
            </div>
          </div>

          <h3 className="bento-title">{project.title}</h3>
          <p className="bento-desc">{project.description}</p>

          <div className="bento-tech">
            {project.tech.map((t, i) => (
              <motion.span
                key={i}
                className="bento-tech-tag"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.25 + 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.15, y: -3, backgroundColor: 'rgba(6,182,212,0.2)' }}
              >
                {t}
              </motion.span>
            ))}
          </div>

          <div className="bento-specular" />
        </div>

        <div className="bento-corner bento-corner-tl" />
        <div className="bento-corner bento-corner-br" />
      </div>
    </motion.div>
  )
}

// ============================================
// 6. IMMERSIVE 3D — TILT CARDS
// ============================================

const TiltCard = ({ children, className = '', intensity = 20 }) => {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [glare, setGlare] = useState({ x: 50, y: 50 })

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({
      x: (y - 0.5) * intensity,
      y: (x - 0.5) * -intensity
    })
    setGlare({ x: x * 100, y: y * 100 })
  }, [intensity])

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 })
    setGlare({ x: 50, y: 50 })
  }, [])

  return (
    <motion.div
      ref={cardRef}
      className={`tilt-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        transformPerspective: 1500
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div
        className="tilt-glare"
        style={{
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.2), transparent 60%)`
        }}
      />
      {children}
    </motion.div>
  )
}

// ============================================
// SCROLL PROGRESS + NAVIGATION
// ============================================

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  return <motion.div className="scroll-progress" style={{ scaleX }} />
}

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = ['hero', 'skills', 'projects', 'experience', 'contact']
      for (const s of [...sections].reverse()) {
        const el = document.getElementById(s)
        if (el && el.getBoundingClientRect().top <= 150) {
          setActive(s)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Work' },
    { id: 'experience', label: 'Journey' },
    { id: 'contact', label: 'Connect' }
  ]

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      <motion.nav
        className={`main-nav ${scrolled ? 'nav-scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="nav-container">
          <motion.div
            className="nav-logo"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollTo('hero')}
          >
            <span className="logo-bracket">{'<'}</span>
            <span className="logo-text">MAR</span>
            <span className="logo-bracket">{'/>'}</span>
          </motion.div>

          <div className="nav-links-desktop">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                className={`nav-link ${active === item.id ? 'nav-active' : ''}`}
                onClick={() => scrollTo(item.id)}
                whileHover={{ y: -3 }}
                whileTap={{ y: 0 }}
              >
                {item.label}
                {active === item.id && (
                  <motion.div
                    className="nav-indicator"
                    layoutId="navIndicator"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          <SkeuoButton
            href="mailto:abdulrahman161206@gmail.com"
            icon={Mail}
            variant="accent"
            className="nav-cta"
          >
            Let's Talk
          </SkeuoButton>

          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <motion.span
              animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 8 : 0 }}
              className="toggle-line"
            />
            <motion.span
              animate={{ opacity: mobileOpen ? 0 : 1, scaleX: mobileOpen ? 0 : 1 }}
              className="toggle-line"
            />
            <motion.span
              animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -8 : 0 }}
              className="toggle-line"
            />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navItems.map((item, i) => (
              <motion.button
                key={item.id}
                className="mobile-link"
                onClick={() => scrollTo(item.id)}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ============================================
// HERO SECTION — MAXIMUM IMPACT
// ============================================

const HeroSection = () => {
  const mousePosition = useMousePosition()
  const [ref, isInView] = useInView()
  const [titleIndex, setTitleIndex] = useState(0)
  const heroRef = useRef(null)

  const titles = ['AI/ML Engineer', 'AI System Builder', 'AI Product Developer']

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex(prev => (prev + 1) % titles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  // GSAP ScrollTrigger for hero parallax
  useEffect(() => {
    if (!heroRef.current) return

    const ctx = gsap.context(() => {
      gsap.to('.hero-content', {
        y: -100,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  const parallaxX = useTransform(
    useMotionValue(mousePosition.x),
    [0, 1200],
    [-50, 50]
  )
  const parallaxY = useTransform(
    useMotionValue(mousePosition.y),
    [0, 800],
    [-40, 40]
  )

  return (
    <section id="hero" className="hero-section" ref={heroRef}>
      <WebGLBackground />
      <MorphingBlob color="cyan" className="blob-1" />
      <MorphingBlob color="amber" className="blob-2" />

      <div className="hero-content">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.span
            className="badge-dot"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <Sparkles size={14} />
          <span>Open to Opportunities</span>
        </motion.div>

        <div className="hero-title-wrapper">
          <KineticText text="Mohammed" className="hero-name" delay={0.3} />
          <br />
          <KineticText text="Abdul Rahman" className="hero-name accent" delay={0.7} />
        </div>

        <motion.div
          className="hero-titles"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <div className="title-carousel">
            <AnimatePresence mode="wait">
              <motion.span
                key={titleIndex}
                className="carousel-item"
                initial={{ opacity: 0, y: 40, filter: 'blur(15px)', scale: 0.9 }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
                exit={{ opacity: 0, y: -40, filter: 'blur(15px)', scale: 0.9 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {titles[titleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="title-indicators">
            {titles.map((_, i) => (
              <motion.div
                key={i}
                className="title-dot"
                animate={{
                  scale: i === titleIndex ? 1.8 : 1,
                  backgroundColor: i === titleIndex ? '#06b6d4' : '#334155',
                  boxShadow: i === titleIndex ? '0 0 10px rgba(6,182,212,0.5)' : 'none'
                }}
                transition={{ duration: 0.4 }}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-bio-wrapper"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.8 }}
        >
          <p className="hero-bio">
            I don't just write code — I <span className="bio-highlight">craft experiences</span> that make people feel something.
            Whether it's an ML model predicting student success or an AI pipeline verifying sports media,
            I build systems that <span className="bio-highlight">matter</span>. Every pixel, every prediction, every interaction —
            designed with intention, built with obsession.
          </p>
        </motion.div>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 2.2 }}
        >
          <SkeuoButton href="#projects" icon={Rocket}>
            See What I've Built
          </SkeuoButton>
          <SkeuoButton href="#contact" icon={Coffee} variant="secondary">
            Grab a Virtual Coffee
          </SkeuoButton>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 2.6 }}
        >
          {[
            { value: '3+', label: 'Projects Shipped', icon: Rocket },
            { value: '5+', label: 'Technologies Mastered', icon: Star },
            { value: '2', label: 'Years of Grinding', icon: Flame }
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="stat-item"
              initial={{ opacity: 0, y: 40, scale: 0.8 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 2.8 + i * 0.2, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.1, y: -10 }}
            >
              <motion.span
                className="stat-icon"
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: i * 0.7 }}
              >
                <stat.icon size={22} />
              </motion.span>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="liquid-orb"
        style={{ x: parallaxX, y: parallaxY }}
      >
        <div className="orb-core">
          <div className="orb-highlight-1" />
          <div className="orb-highlight-2" />
          <div className="orb-reflection" />
        </div>
      </motion.div>

      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="scroll-mouse">
          <motion.div
            className="scroll-wheel"
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </div>
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  )
}

// ============================================
// SKILLS SECTION — ISOMETRIC + BENTO + PHYSICS
// ============================================

const SkillsSection = () => {
  const sectionRef = useRef(null)
  const [ref, isInView] = useInView()

  // GSAP Scroll Choreography
  useScrollChoreography(sectionRef, [
    {
      selector: '.iso-wrapper',
      animation: { y: 80, opacity: 0, rotateX: 45, duration: 1, ease: 'power3.out', stagger: 0.2 },
      scrollTrigger: { start: 'top 75%', toggleActions: 'play none none reverse' }
    },
    {
      selector: '.bento-metric',
      animation: { scale: 0.8, opacity: 0, y: 50, duration: 0.8, ease: 'back.out(1.7)', stagger: 0.15 },
      scrollTrigger: { start: 'top 70%', toggleActions: 'play none none reverse' }
    }
  ])

  const categories = [
    { icon: Code2, title: 'Frontend', skills: ['React', 'Tailwind CSS', 'Vite'], color: 'cyan', level: 88 },
    { icon: Database, title: 'Backend', skills: ['Python', 'Node.js', 'PostgreSQL'], color: 'amber', level: 82 },
    { icon: Brain, title: 'AI / ML', skills: ['scikit-learn', 'Pandas', 'NumPy', 'Jupyter'], color: 'cyan', level: 78 },
    { icon: Terminal, title: 'DevOps', skills: ['Git', 'Docker'], color: 'amber', level: 72 }
  ]

  return (
    <section id="skills" className="skills-section" ref={sectionRef}>
      <div className="section-container" ref={ref}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <span className="section-tag">
            <Target size={14} />
            My Arsenal
          </span>
          <h2 className="section-title">
            <KineticText text="Skills That Pay The Bills" delay={0.2} />
          </h2>
          <p className="section-subtitle">
            Not just tools — weapons I've sharpened through late nights, broken builds, and "aha!" moments.
          </p>
        </motion.div>

        <div className="skills-iso-grid">
          {categories.map((cat, i) => (
            <IsometricCard
              key={i}
              icon={cat.icon}
              title={cat.title}
              skills={cat.skills}
              color={cat.color}
              level={cat.level}
              delay={i * 0.3}
            />
          ))}
        </div>

        <div className="skills-bento">
          <LiquidGlassCard className="bento-metric bento-large" intensity={1.3}>
            <div className="metric-inner">
              <Cpu size={40} className="metric-icon" />
              <div className="metric-text">
                <span className="metric-number">AI-First</span>
                <span className="metric-label">Every project starts with "How can AI make this 10x better?"</span>
              </div>
            </div>
          </LiquidGlassCard>

          <LiquidGlassCard className="bento-metric" intensity={0.8}>
            <div className="metric-inner">
              <Layers size={28} className="metric-icon" />
              <span className="metric-label">Full Stack Mindset</span>
            </div>
          </LiquidGlassCard>

          <LiquidGlassCard className="bento-metric" intensity={0.8}>
            <div className="metric-inner">
              <Zap size={28} className="metric-icon" />
              <span className="metric-label">Performance Obsessed</span>
            </div>
          </LiquidGlassCard>

          <LiquidGlassCard className="bento-metric" intensity={0.8}>
            <div className="metric-inner">
              <Heart size={28} className="metric-icon" />
              <span className="metric-label">Built With Love</span>
            </div>
          </LiquidGlassCard>
        </div>
      </div>
    </section>
  )
}

// ============================================
// PROJECTS SECTION — BENTO + SCROLL CHOREO
// ============================================

const ProjectsSection = () => {
  const sectionRef = useRef(null)
  const [ref, isInView] = useInView()

  useScrollChoreography(sectionRef, [
    {
      selector: '.bento-card',
      animation: { y: 100, opacity: 0, scale: 0.85, duration: 1.2, ease: 'power3.out', stagger: 0.3 },
      scrollTrigger: { start: 'top 70%', toggleActions: 'play none none reverse' }
    }
  ])

  const projects = [
    {
      title: 'SpoProof',
      description: 'AI-Powered Sports Media Verification. Built a 6-signal pipeline that verifies sports content in seconds — because fake news in sports is just as dangerous as fake news in politics.',
      tech: ['React', 'Vite', 'Node.js', 'Express', 'TypeScript', 'Supabase', 'Redis'],
      github: 'https://github.com/Angel-ai1612/gdgc-solutions.git',
      live: 'https://spoproof.vercel.app',
      icon: <Shield size={28} />,
      featured: true
    },
    {
      title: 'Election Path Assistant',
      description: 'Deterministic-first civic tech. Logic Sandwich architecture. Zero AI hallucinations — every rule verified, every fact checked. Democracy deserves better than guesswork.',
      tech: ['TypeScript', 'JavaScript', 'CSS', 'HTML'],
      github: 'https://github.com/Angel-ai1612/EPA.git',
      icon: <Globe size={28} />,
      featured: false
    },
    {
      title: 'Attendance Risk Analyzer',
      description: 'ML system that predicts at-risk students before they drop off. Because every kid deserves a chance — and data can help us find them first.',
      tech: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'Jupyter'],
      github: 'https://github.com/Angel-ai1612/attendance-risk-analyzer.git',
      icon: <Eye size={28} />,
      featured: false
    }
  ]

  return (
    <section id="projects" className="projects-section" ref={sectionRef}>
      <div className="section-container" ref={ref}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <span className="section-tag">
            <Award size={14} />
            Ship Log
          </span>
          <h2 className="section-title">
            <KineticText text="Things I've Actually Built" delay={0.2} />
          </h2>
          <p className="section-subtitle">
            Real problems. Real solutions. Real code. No tutorial projects here — just battle-tested systems.
          </p>
        </motion.div>

        <div className="bento-grid">
          {projects.map((project, i) => (
            <BentoCard
              key={i}
              project={project}
              index={i}
              featured={project.featured}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================
// EXPERIENCE — 3D TILT + PHYSICS + SCROLL
// ============================================

const ExperienceSection = () => {
  const sectionRef = useRef(null)
  const [ref, isInView] = useInView()

  useScrollChoreography(sectionRef, [
    {
      selector: '.timeline-item',
      animation: { x: -80, opacity: 0, rotateY: 30, duration: 1, ease: 'power3.out', stagger: 0.25 },
      scrollTrigger: { start: 'top 75%', toggleActions: 'play none none reverse' }
    }
  ])

  const experiences = [
    {
      org: 'Google Build with AI',
      role: 'AI Developer',
      period: '2024 — Present',
      description: 'Building with Google Developer Groups. Not just learning AI — shipping it. Every project is a chance to push boundaries and prove what\'s possible.',
      icon: <Sparkles size={24} />,
      color: 'cyan'
    },
    {
      org: 'Virtual Prompt War',
      role: 'Prompt Engineer',
      period: 'Present',
      description: 'Crafting surgical prompts that make AI do exactly what I want. It\'s chess, not checkers — and I\'m playing to win.',
      icon: <Terminal size={24} />,
      color: 'amber'
    },
    {
      org: 'Open Source',
      role: 'Contributor',
      period: 'Ongoing',
      description: 'Fixing typos, improving docs, making small contributions that add up. Open source is how we all rise together.',
      icon: <Github size={24} />,
      color: 'cyan'
    }
  ]

  return (
    <section id="experience" className="experience-section" ref={sectionRef}>
      <div className="section-container" ref={ref}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <span className="section-tag">
            <Flame size={14} />
            The Grind
          </span>
          <h2 className="section-title">
            <KineticText text="Where I've Been" delay={0.2} />
          </h2>
          <p className="section-subtitle">
            Every line of experience written in commits, challenges, and the stubborn refusal to quit.
          </p>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((exp, i) => (
            <div key={i} className="timeline-item">
              <TiltCard className={`exp-card exp-${exp.color}`} intensity={25}>
                <div className="exp-badge">
                  <motion.div
                    className="exp-icon"
                    animate={{ rotate: [0, 8, -8, 0] }}
                    transition={{ duration: 6, repeat: Infinity }}
                  >
                    {exp.icon}
                  </motion.div>
                </div>
                <div className="exp-content">
                  <span className="exp-period">{exp.period}</span>
                  <h3 className="exp-org">{exp.org}</h3>
                  <span className="exp-role">{exp.role}</span>
                  <p className="exp-desc">{exp.description}</p>
                </div>
                <div className="exp-glow" />
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================
// CONTACT — LIQUID GLASS + PHYSICS
// ============================================

const ContactSection = () => {
  const [ref, isInView] = useInView()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    await new Promise(r => setTimeout(r, 2000))
    setStatus('sent')
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setStatus('idle'), 4000)
  }

  const socials = [
    { icon: Github, href: 'https://github.com/Angel-ai1612', label: 'GitHub', color: '#06b6d4' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/mohammed-abdul-rahman-958527329/', label: 'LinkedIn', color: '#f59e0b' },
    { icon: Mail, href: 'mailto:abdulrahman161206@gmail.com', label: 'Email', color: '#06b6d4' }
  ]

  return (
    <section id="contact" className="contact-section">
      <div className="section-container" ref={ref}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <span className="section-tag">
            <Heart size={14} />
            Let's Connect
          </span>
          <h2 className="section-title">
            <KineticText text="Build Something Epic" delay={0.2} />
          </h2>
          <p className="section-subtitle">
            Got an idea that keeps you up at night? Me too. Let's turn those 3 AM thoughts into shipped products.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            <LiquidGlassCard intensity={1.3}>
              <div className="contact-card-inner">
                <h3 className="contact-heading">Say Hello 👋</h3>
                <p className="contact-text">
                  I read every message. Whether you want to collaborate, hire me,
                  or just debate React vs Vue — my inbox is open.
                </p>

                <div className="contact-email-box">
                  <Mail size={20} />
                  <a href="mailto:abdulrahman161206@gmail.com">
                    abdulrahman161206@gmail.com
                  </a>
                </div>

                <div className="social-stack">
                  {socials.map((social, i) => (
                    <motion.a
                      key={i}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-btn"
                      whileHover={{ scale: 1.05, x: 8 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.7 + i * 0.15 }}
                    >
                      <social.icon size={20} style={{ color: social.color }} />
                      <span>{social.label}</span>
                      <ArrowRight size={14} className="social-arrow" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </LiquidGlassCard>
          </motion.div>

          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.4 }}
          >
            <LiquidGlassCard intensity={1.1}>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Your Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Your Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="john@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Your Message</label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your wildest idea..."
                    rows={5}
                    required
                  />
                </div>

                <SkeuoButton
                  icon={status === 'sent' ? Star : Send}
                  variant={status === 'sent' ? 'accent' : 'primary'}
                  onClick={handleSubmit}
                >
                  {status === 'idle' && 'Send Message'}
                  {status === 'sending' && 'Sending...'}
                  {status === 'sent' && 'Message Sent!'}
                </SkeuoButton>
              </form>
            </LiquidGlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// FOOTER
// ============================================

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <motion.div
          className="footer-brand"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="logo-bracket">{'<'}</span>
          <span className="logo-text">MAR</span>
          <span className="logo-bracket">{'/>'}</span>
        </motion.div>

        <p className="footer-quote">
          "The best time to plant a tree was 20 years ago. The second best time is now."
        </p>

        <p className="footer-text">
          Crafted with React, Vite, Tailwind, Framer Motion, GSAP, React Spring, Three.js & a lot of ☕
        </p>

        <p className="footer-copy">
          © {new Date().getFullYear()} Mohammed Abdul Rahman. Built with obsession.
        </p>
      </div>
    </footer>
  )
}

// ============================================
// MAIN APP
// ============================================

function App() {
  return (
    <div className="app">
      <ScrollProgress />
      <Navigation />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

export default App
