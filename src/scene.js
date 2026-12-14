import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const purple = 0x8052f4, shell = 0xdfd7ff, navy = 0x252340, mint = 0x60f1d0, yellow = 0xffbd38
const vector = p => new T.Vector3(...p)

export function buildDesk(canvas, pointer, motion) {
  const host = canvas.parentElement
  const renderer = new T.WebGLRenderer({canvas, antialias:true, alpha:true})
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-5.94,5.94,2.75,-2.75,0.1,60)
  const sky = new T.HemisphereLight(0xfffaff, 0xbdb5f5, 1.75)
  scene.add(sky)
  function light(color, power, x,y,z) {
    const l = new T.DirectionalLight(color,power)
    l.position.set(x,y,z)
    scene.add(l)
  }
  light(0xfff2e4, 2.05,-4,7,4)
  light(0xede4ff, 1.6,3,5,-5)
  const materials = new Map()
  function material(color) {
    if (color.isMaterial) return color
    if (!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color,roughness:.47}))
    return materials.get(color)
  }
  function add(parent, obj, x=0,y=0,z=0) {
    obj.position.set(x,y,z)
    parent.add(obj)
    return obj
  }
  const group = (...args) => {
    const [parent,...position] = args
    return add(parent,new T.Group(),...position)
  }
  const mesh = (parent,g,c,...pos) => add(parent,new T.Mesh(g,material(c)),...pos)
  const block = (parent,c,x,y,z,w,h,d,r=.06) =>
    mesh(parent,new RoundedBoxGeometry(w,h,d,4,r),c,x,y,z)
  const sphere = new T.SphereGeometry(1,32,24)
  function ball(parent,c,x,y,z,w,h=w,d=w) {
    const b = mesh(parent,sphere,c,x,y,z)
    b.scale.set(w,h,d)
    return b
  }
  function cord(parent,c,r,points) {
    const curve = new T.CatmullRomCurve3(points.map(vector))
    const line = mesh(parent,new T.TubeGeometry(curve,36,r,10,false),c)
    for (const p of [points[0],points.at(-1)]) ball(parent,c,...p,r)
    return line
  }
  // Soft contact shadows stay transparent against either page theme.
  const texture = document.createElement('canvas')
  texture.width = texture.height = 128
  const ctx = texture.getContext('2d')
  const grad = ctx.createRadialGradient(64,64,0,64,64,64)
  grad.addColorStop(0,'#211344')
  grad.addColorStop(.45,'#36246788')
  grad.addColorStop(1,'#442a7200')
  ctx.fillStyle = grad
  ctx.fillRect(0,0,128,128)
  const shadowMap = new T.CanvasTexture(texture)
  function shadow(x,z,w,d,opacity,y=0,parent=scene) {
    const mat = new T.MeshBasicMaterial({map:shadowMap,opacity,transparent:true,depthWrite:false})
    mesh(parent,new T.PlaneGeometry(w,d),mat,x,y,z).rotation.x=-Math.PI/2
  }
  shadow(0,.25,11.5,5.3,.22)
  shadow(0,.1,5.5,3.8,.55)
  shadow(0,1.93,5.3,1.8,.5)

  const pc = group(scene)
  block(pc,0x9783da,0,.22,0,3.55,.42,1.73,.18)
  block(pc,shell,0,.34,0,3.54,.28,1.72,.13)
  block(pc,0x9b86ea,0,2.14,-.46,3.92,3.41,1.7,.36)
  block(pc,0xb8a5ff,0,2.14,-.08,4.04,3.55,1.63,.36)
  block(pc,shell,0,2.14,.37,4.11,3.59,1.36,.35)
  block(pc,0xa393dc,0,2.39,.96,3.61,2.56,.38,.19)
  block(pc,0x494269,0,2.395,1.04,3.52,2.47,.36,.18)
  block(pc,navy,0,2.395,1.105,3.39,2.34,.34,.17)
  const face = group(pc,0,2.4,1.29)
  const glow = new T.MeshBasicMaterial({color:0x71ffdf})
  const eyes = [-1,1].map(i=>block(face,glow,i*.6,.19,0,.205,.48,.18,.09))
  cord(face,glow,.064,[[-.29,-.21,0],[-.16,-.35,0],[0,-.39,0],[.16,-.35,0],[.29,-.21,0]])
  for (const i of [-1,1]) ball(face,0xf799c4,i*.86,-.15,0,.134,.064,.034)
  block(pc,0x9381cb,.77,.82,1.05,1.51,.16,.065)
  block(pc,navy,.77,.82,1.09,1.38,.083,.035)
  for (const [i,c] of [purple,mint,yellow].entries()) {
    ball(pc,0xb4a1ee,-1.49+i*.29,.82,1.05,.13,.13,.047)
    ball(pc,c,-1.49+i*.29,.82,1.094,.097,.097,.056)
  }
  for (let i=0;i<5;i++) block(pc,0x574591,2.025,1.33,.16-i*.137,.034,.67,.058,.015)

  // Batch the 32 keycaps into one draw call.
  const keys = group(scene,-.36,0,2.06)
  keys.rotation.y=-.10
  block(keys,0x8e76d8,0,.115,0,4.1,.215,1.05,.09)
  block(keys,shell,0,.21,0,4.06,.12,1,.06)
  const cap = new RoundedBoxGeometry(.266,.14,.239,2,.041)
  const caps = add(keys, new T.InstancedMesh(cap, material(0xffffff), 32))
  let key = 0
  for(let row=0;row<3;row++) {
    for(let i=0;i<13;i++) {
      if(row===2 && i>2 && i<10) continue
      const color = i===0 || i===12 ? purple : (i+row)%5===0 ? 0xb49cf9 : 0xf7f4ff
      caps.setMatrixAt(key, new T.Matrix4().makeTranslation((i-6)*.297,.32,(row-1)*.29))
      caps.setColorAt(key++, new T.Color(color))
    }
  }
  block(keys,0xbca6ff,0,.32,.29,2.04,.14,.24,.05)
  const mouseBase = group(scene,2.34,0,2.08)
  shadow(.03,.06,1.4,1.4,.5,0,mouseBase)
  const mouse = group(mouseBase,0,.14,0)
  mouse.rotation.y=-.35
  ball(mouse,shell,0,0,0,.39,.24,.55)
  ball(mouse,purple,0,.22,-.1,.045,.048,.12)
  cord(scene,0x9581d3,.036,[[2.3,.16,1.95],[2.65,.1,1.4],[2.44,.08,1.04],[1.6,.08,.6]])
  cord(scene,0x9d8ae4,.043,[[-1.6,.12,2],[-2.63,.09,1.4],[-2.46,.09,.83],[-1.3,.1,.5]])

  function lathe(parent,c,profile) {
    return mesh(parent,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),56),c)
  }
  const plant=group(scene,-3.6,0,.4)
  shadow(-3.6,.4,2.6,2,.5)
  lathe(plant,0xf7f3ff,[[0,0],[.48,0],[.55,.045],[.58,.12],[.715,.92],[.67,1],[.57,1],[.54,.8]])
  lathe(plant,0xbfaaff,[[.69,.77],[.75,.8],[.75,.99],[.72,1.04],[.57,1.04],[.57,.91]])
  ball(plant,0x614452,0,.955,0,.625,.09,.625)
  const leaves=[[-.92,1.77,-.12],[-.48,2.49,-.23],[.09,2.68,-.13],[.8,2.25,-.1],[.94,1.5,.2],[-.73,1.51,.4],[.25,1.99,.52]]
  leaves.forEach(([x,y,z],i)=>{
    const start=vector([0,.92,0])
    const tip=vector([x,y,z])
    const axis=tip.clone().sub(start)
    const leaf=ball(plant,[0x219c84,0x33c79c,0x38dbb4,0x16ad87,0x4de4ad][i%5],...start.lerp(tip,.5).toArray(),.23,axis.length()*.55,.135)
    leaf.quaternion.setFromUnitVectors(vector([0,1,0]),axis.normalize())
  })
  const books=group(scene,3.6,0,.18)
  shadow(3.58,.17,3.45,2.8,.55)
  for(const [i,c] of [purple,0x64dec3].entries()) {
    const book=group(books,0,.055+.36*i,0)
    book.rotation.y=i ? -.19 : .1
    for(const y of [0,.28]) block(book,c,0,y,0,2.2,.085,1.58,.045)
    block(book,0xfff5ea,0,.14,0,2.08,.22,1.51)
    block(book,c,-1.04,.14,0,.15,.35,1.58)
  }
  const mug=group(books,-.09,.74,0)
  const handle=mesh(mug,new T.TorusGeometry(.326,.093,18,48),yellow,.567,.58,0)
  handle.scale.y=1.07
  lathe(mug,yellow,[[0,0],[.42,0],[.52,.045],[.58,.15],[.59,.27],[.59,1.06],[.58,1.11],[.55,1.13],[.5,1.12],[.494,1.09],[.494,.75]])
  ball(mug,0x583127,0,1.015,0,.509,.032,.509)
  cord(mug,0xfff6ca,.039,[[-.15,.64,.58],[0,.51,.593],[.15,.64,.58]])
  shadow(3.55,.2,1.96,1.57,.47,.742)

  function tile(x,y,angle,c) {
    const tile=group(scene,x,y,-.25)
    tile.rotation.set(.015,-angle,angle)
    block(tile,c,0,0,0,1.13,1.02,.313,.154)
    return tile
  }
  const left=tile(-3.37,3.65,.18,purple)
  const right=tile(3.42,3.43,-.18,0x54eac2)
  const white=0xffffff
  for (const sign of [-1,1]) {
    for (const v of [-1,1]) {
      cord(left,white,.045,[[sign*.359,0,.17],[sign*.206,.155*v,.17]])
    }
  }
  cord(left,white,.045,[[.093,.254,.17],[-.09,-.254,.17]])
  cord(right,navy,.055,[[-.305,.175,.175],[-.1,0,.175]])
  cord(right,navy,.055,[[-.1,0,.175],[-.305,-.175,.175]])
  cord(right,navy,.055,[[.025,-.173,.175],[.292,-.173,.175]])

  function sparkle(x,y,r,c) {
    const shape=new T.Shape()
    shape.moveTo(0,r)
    for (const [a,b] of [[r,0],[0,-r],[-r,0],[0,r]]) shape.quadraticCurveTo(0,0,a,b)
    return mesh(scene,new T.ExtrudeGeometry(shape,{depth:.04,bevelThickness:.03,bevelSize:.029,bevelSegments:5}),c,x,y,0)
  }
  const star=sparkle(-4.85,2.83,.192,yellow)
  sparkle(4.64,2.75,.23,0xffbd38)
  sparkle(2.55,4.06,.11,0xaf89fa)
  ball(scene,mint,-2.53,3.04,0,.093)
  ball(scene,0xb398ed,-4.45,1.98,0,.08)
  ball(scene,purple,4.97,3.61,0,.083)
  ball(scene,0xbfa6ff,2.65,2.51,0,.12)

  const gaze = new T.Vector2()
  const turn = new T.Vector2()
  let last = 0, frame, visible = false

  function render(now = performance.now()) {
    const t = motion.matches ? 0 : now / 1000
    const dt = T.MathUtils.clamp((now - last) / 1000, 0, .1)
    last = now
    if (motion.matches) {
      gaze.set(0, 0)
      turn.set(0, 0)
    } else {
      // Separate response times let the gaze lead the heavier monitor at any frame rate.
      gaze.lerp(pointer, 1 - Math.exp(-11 * dt))
      turn.lerp(pointer, 1 - Math.exp(-5.5 * dt))
    }
    camera.position.set(-turn.x * .85, 7 + turn.y * .55, 21)
    camera.lookAt(0, 1.93, 0)
    pc.rotation.y = -.19 + turn.x * .08
    face.position.set(gaze.x * .22, 2.4 - gaze.y * .15, 1.29)
    mouseBase.position.set(2.34 + gaze.x * .14, 0, 2.08 + gaze.y * .09)
    const blink=Math.min(1,Math.abs((t+1.1)%4.8-2.4)*10)
    eyes.forEach(eye=>eye.scale.y=.11+.89*blink)
    left.position.y=3.65+Math.sin(t*1.62)*.1
    right.position.y=3.43+Math.cos(t*1.62)*.103
    left.rotation.z=.18+.055*Math.cos(t*1.4)
    right.rotation.z=-.18+.058*Math.sin(t*1.3)
    star.rotation.z=.14*Math.sin(t*2)
    renderer.render(scene,camera)
  }
  function tick(time) {
    // Let the monitor settle at full speed before reducing idle GPU work.
    const moving = turn.distanceToSquared(pointer) > .00001
    if (motion.matches || time - last >= 1000 / (moving ? 60 : 30) - 1) render(time)
    if (!motion.matches && visible) frame = requestAnimationFrame(tick)
  }
  function update() {
    cancelAnimationFrame(frame)
    if (!visible) {
      gaze.set(0, 0)
      turn.set(0, 0)
    } else if (motion.matches) {
      render()
    } else {
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }
  const observer=new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting; update() })
  const resize=new ResizeObserver(()=>{
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
    renderer.setSize(host.clientWidth,host.clientHeight,false)
    render(performance.now())
    host.classList.add('ready')
  })
  resize.observe(host)
  observer.observe(host)
  motion.addEventListener('change',update)
  return ()=>{
    motion.removeEventListener('change',update)
    resize.disconnect()
    observer.disconnect()
    cancelAnimationFrame(frame)
    caps.dispose()
    scene.traverse(obj=>{ obj.geometry?.dispose(); obj.material?.dispose() })
    shadowMap.dispose()
    renderer.dispose()
  }
}
