import { useEffect, useRef } from "react"

export function Field({light}: {light:boolean}) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext("2d")!
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const sin = Math.sin, cos = Math.cos
    let frame = 0, time = -100, pointer = 0, tilt = 0
    const palette = Array.from({length: 99}, (_, index) =>
      Array.from({length: 16}, (_, brightness) =>
        `hsla(${178+index},95%,${light?46:69}%,${brightness/20})`))
    function draw(now:number) {
      frame = requestAnimationFrame(draw)
      if (document.hidden || canvas.getBoundingClientRect().bottom < 0 || now-time < 32) return
      time = now
      if (reduced.matches) cancelAnimationFrame(frame)
      const phase = reduced.matches ? 0 : now/3800
      tilt += (pointer-tilt)*.06
      ctx.clearRect(0,0,640,580)
      ctx.save()
      ctx.translate(320,290)
      ctx.rotate(-.44 + tilt*.12)
      ctx.globalCompositeOperation = light ? "source-over" : "lighter"
      // Sweep a rotating cross-section along a three-dimensional figure eight.
      for(let strand=0; strand<100; strand++) {
        const angle = strand*2.39996 + phase
        const radius = 78+22*sin(strand*7.1)
        for(let i=0;i<320;i++){
          const t = i*Math.PI/160
          const a = angle+2*t+.55*sin(3*t+phase)
          const depth = cos(t)
          const r = radius*(1+.22*cos(3*t-phase))
          const x = 211*sin(t) + r*cos(a)*sin(t) + r*sin(a)*.24
          const y = 99*sin(2*t) + r*sin(a) + depth*(28+tilt*35)
          const hue = 227+34*sin(t)+15*cos(a+t)
          const brightness = Math.round(8+3*depth+2*cos(a))
          ctx.fillStyle = palette[Math.round(hue)-178][brightness]
          const size = 1.45+.45*depth+.35*sin(i*21+strand)
          ctx.fillRect(x,y,size,size)
        }
      }
      ctx.restore()
    }
    function move(event:PointerEvent) {
      pointer = event.clientX/window.innerWidth-.5
    }
    function start(){
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }
    ctx.scale(2,2)
    start()
    window.addEventListener("pointermove",move)
    reduced.addEventListener("change",start)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove",move)
      reduced.removeEventListener("change",start)
      ctx.resetTransform()
    }
  },[light])
  return <canvas ref={ref} width={1280} height={1160} aria-hidden="true"/>
}
