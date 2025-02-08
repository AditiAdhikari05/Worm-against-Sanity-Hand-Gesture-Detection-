

class girl{
  
  constructor(image_girl, image_girl_f){
    // Arrays of x-coordinates used for sprite sheet animation frames
    this.array_x1= [0,256,480, 690, 1460]
    this.array_x2=[0,200,370, 690, 1460 ] // alternate frame positions
    
    this.gwidth=150  // width to draw girl
    this.gheight=200 // height to draw girl
    
    // Store both normal and flipped character images
    this.image_girl=image_girl
    this.image_girl_f=image_girl_f
    
    // Starting position
    this.x=3
    this.y=height-230
    
    this.right=true       // true = facing right, false = facing left
    this.keypressed=0     // counter for key-based animation
    this.keypressed_1=0   // counter for ML-based animation
    
    // Initial frame positions for drawing
    this.x1=this.array_x1[0]
    this.x2=this.array_x1[1]
    this.x3=this.array_x2[0]
    this.x4=this.array_x2[1]
    
    // Movement speed and jump values
    this.speed_x=20
    this.speed_y=0
    this.jumping=false    // flag to check if girl is in air
  }
 
  
  drawGirl(){
    // Draw girl facing right
    if(this.right){
      image(this.image_girl,this.x,this.y+this.speed_y, 
            this.gwidth, this.gheight, this.x1, 0, this.x2, this.image_girl.height)
    }
    // Draw girl facing left (flipped version)
    else if(this.right==false){
      image(this.image_girl_f,this.x,this.y+this.speed_y, 
            this.gwidth, this.gheight, this.x3, 0, this.x4, this.image_girl.height)
    }
    
    // Handle jump falling animation (gravity effect)
    if(this.speed_y<0){
      this.speed_y=this.speed_y+4   // fall back down
    }
    else{
      this.jumping=false            // once landed, not jumping
    }
  }
  
  update_x1_x2(key){
    // Update facing direction based on key
    if(key=='ArrowRight'){
      this.right=true
    }
    else if(key === 'ArrowLeft'){
      this.right=false
    }
    
    // Change animation frame for walking
    this.x1=this.array_x1[this.keypressed%4]
    this.x3=this.array_x1[this.keypressed%4]
    
    // Move girl’s position on screen
    this.move()
  
    // Increase frame counter
    this.keypressed++
  }
  
  move(){
    // Move right or left depending on facing direction
    if(this.right && this.right && (this.x+this.speed_x+this.gwidth)<=width){
      this.x=this.x+this.speed_x
    }
    else if( !this.right && this.x-this.speed_x>0){
      this.x=this.x-this.speed_x
    }
    // y stays constant (no vertical walking movement)

  }
  
  jump(){
    // Allow jump only if not already jumping
    if(!this.jumping){
      this.speed_y=-40   // set upward force
      this.jumping=true  // mark as mid-air
    }
  }
  
  update_Ml(){
    // For movement triggered by ML (hand detection)
   
    
    // Change animation frame every 10 counts
    if(this.keypressed_1%10==0){
      this.x1=this.array_x1[this.keypressed_1%4]
      this.x3=this.array_x1[this.keypressed_1%4]
    }
   
    // Move very slowly compared to key-based movement
    if(this.right && (this.x+this.speed_x+this.gwidth)<=width){ //doesn't go out of the screen
      this.x=this.x+this.speed_x*0.005
    }
    else if( !this.right && this.x-this.speed_x>0){ //doesn't go out of the screen
      this.x=this.x-this.speed_x*0.005
    }
  
    // Increase ML counter
    this.keypressed_1++
  }
}
