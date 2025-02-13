class life{
  
  constructor(life3){
    this.life_img=life3
    this.life=3
    
  }
  
  drawLife(){
    if(this.life==3){
      image(this.life_img, 600,20, 150,50)
    }
    
    else if(this.life==2){
      image(this.life_img, 500,20,100,50,0,0,400,0)
    }
    
    else if(this.life==1){
      image(this.life_img, 500,20,50,50,0,0,190,0)
    }
    
    
  }
  
  resetLife(){
    this.life=3
  }
  
  decreaseLife(){
    this.life--
  }
}