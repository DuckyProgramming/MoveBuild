class option{
    constructor(layer,player,x,y,type){
        this.layer=layer
        this.player=player
        this.position={x:x,y:y}
        this.type=type

        this.size=1
        this.fade=1
        this.complete=false

        this.anim={complete:0,description:0}
    }
    display(){
        this.layer.push()
        this.layer.translate(this.position.x,this.position.y)
        this.layer.scale(this.size)
        let color=mergeColor([255,125,0],[50,255,50],this.anim.complete)
        switch(this.type){
            case 0:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.line(10,-30,50,0)
                this.layer.line(10,-10,10,-30)
                this.layer.line(10,-10,-40,-10)
                this.layer.line(-40,-10,-40,10)
                this.layer.line(10,10,-40,10)
                this.layer.line(10,10,10,30)
                this.layer.line(10,30,50,0)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Skip',0,60-this.player*120)
            break
            case 1:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                plus(this.layer,10)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Heal',0,60-this.player*120)
            break
            case 2:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.rect(0,0,60,80,5)
                this.layer.line(-10,-25,10,-25)
                this.layer.line(-10,-25,-15,-22.5)
                this.layer.line(-15,-22.5,-15,-12.5)
                this.layer.line(-10,-10,-15,-12.5)
                this.layer.line(-10,-10,10,-10)
                this.layer.line(10,-10,15,-12.5)
                this.layer.line(15,-12.5,15,-22.5)
                this.layer.line(15,-22.5,10,-25)
                this.layer.rect(0,7.5,10,35)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Upgrade',0,60-this.player*120)
            break
            case 3:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.rect(0,0,80,80)
                plus(this.layer,8)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Max HP',0,60-this.player*120)
            break
            case 4:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.ellipse(0,0,56,56)
                this.layer.ellipse(0,0,84,84)
                plus(this.layer,5)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Relic',0,60-this.player*120)
            break
            case 5:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.rect(0,0,60,80,5)
                this.layer.line(-20,-20,-15,-20)
                this.layer.line(-15,-20,0,-5)
                this.layer.line(5,0,20,15)
                this.layer.line(20,15,20,20)
                this.layer.line(15,20,20,20)
                this.layer.line(-20,-15,-5,0)
                this.layer.line(0,5,15,20)
                this.layer.line(-20,-20,-20,-15)
                this.layer.line(-20,20,-15,20)
                this.layer.line(-15,20,0,5)
                this.layer.line(5,0,20,-15)
                this.layer.line(20,-15,20,-20)
                this.layer.line(15,-20,20,-20)
                this.layer.line(-20,15,-5,0)
                this.layer.line(0,-5,15,-20)
                this.layer.line(-20,20,-20,15)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Remove',0,60-this.player*120)
            break
            case 6:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.beginShape()
                for(let a=0,la=16;a<la;a++){
                    this.layer.vertex(sin(360*a/la)*(50-a%2*25),cos(360*a/la)*(50-a%2*25))
                }
                this.layer.endShape(CLOSE)
                this.layer.triangle(0,-21,-12,15,12,15)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Strength',0,60-this.player*120)
            break
            case 7:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.rect(0,0,60,80,5)
                plus(this.layer,5)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Card',0,60-this.player*120)
            break
            case 8:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.rect(-5,-5,60,80,5)
                this.layer.rect(5,5,60,80,5)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Duplicate',0,60-this.player*120)
            break
            case 9:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.rect(0,0,60,80,5)
                this.layer.strokeWeight(2)
                regStar(this.layer,0,0,12,8,8,20,20,0)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Spectral',0,60-this.player*120)
            break
            case 10:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.rect(0,0,60,80,5)
                this.layer.line(-6,-25,6,-25)
                this.layer.line(-6,-25,-6,5)
                this.layer.line(6,-25,6,5)
                this.layer.line(-6,5,-15,5)
                this.layer.line(6,5,15,5)
                this.layer.line(0,25,-15,5)
                this.layer.line(0,25,15,5)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Cost Down',0,60-this.player*120)
            break
            case 11:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.line(-30,-15,-30,35)
                this.layer.line(-10,-40,-10,40)
                this.layer.line(10,-40,10,40)
                this.layer.line(30,-25,30,35)
                this.layer.arc(0,-40,20,10,-180,0)
                this.layer.arc(-20,-15,20,10,-180,0)
                this.layer.arc(20,-25,20,10,-180,0)
                for(let a=0,la=17;a<la;a++){
                    this.layer.arc(0,-40+a*5,20,10,0,180)
                }
                for(let a=0,la=11;a<la;a++){
                    this.layer.arc(-20,-15+a*5,20,10,0,180)
                }
                for(let a=0,la=13;a<la;a++){
                    this.layer.arc(20,-25+a*5,20,10,0,180)
                }
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('300 Currency',0,60-this.player*120)
            break
            case 12:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.rect(0,0,60,80,5)
                this.layer.line(-10,-25,10,-25)
                this.layer.line(-10,-25,-15,-22.5)
                this.layer.line(-15,-22.5,-15,-12.5)
                this.layer.line(-10,-10,-15,-12.5)
                this.layer.line(-10,-10,10,-10)
                this.layer.line(10,-10,15,-12.5)
                this.layer.line(15,-12.5,15,-22.5)
                this.layer.line(15,-22.5,10,-25)
                this.layer.rect(0,7.5,10,35)
                this.layer.strokeWeight(1.5)
                this.layer.line(0,-22.5,0,-12.5)
                this.layer.line(-5,-17.5,5,-17.5) 
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Deluxe Upgrade',0,60-this.player*120)
            break
            case 13:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.rect(0,0,60,80,5)
                regTriangle(this.layer,-15,0,10,10,0)
                regTriangle(this.layer,0,-15,10,10,30)
                regTriangle(this.layer,15,0,10,10,60)
                regTriangle(this.layer,0,15,10,10,90)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Transform',0,60-this.player*120)
            break
            case 14:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.quad(-40,0,0,-50,40,0,0,50)
                this.layer.quad(-32,0,0,-40,32,0,0,40)
                this.layer.rect(0,0,24,32,5)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Charge',0,60-this.player*120)
            break
            case 15:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.ellipse(0,0,72,72)
                this.layer.ellipse(0,0,84,84)
                this.layer.strokeJoin(ROUND)
                this.layer.rect(-6,6,28)
                this.layer.quad(-20,-8,-8,-20,20,-20,8,-8)
                this.layer.quad(8,20,20,8,20,-20,8,-8)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Charge',0,60-this.player*120)
            break
            case 16:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.rect(0,0,50,40)
                this.layer.arc(-25,0,45,40,90,270)
                this.layer.arc(25,0,45,40,-90,90)
                this.layer.strokeWeight(5)
                this.layer.point(0,0)
                this.layer.point(-10,-10)
                this.layer.point(10,-10)
                this.layer.point(-10,10)
                this.layer.point(10,10)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Heal Ally',0,60-this.player*120)
            break
            case 17:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.rect(-15,0,60,30)
                this.layer.line(-45,8,15,8)
                this.layer.rect(30,-9,30,12)
                this.layer.strokeWeight(5)
                this.layer.point(-36,-6)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Cook',0,60-this.player*120)
            break
            case 18:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.rect(-5,-5,50,70,5)
                this.layer.rect(5,5,50,70,5)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Duplicate',0,60-this.player*120)
            break
            case 19:
                this.layer.stroke(...color,this.fade)
                this.layer.strokeWeight(3)
                this.layer.noFill()
                this.layer.line(-10,-35,-12,-40)
                this.layer.line(-10,-35,-10,-5)
                this.layer.line(-10,-5,-30,35)
                this.layer.line(10,-35,12,-40)
                this.layer.line(10,-35,10,-5)
                this.layer.line(10,-5,30,35)
                this.layer.ellipse(0,-40,24,8)
                this.layer.arc(0,35,60,20,0,180)
                this.layer.line(0,-15,10,-15)
                this.layer.line(2.5,0,12.5,0)
                this.layer.line(10,15,20,15)
                this.layer.noStroke()
                this.layer.fill(...color,this.fade*max(this.anim.complete,this.anim.description))
                this.layer.textSize(24)
                this.layer.text('Chemistry',0,60-this.player*120)
            break
            //mark p
        }
        this.layer.pop()
    }
    update(){
        //this.size=smoothAnim(this.size,dist(inputs.rel.x,inputs.rel.y,this.position.x,this.position.y)<50,1,1.5,5)
        //this.anim.description=smoothAnim(this.anim.description,dist(inputs.rel.x,inputs.rel.y,this.position.x,this.position.y)<50,0,1,5)
        let inside=dist(inputs.rel.x,inputs.rel.y,this.position.x,this.position.y)<50*this.size
        this.size=smoothAnim(this.size,inside,1,1.5,5)
        this.anim.description=smoothAnim(this.anim.description,inside,0,1,5)
        this.anim.complete=smoothAnim(this.anim.complete,this.complete,0,1,5)
    }
}