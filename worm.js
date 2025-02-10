class worm{
  
  constructor(worm_i, x, s=10){
    // Worm sprite image
    this.worm_image=worm_i
    
    // Worm position
    this.x=x
    this.y=330   // fixed vertical position
    
    // Worm size on canvas
    this.w=100
    this.h=60
    
    // Array of x-coordinates for sprite animation frames
    this.array1=[0,479.6, 959.2,1438.8, 1918.4]
    
    // Initial frame values
    this.x1=this.array1[0]
    this.x2=this.array1[1]
    
    // Counter to loop through frames
    this.counter=0
    
    // Movement speed (and also controls animation speed)
    this.speed=s
    
    // Timer for animation updates
    this.time=0
    
    this.d=true           // flag: true = draw worm, false = hidden/removed
    this.off_screen=false // true when worm is permanently removed
  }
  
  drawWorm(){
    // Draw worm only if active
    if(this.d==true){
      image(this.worm_image, this.x,this.y,this.w,this.h, 
            this.x1,0,this.x2,this.worm_image.height )
      
      // Increase time counter each frame
      this.time++
      
      // Every few frames (based on speed), update sprite animation
      if(this.time%this.speed==0){
        this.update_x1_x2()
      }
    }
  }
  
  update_x1_x2(){
    // Update animation frame if worm is active
    if(this.d==true){
      this.x1=this.array1[this.counter%5] // pick next frame
      this.counter++                       // move to next frame index
      this.move()                          // update worm position
    }
  }
  
  move(){
    // Move worm left across the screen as long as active
    if(this.x>=-30 || this.d==true){
       this.x=this.x-this.speed
    }
  }
  
  removeWorm(){
    // Hide worm (when killed or off screen)
    this.d=false
    this.x=10000       // move far away so not drawn
    this.off_screen=true
  }
}
