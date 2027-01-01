function displayStatusSymbol(layer,x,y,type,direction,size,fade){
    layer.push()
    layer.translate(x,y)
    layer.rotate(direction)
    layer.scale(size)
    layer.noFill()
    layer.noStroke()
    switch(type){
        case 0:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
        break
        case 1:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 2:
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,-4,-1,4)
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.noFill()
            layer.line(-5/constants.sqrt2,-5/constants.sqrt2,5/constants.sqrt2,5/constants.sqrt2)
            layer.ellipse(0,0,10)
        break
        case 3:
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,10,10,-165,-105)
            layer.arc(0,0,10,10,-75,-15)
            layer.arc(0,0,10,10,15,75)
            layer.arc(0,0,10,10,105,165)
        break
        case 4:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
        break
        case 5:
            layer.fill(200,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
        break
        case 6:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 7:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 8:
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
        break
        case 9:
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
        break
        case 10:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
        break
        case 11:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(225,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 12:
            /*layer.fill(255,50,50,fade)
            layer.triangle(-2,-6,-4,3,0,3)
            layer.ellipse(3,0,4,4)*/
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
        break
        case 13:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(0,150,255,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 14:
            layer.fill(150,175,200,fade)
            layer.rect(0,0,8,8)
            layer.triangle(-1,-4,1,-4,0,-7)
            layer.triangle(-4,-1,-4,1,-7,0)
            layer.triangle(-1,4,1,4,0,7)
            layer.triangle(4,-1,4,1,7,0)
        break
        case 15:
            layer.fill(200,180,120,fade)
            layer.ellipse(0,0,8)
            layer.rect(0,-4,2,4)
            layer.rect(0,4,2,4)
            layer.rect(-4,0,4,2)
            layer.rect(4,0,4,2)
        break
        case 16:
            layer.fill(150,175,200,fade)
			layer.triangle(-4,-2.4,4,-2.4,0,-4.8)
			layer.arc(0,-2.4,8,12.8,0,180)
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.75)
            layer.noFill()
            layer.ellipse(0,0,12,12)
            layer.line(-3*constants.sqrt2,3*constants.sqrt2,3*constants.sqrt2,-3*constants.sqrt2)
        break
        case 17:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 18:
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 19:
            layer.fill(150,175,200,fade)
            layer.quad(0,-3,-3,0,0,3,3,0)
            layer.ellipse(-4,-4,3,3)
            layer.ellipse(-4,4,3,3)
            layer.ellipse(4,-4,3,3)
            layer.ellipse(4,4,3,3)
        break
        case 20:
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.triangle(0,-3.5,-1,-6.5,1,-6.5)
        break
        case 21:
            layer.fill(255,125,0,fade)
            layer.rect(-1.5,-1.5,7,7)
            layer.fill(255,255,0,fade)
            layer.rect(0,0,7,7)
            layer.fill(125,255,0,fade)
            layer.rect(1.5,1.5,7,7)
        break
        case 22:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
        break
        case 23:
            layer.fill(200,fade)
            layer.rect(-3,0,4.5,6,1)
            layer.rect(3,0,4.5,6,1)
        break
        case 24:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=9;a<la;a++){
                layer.vertex(lsin(180*a/(la-1))*(5-a%2*2.5)+0.25,lcos(180*a/(la-1))*(5-a%2*2.5))
            }
            layer.endShape(CLOSE)
            layer.stroke(100,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=9;a<la;a++){
                layer.vertex(lsin(-180+180*a/(la-1))*(5-a%2*2.5)-0.25,lcos(-180+180*a/(la-1))*(5-a%2*2.5))
            }
            layer.endShape(CLOSE)
        break
        case 25:
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-2,3,2,3,0,8)
                layer.rotate(45)
            }
        break
        case 26:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
        break
        case 27:
            layer.fill(150,fade)
            layer.rect(0,0,7.5,10,2)
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
        break
        case 28:
            layer.fill(225,fade)
            layer.ellipse(0,2,5,5)
            layer.ellipse(sin(120)*2,cos(120)*2,5,5)
            layer.ellipse(-sin(120)*2,cos(120)*2,5,5)
        break
        case 29:
            layer.fill(225,fade)
            layer.ellipse(0,2,5,5)
            layer.ellipse(sin(120)*2,cos(120)*2,5,5)
            layer.ellipse(-sin(120)*2,cos(120)*2,5,5)
            layer.triangle(0,5.5,-1,7.5,1,7.5)
        break
        case 30:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-1.5,3,1.5,3)
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 31:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
        break
        case 32:
            layer.fill(100,255,100,fade)
            layer.triangle(-3,-4,3,-4,0,-6)
            layer.triangle(-3,4,3,4,0,6)
            layer.triangle(-4,-3,-4,3,-6,0)
            layer.triangle(4,-3,4,3,6,0)
        break
        case 33:
            layer.fill(150,255,150,fade)
            layer.rect(0,0,2.5,10)
            layer.rect(0,0,10,2.5)
            layer.ellipse(-3.75,-3.75,2.4,2.4)
            layer.ellipse(-3.75,3.75,2.4,2.4)
            layer.ellipse(3.75,-3.75,2.4,2.4)
            layer.ellipse(3.75,3.75,2.4,2.4)
        break
        case 34:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-1.5,3,1.5,3)
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 35:
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
        break
        case 36:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(0,6,3,3)
        break
        case 37:
            layer.fill(150,175,200,fade)
			layer.triangle(-4,-2.4,4,-2.4,0,-4.8)
			layer.arc(0,-2.4,8,12.8,0,180)
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.75)
            layer.noFill()
            layer.ellipse(0,0,12,12)
            layer.line(-3*constants.sqrt2,3*constants.sqrt2,3*constants.sqrt2,-3*constants.sqrt2)
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 38:
            layer.fill(150,0,0,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,6,-1,-6)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 39:
            layer.fill(200,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 40:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,-2,3,3)
            layer.quad(-4.5,2,-3,0.5,-1.5,2,-3,3.5)
        break
        case 41:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(75,fade)
            layer.rect(-5,0,2)
        break
        case 42:
            layer.scale(0.75)
            layer.stroke(0,fade)
            layer.strokeWeight(0.4)
            layer.fill(240,240,220,fade)
            layer.ellipse(0,0,16)
            layer.noStroke()
            layer.fill(220,220,200,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,255,100,fade)
            layer.ellipse(0,0,4)
            layer.triangle(-1,-3,1,-3,0,-7)
            layer.triangle(-1,3,1,3,0,7)
        break
        case 43:
            layer.fill(150,0,0,fade)
            layer.beginShape()
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.endShape()
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 44:
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
        break
        case 45:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
            /*layer.stroke(0,fade)
            layer.strokeWeight(0.6)
            layer.noFill()
            layer.ellipse(0,0,8)
            layer.line(-3,-1,-1,1)
            layer.line(-3,1,-1,-1)
            layer.line(3,-1,1,1)
            layer.line(3,1,1,-1)*/
        break
        case 46:
            layer.stroke(200,180,120,fade)
            layer.strokeWeight(2)
            layer.ellipse(0,0,10)
            layer.noStroke()
            layer.fill(200,180,120,fade)
            layer.rect(0,-3,2,2)
            layer.rect(0,3,2,2)
            layer.rect(-3,0,2,2)
            layer.rect(3,0,2,2)
        break
        case 47:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(0,6,3,3)
            layer.ellipse(-8,0,3,3)
        break
        case 48:
            layer.fill(240,fade)
            layer.rect(0,-4,6,2)
            layer.rect(0,4,6,2)
            layer.quad(3,-3,1.5,-3,-3,3,-1.5,3)
        break
        case 49:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
        break
        case 50:
            layer.fill(150,175,200,fade)
            layer.triangle(-5,0,5,0,0,-5)
            layer.quad(5,1,-5,1,-2,4,2,4)
        break
        case 51:
            layer.fill(225,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-22.5)
            for(let a=0,la=8;a<la;a++){
                layer.triangle(-1,3,1,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(22.5)
        break
        case 52:
            layer.fill(225,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.arc(0,3,6,6,-90,90)
            }
        break
        case 53:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=7;a<la;a++){
                layer.vertex(lsin(120*a/(la-1))*(5-a%2*2.5),lcos(120*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
            layer.stroke(100,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=13;a<la;a++){
                layer.vertex(lsin(-240+240*a/(la-1))*(5-a%2*2.5),lcos(-240+240*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
        break
        case 54:
            layer.fill(255,225,75,fade)
            layer.triangle(-2,4,2,4,0,-8)
        break
        case 55:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.triangle(0,3.5,-1,6.5,1,6.5)
        break
        case 56:
            layer.fill(150,0,0,fade)
            layer.beginShape()
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.endShape()
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 57:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=13;a<la;a++){
                layer.vertex(lsin(270*a/(la-1))*(5-a%2*2.5),lcos(270*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
            layer.stroke(100,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=5;a<la;a++){
                layer.vertex(lsin(-90+90*a/(la-1))*(5-a%2*2.5),lcos(-90+90*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
        break
        case 58:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.triangle(0,3.5,-1,6.5,1,6.5)
        break
        case 59:
            layer.fill(255,225,75,fade)
            layer.triangle(-2,4,2,4,0,-8)
            layer.rect(-4,0,3,3)
        break
        case 60:
            layer.fill(255,50,50,fade)
            layer.triangle(6,0,-4.5,-3,-4.5,3)
            layer.fill(40,fade)
            layer.rect(6,0,2,8)
        break
        case 61:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(200,0,0,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(-3.5,-3.5,3.5,3.5)
            layer.stroke(255,255,100)
            layer.line(5,-5,-5,5)
        break
        case 62:
            layer.fill(150,0,0,fade)
            layer.beginShape()
            for(let a=0,la=9;a<la;a++){
                layer.vertex(sin(a/(la-1)*180)*(5-a%2*3)+2.25,cos(a/(la-1)*180)*(5-a%2*3))
            }
            layer.endShape()
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(-1,0,6,8,1)
        break
        case 63:
            layer.fill(0,150,255,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.quad(-4.5,0,-3,-1.5,-1.5,0,-3,1.5)
        break
        case 64:
            layer.fill(150,0,0,fade)
            layer.beginShape()
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.endShape()
            layer.fill(200,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(225,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
        break
        case 65:
            layer.fill(150,175,200,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            /*layer.rect(0,0,3,9)
            layer.rect(-3,0,2,6)
            layer.rect(3,0,2,6)
            layer.triangle(-1,-5,1,-5,0,-6)
            layer.triangle(-1,5,1,5,0,6)*/
        break
        case 66:
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 67:
            layer.stroke(240,240,40,fade)
            layer.strokeWeight(1.5)
            layer.strokeCap(SQUARE)
            layer.arc(0.25,-0.25,7.5,7.5,-135,45)
            layer.arc(-0.25,0.25,7.5,7.5,45,225)
            layer.strokeCap(ROUND)
            layer.stroke(120,60,0,fade)
            layer.strokeWeight(1)
            layer.line(5,-5,-5,5)
        break
        case 68:
            layer.stroke(240,240,240,fade)
            layer.strokeWeight(3)
            layer.strokeCap(SQUARE)
            layer.arc(0.25,-0.25,7.5,7.5,-135,45)
            layer.arc(-0.25,0.25,7.5,7.5,45,225)
            layer.stroke(240,240,40,fade)
            layer.strokeWeight(1.5)
            layer.arc(0.25,-0.25,7.5,7.5,-135,45)
            layer.arc(-0.25,0.25,7.5,7.5,45,225)
            layer.strokeCap(ROUND)
        break
        case 69:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,8,5,5,2.5,2.5,0)
            layer.endShape()
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 70:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.noFill()
            layer.stroke(240,240,40,fade)
            layer.strokeWeight(1.5)
            layer.strokeCap(SQUARE)
            layer.arc(0.25,-0.25,7.5,7.5,-135,45)
            layer.arc(-0.25,0.25,7.5,7.5,45,225)
            layer.strokeCap(ROUND)
        break
        case 71:
            layer.stroke(240,240,40,fade)
            layer.strokeWeight(1.5)
            layer.strokeCap(SQUARE)
            layer.arc(0.25,-0.25,7.5,7.5,-135,45)
            layer.arc(-0.25,0.25,7.5,7.5,45,225)
            layer.strokeCap(ROUND)
            layer.noStroke()
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 72:
            layer.stroke(240,240,40,fade)
            layer.strokeWeight(1.5)
            layer.strokeCap(SQUARE)
            layer.arc(0.25,-0.25,7.5,7.5,-135,45)
            layer.arc(-0.25,0.25,7.5,7.5,45,225)
            layer.strokeCap(ROUND)
            layer.noStroke()
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
            layer.fill(240,240,40,fade)
            layer.noStroke()
            layer.triangle(0,5,-1,8,1,8)
        break
        case 73:
            layer.fill(255,50,50,fade)
            layer.rect(-6,-2.25,1,3.5)
            layer.rect(6,2.25,1,3.5)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 74:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 75:
            layer.fill(255,50,50,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.rect(-3,2,3,3)
            layer.quad(-4.5,-2,-3,-0.5,-1.5,-2,-3,-3.5)
        break
        case 76:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 77:
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,3,3,0,0)
            layer.line(-3/2,-3/2,3/2,3/2)
            layer.line(-3/2,3/2,3/2,-3/2)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,-0.5,4.5,6,1)
        break
        case 78:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.triangle(6.5,-1.5,6.5,1.5,8.5,0)
        break
        case 79:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,-0.5,4.5,6,1)
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,8)
            layer.line(-2*constants.sqrt2,2*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
        break
        case 80:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            /*layer.stroke(0,fade)
            layer.strokeWeight(0.6)
            layer.noFill()
            layer.ellipse(0,0,8)
            layer.line(-3,-1,-1,1)
            layer.line(-3,1,-1,-1)
            layer.line(3,-1,1,1)
            layer.line(3,1,1,-1)*/
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
        break
        case 81:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.triangle(0,-7,-1,-9,1,-9)
        break
        case 82:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.rect(0,4,10,1)
        break
        case 83:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.rect(0,4,10,1)
            layer.triangle(0,5,1,7,-1,7)
        break
        case 84:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 85:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.triangle(-2,4,2,4,0,7)
        break
        case 86:
            for(let a=0,la=4;a<la;a++){
                layer.fill(a*50,0,a*50,fade)
                regStar(layer,0,0,8,7.5-a*1.25,7.5-a*1.25,4.5-a*0.75,4.5-a*0.75,0)
            }
            layer.fill(220,fade)
            layer.ellipse(0,0,6)
            layer.fill(0,fade)
            layer.ellipse(-1.5,-0.5,1.5)
            layer.ellipse(1.5,-0.5,1.5)
        break
        case 87:
            layer.fill(200,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 88:
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-2,3,2,3,0,8)
                layer.rotate(45)
            }
            layer.triangle(0,-4.5,-1,-7.5,1,-7.5)
        break
        case 89:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(0,150,255,fade)
            layer.rect(-7,0,1,3)
            layer.rect(-2.25,0,7.5,3)
            layer.triangle(1.5,-4.5,1.5,4.5,7.5,0)
        break
        case 90:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(-3.5,0,4.5,6,1)
            layer.rect(3.5,0,4.5,6,1)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(-3.5,0,8)
            layer.line(-3.5-2*constants.sqrt2,2*constants.sqrt2,-3.5+2*constants.sqrt2,-2*constants.sqrt2)
        break
        case 91:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 92:
            layer.fill(150,0,0,fade)
            layer.quad(-1,-1.5,-1,1.5,-5,4.5,-5,1.5)
            layer.triangle(6,0,-1,6,-1,-6)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 93:
            layer.fill(150,0,0,fade)
            layer.quad(-1,-1.5,-1,1.5,-5,4.5,-5,1.5)
            layer.triangle(6,0,-1,6,-1,-6)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 94:
            layer.fill(255,225,75,fade)
            layer.triangle(-2,-4,2,-4,0,8)
            layer.rect(-4,0,3,3)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 95:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
        break
        case 96:
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,3,3,0,0)
            layer.line(-3/2,-3/2,3/2,3/2)
            layer.line(-3/2,3/2,3/2,-3/2)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,-0.5,4.5,6,1)
            layer.noStroke()
            layer.fill(0,150,255,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 97:
            /*layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=10;a<la;a++){
                layer.vertex(lsin(180*a/(la-1))*(5-a%2*2.5),lcos(180*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
            layer.stroke(100,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=7;a<la;a++){
                layer.vertex(lsin(-216+180*a/(la-1))*(5-a%2*2.5),lcos(-216+180*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)*/
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=13;a<la;a++){
                layer.vertex(lsin(216*a/(la-1))*(5-a%2*2.5),lcos(216*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
            layer.stroke(100,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=9;a<la;a++){
                layer.vertex(lsin(-144+144*a/(la-1))*(5-a%2*2.5),lcos(-144+144*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
        break
        case 98:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(200,0,0,fade)
            layer.arc(0,0,6,6,-45,225)
            layer.quad(0,0,constants.sqrt2*1.5,-constants.sqrt2*1.5,0,-constants.sqrt2*3,-constants.sqrt2*1.5,-constants.sqrt2*1.5)
            layer.rect(0,8,3,3)
        break
        case 99:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(200,0,0,fade)
            layer.arc(0,0,6,6,-45,225)
            layer.quad(0,0,constants.sqrt2*1.5,-constants.sqrt2*1.5,0,-constants.sqrt2*3,-constants.sqrt2*1.5,-constants.sqrt2*1.5)
            layer.ellipse(0,8.5,4,4)
        break
        case 100:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(200,0,0,fade)
            layer.arc(0,0,6,6,-45,225)
            layer.quad(0,0,constants.sqrt2*1.5,-constants.sqrt2*1.5,0,-constants.sqrt2*3,-constants.sqrt2*1.5,-constants.sqrt2*1.5)
        break
        case 101:
            layer.fill(255,175,255,fade)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-3.5,3,6)
                layer.rotate(72)
            }
        break
        case 102:
            layer.fill(255,175,255,fade)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-3.5,3,6)
                layer.rotate(72)
            }
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 103:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
            /*layer.stroke(0,fade)
            layer.strokeWeight(0.6)
            layer.noFill()
            layer.ellipse(0,0,8)
            layer.line(-3,-1,-1,1)
            layer.line(-3,1,-1,-1)
            layer.line(3,-1,1,1)
            layer.line(3,1,1,-1)*/
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
        break
        case 104:
            for(let a=0,la=10;a<la;a++){
                layer.fill(255,200*a/la,200*a/la,fade)
                layer.arc(0,0,10,10,a*36,a*36+36)
            }
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,12,12)
            layer.line(-3*constants.sqrt2,3*constants.sqrt2,3*constants.sqrt2,-3*constants.sqrt2)
        break
        case 105:
            for(let a=0,la=10;a<la;a++){
                layer.fill(255,200*a/la,200*a/la,fade)
                layer.arc(0,0,10,10,a*36,a*36+36)
            }
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
        break
        case 106:
            layer.fill(150,0,0,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 107:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(138,141,207,fade)
            layer.rect(-2,0,2,12)
            layer.triangle(-1,-6,-1,-3,8,-4.5)
        break
        case 108:
            layer.fill(150,175,200,fade)
            layer.triangle(-5,-1,5,-1,0,-5)
            layer.quad(5,0,-5,0,-2,2,2,2)
            layer.rect(0,4,3,3)
        break
        case 109:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,2.5,10)
            layer.rect(0,0,10,2.5)
            layer.stroke(255,100,100,fade)
            layer.noFill()
            layer.strokeWeight(0.5)
            layer.rect(0,0,12.5,12.5)
        break
        case 110:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.fill(100,fade)
            layer.triangle(4.5,0,-2.25,-1.5,-2.25,1.5)
        break
        case 111:
            layer.fill(0,150,255,fade)
            layer.ellipse(0,0,8)
            for(let a=0,la=4;a<la;a++){
                layer.rotate(90)
                layer.triangle(0,-2,-2,0,-6,-6)
            }
            layer.fill(50,255,255,fade)
            layer.ellipse(0,0,4,4)
            for(let a=0,la=4;a<la;a++){
                layer.rotate(90)
                layer.triangle(0,-1,-1,0,-4,-4)
            }
        break
        case 112:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,2,2,0)
        break
        case 113:
            layer.fill(255,255,200,fade)
            layer.triangle(-1.5,6.5,1.5,6.5,0,8)
            layer.noFill()
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,2,2,0)
        break
        case 114:
            layer.stroke(100,255,100,fade)
            layer.strokeWeight(2)
            layer.line(-4,0,4,0)
            layer.line(-2,-2*constants.sqrt3,2,2*constants.sqrt3)
            layer.line(-3,2*constants.sqrt3,2,-2*constants.sqrt3)
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,2,2,0)
        break
        case 115:
            layer.stroke(100,255,255,fade)
            layer.strokeWeight(2)
            layer.line(-4,0,4,0)
            layer.line(-2,-2*constants.sqrt3,2,2*constants.sqrt3)
            layer.line(-3,2*constants.sqrt3,2,-2*constants.sqrt3)
            layer.noStroke()
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
        break
        case 116:
            layer.fill(80,fade)
            layer.rect(-2.5,0,1,8)
            layer.rect(-1,0,1,8)
            layer.rect(0,-3.5,5.5,1)
            layer.rect(0,3.5,5.5,1)
            layer.triangle(3,-1,3,1,4.5,0)
        break
        case 117:
            layer.stroke(150,225,50,fade)
            layer.strokeWeight(1)
            regPoly(layer,0,0,6,5,5,30)
            layer.line(-2.5,-constants.sqrt3*2.5,-2.5,constants.sqrt3*2.5)
            layer.line(2.5,-constants.sqrt3*2.5,2.5,constants.sqrt3*2.5)
        break
        case 118:
            layer.fill(0,150,255,fade)
            layer.ellipse(0,0,8)
            layer.triangle(-1.5,5,1.5,5,0,7)
            for(let a=0,la=4;a<la;a++){
                layer.rotate(90)
                layer.triangle(0,-2,-2,0,-6,-6)
            }
            layer.fill(50,255,255,fade)
            layer.ellipse(0,0,4,4)
            for(let a=0,la=4;a<la;a++){
                layer.rotate(90)
                layer.triangle(0,-1,-1,0,-4,-4)
            }
        break
        case 119:
            layer.fill(125,255,255,fade)
            layer.rect(0,0,9,9)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,6,6)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,3,3)
        break
        case 120:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.stroke(75,150,75,fade)
            layer.line(-5,-1,1,-1)
            layer.line(-5,1,1,1)
            layer.line(-5,-1,-5,1)
            layer.line(1,-4,6,0)
            layer.line(1,4,6,0)
            layer.line(1,-4,1,-1)
            layer.line(1,4,1,1)
        break
        case 121:
            layer.fill(175,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
            layer.triangle(-3,2,-2,3,-5,5)
            layer.triangle(3,2,2,3,5,5)
        break
        case 122:
            layer.fill(200,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.triangle(6.5,-1.5,6.5,1.5,8.5,0)
        break
        case 123:
            layer.fill(0,150,255,fade)
            layer.triangle(-3,6,-5,-3,-1,-3)
            layer.triangle(3,6,5,-3,1,-3)
        break
        case 124:
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,10,10,-165,-105)
            layer.arc(0,0,10,10,-75,-15)
            layer.arc(0,0,10,10,15,75)
            layer.arc(0,0,10,10,105,165)
            layer.noStroke()
            layer.fill(255,fade)
            layer.triangle(0,6,-1,8,1,8)
        break
        case 125:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,2,2,0)
        break
        case 126:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
        break
        case 127:
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 128:
            layer.fill(150,0,0,fade)
            layer.beginShape()
            for(let a=0,la=16;a<la;a++){
                layer.vertex(sin(a/la*360)*(6-a%2*3.6),cos(a/la*360)*(6-a%2*3.6))
            }
            layer.endShape()
            layer.triangle(0,6.5,-1,9.5,1,9.5)
        break
        case 129:
            layer.fill(255,200,255,fade)
            layer.beginShape()
            for(let a=0,la=8;a<la;a++){
                layer.vertex(sin(a/la*360)*(4-a%2*3),cos(a/la*360)*(4-a%2*3))
            }
            layer.endShape()
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 130:
            layer.stroke(255,100,200,fade)
            layer.strokeWeight(1)
            for(let a=0,la=12;a<la;a++){
                layer.line(lsin(a*30)*3,lcos(a*30)*3,lsin(a*30)*6,lcos(a*30)*6)
            }
            layer.fill(255,100,200,fade)
            layer.noStroke()
            layer.triangle(0,7,-1,10,1,10)
        break
        case 131:
            layer.stroke(255,100,200,fade)
            layer.strokeWeight(1)
            for(let a=0,la=12;a<la;a++){
                layer.line(lsin(a*30)*3,lcos(a*30)*3,lsin(a*30)*6,lcos(a*30)*6)
            }
            layer.fill(255,100,200,fade)
            layer.noStroke()
            layer.triangle(0,7,-1,10,1,10)
            layer.triangle(0,-10,-1,-7,1,-7)
        break
        case 132:
            layer.stroke(255,75,75,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.fill(255,75,75,fade)
            layer.noStroke()
            layer.triangle(0,6.5,-1,9.5,1,9.5)
        break
        case 133:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(-2,0,4.5,6,1)
            layer.rect(3,0,3,4,1)
        break
        case 134:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(-8,-2,-8,2,-5,0)
            layer.fill(150,175,200,fade)
            layer.triangle(6,-2,6,2,9,0)
        break
        case 135:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.triangle(0,6.5,-1,9.5,1,9.5)
        break
        case 136:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(200,100,200,fade)
            layer.rect(-3,0,6,4)
            layer.triangle(0,-6,0,6,8,0)
        break
        case 137:
            /*layer.stroke(0,fade)
            layer.strokeWeight(0.6)
            layer.noFill()
            layer.ellipse(0,0,8)
            layer.line(-3,-1,-1,1)
            layer.line(-3,1,-1,-1)
            layer.line(3,-1,1,1)
            layer.line(3,1,1,-1)*/
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,12,12)
            layer.line(-3*constants.sqrt2,3*constants.sqrt2,3*constants.sqrt2,-3*constants.sqrt2)
        break
        case 138:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.rect(-6.5,0,2,2)
            layer.rect(-6.5,-3,2,2)
            layer.rect(-6.5,3,2,2)
        break
        case 139:
            layer.fill(150,0,0,fade)
            regStar(layer,0,8,7.7,7.7,4.5,4.5,0)
            layer.fill(150,175,200,fade)
			layer.triangle(-4,-2.4,4,-2.4,0,-4.8)
			layer.arc(0,-2.4,8,12.8,0,180)
            layer.ellipse(0,6.5,4,4)
        break
        case 140:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,200,255,fade)
            layer.beginShape()
            for(let a=0,la=16;a<la;a++){
                layer.vertex(sin(a/la*360)*(6-a%2*4+(a%4==0?1:0)*5),cos(a/la*360)*(6-a%2*4+(a%4==0?1:0)*5))
            }
            layer.endShape()
        break
        case 141:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,200,255,fade)
            layer.beginShape()
            for(let a=0,la=16;a<la;a++){
                layer.vertex(sin(a/la*360)*(6-a%2*4+(a%4==0?1:0)*5),cos(a/la*360)*(6-a%2*4+(a%4==0?1:0)*5))
            }
            layer.endShape()
            layer.triangle(0,-10.5,-1,-7.5,1,-7.5)
        break
        case 142:
            layer.stroke(255,255,150,fade)
            layer.strokeWeight(1)
            for(let a=0,la=5;a<la;a++){
                layer.rotate(72)
                layer.line(0,0,0,5)
                layer.line(0,5,-2,4)
            }
            layer.noStroke()
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 143:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,4,4)
            layer.rotate(-36)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-1.2,-1.2,1.2,-1.2,0,-4)
                layer.rotate(36)
            }
        break
        case 144:
            layer.fill(0,fade)
            layer.ellipse(0,0,9,9)
            for(let a=0,la=10;a<la;a++){
                layer.rotate(36)
                layer.triangle(-0.5,-4,0.5,-4,0,-6)
            }
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(255,150,255,fade)
            layer.triangle(-2,1.5,2,1.5,0,-2.5)
        break
        case 145:
            layer.fill(40,fade)
            layer.ellipse(0,0,9,9)
            for(let a=0,la=10;a<la;a++){
                layer.rotate(36)
                layer.triangle(-0.5,-4,0.5,-4,0,-6)
            }
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.4,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-5,0,0,-6.25,5,0,0,6.25)
                layer.fill(225,255,255,fade)
                layer.quad(-4,0,0,-5,4,0,0,5)
            }
        break
        case 146:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.triangle(0,3.5,-1,6.5,1,6.5)
        break
        case 147:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 148:
            layer.fill(0,fade)
            layer.ellipse(0,0,9,9)
            for(let a=0,la=10;a<la;a++){
                layer.rotate(36)
                layer.triangle(-0.5,-4,0.5,-4,0,-6)
            }
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,12,12)
            layer.line(-3*constants.sqrt2,3*constants.sqrt2,3*constants.sqrt2,-3*constants.sqrt2)
        break
        case 149:
            layer.fill(0,fade)
            layer.ellipse(0,0,9,9)
            for(let a=0,la=10;a<la;a++){
                layer.rotate(36)
                layer.triangle(-0.5,-4,0.5,-4,0,-6)
            }
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,12,12)
            layer.line(-3*constants.sqrt2,3*constants.sqrt2,3*constants.sqrt2,-3*constants.sqrt2)
            layer.noStroke()
            layer.fill(225,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 150:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.stroke(255,255,150,fade)
            layer.strokeWeight(1)
            for(let a=0,la=5;a<la;a++){
                layer.rotate(72)
                layer.line(0,0,0,5)
                layer.line(0,5,-2,4)
            }
        break
        case 151:
            layer.fill(75,fade)
            layer.triangle(-6,0,-2,0,-4,2)
            layer.triangle(6,0,2,0,4,-2)
            layer.stroke(75,fade)
            layer.noFill()
            layer.strokeWeight(2)
            layer.strokeCap(SQUARE)
            layer.arc(0,0,8,8,-180,-45)
            layer.arc(0,0,8,8,0,135)
            layer.strokeCap(ROUND)
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.4,fade,-1,[])
            }else{
                layer.noStroke()
                layer.fill(200,255,255,fade)
                layer.quad(-5,0,0,-6.25,5,0,0,6.25)
                layer.fill(225,255,255,fade)
                layer.quad(-4,0,0,-5,4,0,0,5)
            }
        break
        case 152:
            layer.fill(75,fade)
            layer.triangle(-6,0,-2,0,-4,2)
            layer.triangle(6,0,2,0,4,-2)
            layer.stroke(75,fade)
            layer.noFill()
            layer.strokeWeight(2)
            layer.strokeCap(SQUARE)
            layer.arc(0,0,8,8,-180,-45)
            layer.arc(0,0,8,8,0,135)
            layer.strokeCap(ROUND)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 153:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
        break
        case 154:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-2,3,2,3)
            layer.triangle(-5,-6,-7,3,-3,3)
            layer.triangle(5,-6,7,3,3,3)
        break
        case 155:
            layer.stroke(255,255,150,fade)
            layer.strokeWeight(1)
            for(let a=0,la=5;a<la;a++){
                layer.rotate(72)
                layer.line(0,0,0,5)
                layer.line(0,5,-2,4)
            }
            layer.noStroke()
            layer.fill(255,255,150,fade)
            layer.triangle(0,6.5,-1,9.5,1,9.5)
        break
        case 156:
            layer.fill(0,fade)
            layer.ellipse(0,0,9,9)
            for(let a=0,la=10;a<la;a++){
                layer.rotate(36)
                layer.triangle(-0.5,-4,0.5,-4,0,-6)
            }
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.4,fade,-1,[])
                layer.fill(30,fade)
                layer.ellipse(-8,0,3,3)
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-5,0,0,-6.25,5,0,0,6.25)
                layer.ellipse(-8,0,3,3)
                layer.fill(225,255,255,fade)
                layer.quad(-4,0,0,-5,4,0,0,5)
            }
        break
        case 157:
            layer.stroke(150,175,200,fade)
            layer.strokeWeight(1)
			layer.line(-5,-3,0,-6)
            layer.line(5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(150,175,200,fade)
            layer.noStroke()
            layer.triangle(0,6,-1,9,1,9)
        break
        case 158:
            layer.stroke(150,175,200,fade)
            layer.strokeWeight(1)
			layer.line(-5,-3,0,-6)
            layer.line(5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(150,175,200,fade)
            layer.noStroke()
            layer.triangle(0,6,-1,9,1,9)
            layer.fill(200,fade)
            layer.rect(0,0,6,2)
            layer.rect(0,0,2,6)
        break
        case 159:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-3,5,1.5,1,1.5)
        break
        case 160:
            layer.fill(150,175,200,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-3,5,1.5,1,1.5)
        break
        case 161:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(200,fade)
            layer.rect(-1,-3,2,8)
            layer.rect(-1,-3,8,2)
            layer.fill(255,150,255,fade)
            layer.rect(1,3,2,8)
            layer.rect(1,3,8,2)
        break
        case 162:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            layer.fill(255,50,50,fade)
            layer.triangle(4,-6,1,3,7,3)
        break
        case 163:
            layer.fill(255,50,50,fade)
            layer.quad(1,-5,-1,-5,-3,3,3,3)
        break
        case 164:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.triangle(0,-7,-1,-9,1,-9)
            layer.triangle(0,-9.5,-1,-11.5,1,-11.5)
        break
        case 165:
            layer.fill(100,0,150,fade)
            layer.ellipse(0,0,9)
            layer.triangle(-2,-4,2,-4,0,-6)
            layer.triangle(-2,4,2,4,0,6)
            layer.fill(150,125,175,fade)
            layer.ellipse(0,0,4.5)
            layer.triangle(-2,-1,-2,1,-3,0)
            layer.triangle(2,-1,2,1,3,0)
        break
        case 166:
            layer.fill(100,fade)
            layer.rect(-4,1,2,6)
            layer.rect(2,-1,10,2)
        break
        case 167:
            layer.fill(0,150,255,fade)
            layer.triangle(-3,6,-5,-3,-1,-3)
            layer.triangle(3,6,5,-3,1,-3)
            layer.rect(0,-4,10,1)
        break
        case 168:
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.quad(-4.5,0,-3,-1.5,-1.5,0,-3,1.5)
        break
        case 169:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.triangle(-7.5,-1,-7.5,1,-5,0)
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
        break
        case 170:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.scale(0.5)
            layer.stroke(0,fade)
            layer.strokeWeight(0.4)
            layer.fill(240,240,220,fade)
            layer.ellipse(0,0,16)
            layer.noStroke()
            layer.fill(220,220,200,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,255,100,fade)
            layer.ellipse(0,0,4)
            layer.triangle(-1,-3,1,-3,0,-7)
            layer.triangle(-1,3,1,3,0,7)
        break
        case 171:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.triangle(-7.5,-1,-7.5,1,-5,0)
            layer.fill(100,255,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
        break
        case 172:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.triangle(-7.5,-1,-7.5,1,-5,0)
            layer.fill(150,175,200,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
        break
        case 173:
            layer.fill(0,255,125,fade)
            regPoly(layer,-1.5,-1.5,5,4,4,0)
            layer.fill(0,255,255,fade)
            regPoly(layer,0,0,5,4,4,0)
            layer.fill(0,125,255,fade)
            regPoly(layer,1.5,1.5,5,4,4,0)
        break
        case 174:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.fill(150,175,200,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
            layer.scale(0.5)
            layer.stroke(0,fade)
            layer.strokeWeight(0.4)
            layer.fill(240,240,220,fade)
            layer.ellipse(0,0,16)
            layer.noStroke()
            layer.fill(220,220,200,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,255,100,fade)
            layer.ellipse(0,0,4)
            layer.triangle(-1,-3,1,-3,0,-7)
            layer.triangle(-1,3,1,3,0,7)
        break
        case 175:
            layer.fill(255,50,50,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.quad(-4.5,0,3,-1.5,1.5,0,-3,-1.5)
        break
        case 176:
            layer.fill(200,0,0,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.quad(-4.5,0,3,-1.5,1.5,0,-3,-1.5)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 177:
            layer.fill(150,0,0,fade)
            layer.beginShape()
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.endShape()
            layer.fill(80,100,120,fade)
            layer.rect(-1,0,6,4)
            layer.arc(2,0,4,4,-90,90)
        break
        case 178:
            layer.stroke(100,0,150,fade)
            layer.strokeWeight(1.5)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.line(0,0,0,6)
                layer.line(0,3,3,5)
            }
        break
        case 179:
            layer.fill(255,50,50,fade)
            layer.triangle(-0.25,-4,-5.25,0,-0.25,4)
            layer.triangle(0.25,-4,5.25,0,0.25,4)
        break
        case 180:
            layer.fill(255,50,50,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-4,-6,0,-1,4)
            layer.triangle(1,-4,6,0,1,4)
        break
        case 181:
            layer.fill(255,50,50,fade)
            layer.rect(-0.75,0,1,8)
            layer.rect(0.75,0,1,8)
            layer.triangle(-1.75,-4,-6.75,0,-1.75,4)
            layer.triangle(1.75,-4,6.75,0,1.75,4)
        break
        case 182:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(0,150,255,fade)
            layer.rect(-7,0,1,3)
            layer.rect(-5.5,0,1,3)
            layer.rect(-1.5,0,6,3)
            layer.triangle(1.5,-4.5,1.5,4.5,7.5,0)
        break
        case 183:
            layer.fill(150,0,0,fade)
            layer.beginShape()
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.endShape()
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 184:
            layer.fill(150,0,0,fade)
            layer.beginShape()
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.endShape()
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 185:
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,-2,3,3)
            layer.quad(-4.5,2,-3,0.5,-1.5,2,-3,3.5)
        break
        case 186:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.quad(-4.5,0,-3,-1.5,-1.5,0,-3,1.5)
        break
        case 187:
            layer.fill(150,175,200,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.quad(-4.5,0,-3,-1.5,-1.5,0,-3,1.5)
        break
        case 188:
            layer.fill(255,225,75,fade)
            layer.triangle(-2,4,2,4,0,-8)
            layer.rect(0,6,3,3)
        break
        case 189:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(240,0,0,fade)
            layer.noStroke()
            layer.rect(0,1,2,6)
            layer.rect(0,-3,6,2)
        break
        case 190:
            layer.stroke(255,255,100,fade)
            layer.strokeWeight(2)
            layer.line(-2,-6,-2,6)
            layer.arc(-2,-3,8,6,-90,90)
            layer.line(-2,0,2,6)
        break
        case 191:
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
        break
        case 192:
            layer.fill(255,255,50,fade)
            layer.triangle(-4,-2,-4,2,8,0)
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 193:
            layer.stroke(200,0,0,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.stroke(255,255,100)
            layer.line(5,-5,-5,5)
            layer.line(2,-6,-6,2)
            layer.line(6,-2,-2,6)
        break
        case 194:
            layer.fill(240,fade)
            layer.triangle(0,-2,-6,2,6,2)
            layer.triangle(1,2,-1,2,0,4)
            layer.triangle(-5,2,-3,2,-4,-4)
            layer.triangle(5,2,3,2,4,-4)
        break
        case 195:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,1,3)
            layer.rect(-3,0,3,1)
        break
        case 196:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(1)
            layer.arc(0,0,10,10,-90,225)
            layer.fill(150,0,0,fade)
            layer.noStroke()
            layer.triangle(0,-3.5,0,-6.5,-1.5,-5)
        break
        case 197:
            layer.stroke(255,100,255,fade)
            layer.strokeWeight(2)
            layer.arc(0,0,10,10,0,315)
            layer.ellipse(0,0,4,4)
            layer.line(2,0,5,0)
        break
        case 198:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,6,-5,-3,-1,-3)
            layer.triangle(3,6,5,-3,1,-3)
            layer.rect(0,-4,10,1)
        break
        case 199:
            layer.fill(150,150,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            /*layer.stroke(0,fade)
            layer.strokeWeight(0.6)
            layer.noFill()
            layer.ellipse(0,0,8)
            layer.line(-3,-1,-1,1)
            layer.line(-3,1,-1,-1)
            layer.line(3,-1,1,1)
            layer.line(3,1,1,-1)*/
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
        break
        case 200:
            layer.fill(225,fade)
            layer.rect(0,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(0,0,3,3)
            layer.fill(100,255,100,fade)
            layer.triangle(-6,-6,-4,3,-8,3)
            layer.triangle(6,-6,4,3,8,3)
            /*layer.triangle(-7,-6,-4,3,-10,3)
            layer.triangle(7,-6,4,3,10,3)*/
        break
        case 201:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.ellipse(0,-1,2,2)
        break
        case 202:
            layer.fill(240,fade)
            layer.triangle(0,-2,-6,2,6,2)
            layer.triangle(1,2,-1,2,0,4)
            layer.triangle(-5,2,-3,2,-4,-4)
            layer.triangle(5,2,3,2,4,-4)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-1.5,-4.5,1.5)
        break
        case 203:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
            layer.triangle(7,-2,7,2,9,0)
            layer.triangle(-9,-2,-9,2,-7,0)
        break
        case 204:
            layer.fill(0,125,255,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
        break
        case 205:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
        break
        case 206:
            layer.fill(125,255,255,fade)
            layer.rect(0,0,9,9)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,6,6)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,3,3)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 207:
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.triangle(0,3.5,-1,6.5,1,6.5)
        break
        case 208:
            layer.fill(100,fade)
            layer.rect(0,2,10,6,2)
            layer.noFill()
            layer.stroke(100,fade)
            layer.strokeWeight(2)
            layer.arc(0,-1,6,6,-180,0)
        break
        case 209:
            layer.fill(255,100,100,fade)
            layer.rect(0,-4.5,3,3)
            layer.rect(0,4.5,3,3)
            layer.rect(0,0,12,3)
        break
        case 210:
            layer.fill(255,50,50,fade)
            layer.triangle(-6,0,3,-3,3,3)
            layer.triangle(-3,-2,-3,-4,-2,-3)
            layer.triangle(3,-2,3,-4,2,-3)
            layer.fill(150,fade)
            layer.rect(0,0,2,8)
        break
        case 211:
            layer.fill(125,255,125,fade)
            regPoly(layer,-1.5,-1.5,5,4,4,0)
            layer.fill(255,255,255,fade)
            regPoly(layer,0,0,5,4,4,0)
            layer.fill(255,125,255,fade)
            regPoly(layer,1.5,1.5,5,4,4,0)
        break
        case 212:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,6,-5,-3,-1,-3)
            layer.triangle(3,6,5,-3,1,-3)
            layer.rect(0,-4,10,1)
            layer.triangle(0,-5,1,-7,-1,-7)
        break
        case 213:
            layer.fill(255,50,50,fade)
            layer.triangle(6,0,-3,-3,-3,3)
            /*layer.stroke(0,fade)
            layer.strokeWeight(0.6)
            layer.noFill()
            layer.ellipse(0,0,8)
            layer.line(-3,-1,-1,1)
            layer.line(-3,1,-1,-1)
            layer.line(3,-1,1,1)
            layer.line(3,1,1,-1)*/
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,12,12)
            layer.line(-3*constants.sqrt2,3*constants.sqrt2,3*constants.sqrt2,-3*constants.sqrt2)
        break
        case 214:
            layer.fill(150,fade)
            layer.rect(0,0,7.5,10,2)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.fill(0,100,255,fade)
            layer.ellipse(0,0,3)
        break
        case 215:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,0,-5,3,-1,3)
            layer.triangle(3,0,5,3,1,3)
            layer.triangle(-3,0,-5,-3,-1,-3)
            layer.triangle(3,0,5,-3,1,-3)
        break
        case 216:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-1.5,5,3,1,3)
            layer.ellipse(3,-3,2,2)
        break
        case 217:
            layer.fill(150,175,200,fade)
            layer.ellipse(0,0,8)
            layer.triangle(-1,-5,1,-5,0,-7)
            layer.triangle(-5,-1,-5,1,-7,0)
            layer.triangle(-1,5,1,5,0,7)
            layer.triangle(5,-1,5,1,7,0)
        break
        case 218:
            layer.fill(225,fade)
            layer.rect(0,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(2.5,-2.5,2)
            layer.ellipse(-2.5,2.5,2)
        break
        case 219:
            layer.fill(90,95,100,fade)
            regPoly(layer,0,0,6,5,2.25,0)
            layer.fill(200,0,0,fade)
            layer.ellipse(0,0,3,3)
        break
        case 220:
            layer.stroke(255,100,255,fade)
            layer.strokeWeight(2)
            layer.arc(0,0,10,10,0,315)
            layer.ellipse(0,0,4,4)
            layer.line(2,0,5,0)
            layer.fill(255,100,255,fade)
            layer.noStroke()
            layer.triangle(6.5,-1,6.5,1,8,0)
        break
        case 221:
            layer.fill(255,100,255,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
        break
        case 222:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 223:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(3,0,4.5,6,1)
        break
        case 224:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.triangle(-7.5,-1,-7.5,1,-5,0)
            layer.fill(100,255,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
            layer.ellipse(9,0,3)
        break
        case 225:
            layer.fill(125,255,255,fade)
            layer.rect(0,0,9,9)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,6,6)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,3,3)
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 226:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 227:
            layer.fill(255,255,150,fade)
            layer.triangle(-2,0,0,-4,2,0)
            layer.triangle(-2,1,0,2,2,1)
            layer.ellipse(-3,2,2)
            layer.ellipse(3,2,2)
        break
        case 228:
            layer.fill(150,255,255,fade)
            layer.triangle(0,-3,2,3,-2,3)
            layer.triangle(3,3,1,-3,5,-3)
            layer.triangle(-3,3,-1,-3,-5,-3)
        break
        case 229:
            layer.fill(255,200,255,fade)
            layer.beginShape()
            for(let a=0,la=8;a<la;a++){
                layer.vertex(sin(a/la*360)*(4-a%2*3),cos(a/la*360)*(4-a%2*3))
            }
            layer.endShape()
            layer.fill(255,200,255,fade)
            layer.triangle(-1,4.5,1,4.5,0,6)
        break
        case 230:
            layer.fill(100,fade)
            layer.rect(0,0,2,8)
            layer.quad(-2,-4,-2,-3,-4,-1,-4,-2)
            layer.quad(2,-4,2,-3,4,-1,4,-2)
            layer.rect(-3,2,2,2)
            layer.rect(3,2,2,2)
        break
        case 231:
            layer.fill(255,50,50,fade)
            layer.triangle(-2,-6,-4,3,0,3)
            layer.ellipse(3,-3,4,4)
            layer.ellipse(3,3,4,4)
        break
        case 232:
            layer.fill(80,fade)
            layer.triangle(-5,5,5,5,0,-7.5)
            layer.fill(255,fade)
            layer.triangle(0,-7.5,-1,-5,1,-5)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
        break
        case 233:
            layer.fill(150,255,225,fade)
            layer.stroke(100,255,225,fade)
            layer.strokeWeight(2)
            layer.rect(-2,-2,4,4)
            layer.arc(0,0,8,8,-90,180)
            layer.noStroke()
            layer.fill(255,0,0,fade)
            layer.ellipse(-4,0,5)
            layer.fill(0,255,0,fade)
            layer.ellipse(4,0,5)
        break
        case 234:
            layer.fill(255,50,200,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-5,-4,-2,0)
            layer.triangle(4,0,1,-4,2,0)
            layer.triangle(-2,0,2,0,-3,-6)
        break
        case 235:
            layer.stroke(255,100,200,fade)
            layer.strokeWeight(1)
            for(let a=0,la=12;a<la;a++){
                layer.line(lsin(a*30)*3,lcos(a*30)*3,lsin(a*30)*6,lcos(a*30)*6)
            }
            layer.fill(255,100,200,fade)
            layer.noStroke()
            layer.ellipse(0,8,2)
        break
        case 236:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.quad(-4.5,0,-3,-1.5,-1.5,0,-3,1.5)
            layer.rect(-6,-3,1)
            layer.rect(-6,-1.5,1)
            layer.rect(-6,0,1)
            layer.rect(-6,1.5,1)
            layer.rect(-6,3,1)
        break
        case 237:
            layer.fill(200,fade)
            layer.triangle(-2,5,2,5,0,-7)
            layer.fill(50,150,50,fade)
            layer.ellipse(0,0,6)
            layer.fill(150,75,0)
            layer.rect(0,0,2,2)
        break
        case 238:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.arc(-7.5,1,4,4,-180,0)
        break
        case 239:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.rect(-6,-3,1)
            layer.rect(-6,-1.5,1)
            layer.rect(-6,0,1)
            layer.rect(-6,1.5,1)
            layer.rect(-6,3,1)
        break
        case 240:
            layer.fill(25,fade)
            layer.ellipse(0,0,10)
            layer.fill(250,fade)
            layer.ellipse(-3,-1,2)
            layer.ellipse(1,-1,2)
        break
        case 241:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-2,3,2,3)
            layer.triangle(-3,-2,-3,2,-7.5,0)
            layer.triangle(3,-2,3,2,7.5,0)
        break
        case 242:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.rect(0,4,10,1)
            layer.arc(-5.5,-2,3,3,90,270)
            layer.arc(-5.5,2,3,3,90,270)
        break
        case 243:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=7;a<la;a++){
                layer.vertex(lsin(180*a/(la-1))*(5-a%2*2.5),lcos(180*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
            layer.stroke(100,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=10;a<la;a++){
                layer.vertex(lsin(-144+180*a/(la-1))*(5-a%2*2.5),lcos(-144+180*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
        break
        case 244:
            layer.fill(255,50,50,fade)
            layer.triangle(-0.25,-4,-5.25,0,-0.25,4)
            layer.triangle(0.25,-4,5.25,0,0.25,4)
            layer.quad(0,-4.5,-1.5,-6,0,-7.5,1.5,-6)
        break
        case 245:
            layer.fill(255,50,50,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-4,-6,0,-1,4)
            layer.triangle(1,-4,6,0,1,4)
            layer.quad(0,-4.5,-1.5,-6,0,-7.5,1.5,-6)
        break
        case 246:
            layer.fill(255,50,50,fade)
            layer.rect(-0.75,0,1,8)
            layer.rect(0.75,0,1,8)
            layer.triangle(-1.75,-4,-6.75,0,-1.75,4)
            layer.triangle(1.75,-4,6.75,0,1.75,4)
            layer.quad(0,-4.5,-1.5,-6,0,-7.5,1.5,-6)
        break
        case 247:
            layer.fill(255,255,150,fade)
            layer.beginShape()
            layer.vertex(0.5,-6)
            layer.vertex(-3,1)
            layer.vertex(0.5,1)
            layer.vertex(-0.5,6)
            layer.vertex(3,-1)
            layer.vertex(-0.5,-1)
            layer.endShape()
        break
        case 248:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,0,-5,3,-1,3)
            layer.triangle(3,0,5,3,1,3)
            layer.triangle(-3,0,-5,-3,-1,-3)
            layer.triangle(3,0,5,-3,1,-3)
            layer.ellipse(0,0,2)
        break
        case 249:
            layer.fill(125,255,255,fade)
            layer.rect(0,0,9,9)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,6,6)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,3,3)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 250:
            layer.fill(255,50,50,fade)
            layer.triangle(-2,-6,-4,3,0,3)
            layer.ellipse(3,-3,4,4)
            layer.triangle(3,0,5,5,1,5)
        break
        case 251:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(-3.5,0,4.5,6,1)
            layer.rect(3.5,0,4.5,6,1)
            layer.noStroke()
            layer.fill(40,fade)
            layer.ellipse(3.5,-1,1.2)
            layer.ellipse(3.5,1,1.2)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(-3.5,0,8)
            layer.line(-3.5-2*constants.sqrt2,2*constants.sqrt2,-3.5+2*constants.sqrt2,-2*constants.sqrt2)
        break
        case 252:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.fill(80,fade)
            layer.triangle(4,-6,1,3,7,3)
        break
        case 253:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            layer.fill(150,175,200,fade)
            layer.triangle(4,-6,1,3,7,3)
        break
        case 254:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            layer.fill(200,255,255,fade)
            layer.quad(-1,0,4,-6.25,9,0,4,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(0,0,4,-5,8,0,4,5)
        break
        case 255:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.fill(255,50,50,fade)
            layer.triangle(4,-6,1,3,7,3)
        break
        case 256:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(3,0,4.5,6,1)
        break
        case 257:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.fill(150,175,200,fade)
            layer.triangle(4,-6,1,3,7,3)
        break
        case 258:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.fill(200,255,255,fade)
            layer.quad(-1,0,4,-6.25,9,0,4,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(0,0,4,-5,8,0,4,5)
        break
        case 259:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.triangle(0,-3.5,-1,-6.5,1,-6.5)
        break
        case 260:
            layer.fill(100,fade)
            layer.rect(-3.5,0,6,11)
            layer.rect(3.5,0,6,11)
            layer.fill(200,fade)
            layer.rect(-3.5,-2,4,1)
            layer.rect(-3.5,2,4,1)
            layer.rect(3.5,-4,4,1)
            layer.rect(3.5,2,4,1)
            layer.rect(3.5,4,4,1)
        break
        case 261:
            layer.fill(255,225,0,fade)
            layer.rect(0,0,12,12,2)
            layer.fill(225,fade)
            layer.rect(0,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,2)
            layer.ellipse(-3,-3,2)
            layer.ellipse(-3,3,2)
            layer.ellipse(3,0,2)
            layer.ellipse(3,-3,2)
            layer.ellipse(3,3,2)
        break
        case 262:
            layer.fill(225,fade)
            layer.rect(0,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(0,0,3,3)
            layer.fill(100,255,100,fade)
            layer.triangle(-7,-6,-4,3,-10,3)
            layer.triangle(7,-6,4,3,10,3)
            layer.triangle(0,5.5,-1.5,8,1.5,8)
        break
        case 263:
            layer.fill(225,fade)
            layer.rect(0,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(0,0,3,3)
            layer.fill(100,255,255,fade)
            layer.triangle(-6,-6,-4,3,-8,3)
            layer.triangle(6,-6,4,3,8,3)
            layer.triangle(8.5,2,8.5,-2,12,0)
        break
        case 264:
            layer.fill(255,50,50,fade)
            layer.triangle(-2,6,-4,-3,0,-3)
            layer.ellipse(3,0,4,4)
        break
        case 265:
            layer.fill(255,50,50,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.triangle(2,-3.5,1,-6.5,3,-6.5)
            layer.rect(-3,-2,3,3)
            layer.quad(-4.5,2,-3,0.5,-1.5,2,-3,3.5)
        break
        case 266:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
            layer.triangle(-8,-2,-9,-3,-7,-3)
            layer.triangle(-8,2,-9,3,-7,3)
        break
        case 267:
            layer.fill(255,225,75,fade)
            layer.triangle(-1,-2.5,1,-2.5,0,-8)
            layer.quad(-2,4,2,4,1,-1.5,-1,-1.5)
        break
        case 268:
            layer.fill(150,175,200,fade)
            layer.triangle(-0.25,-4,-5.25,0,-0.25,4)
            layer.triangle(0.25,-4,5.25,0,0.25,4)
        break
        case 269:
            layer.fill(150,175,200,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-4,-6,0,-1,4)
            layer.triangle(1,-4,6,0,1,4)
        break
        case 270:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.triangle(2,3.5,1,6.5,3,6.5)
            layer.rect(-3,2,3,3)
            layer.quad(-4.5,-2,-3,-0.5,-1.5,-2,-3,-3.5)
        break
        case 271:
            layer.fill(255,50,50,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.quad(-4.5,-2,-3,-0.5,-1.5,-2,-3,-3.5)
        break
        case 272:
            layer.fill(150,0,0,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 273:
            layer.fill(150,175,200,fade)
            layer.triangle(-3,0,-5,3,-1,3)
            layer.triangle(3,0,5,3,1,3)
            layer.triangle(-3,0,-5,-3,-1,-3)
            layer.triangle(3,0,5,-3,1,-3)
        break
        case 274:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            //layer.rect(0,-0.5,4.5,6,1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.triangle(-2,4,2,4,0,7)
        break
        case 275:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.rect(6.5,-2.5,1,3)
            layer.rect(6.5,2.5,1,3)
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 276:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
        break
        case 277:
            layer.fill(175,175,255,fade)
            layer.quad(-8,0,0,-2,8,0,0,2)
            layer.quad(-2,0,0,-8,2,0,0,8)
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
        break
        case 278:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-6.5,0,3,3)
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
        break
        case 279:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,-0.5,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-1.5,-2,-2.5,0,-1.5,2,-0.5,0)
            layer.quad(1.5,-2,2.5,0,1.5,2,0.5,0)
        break
        case 280:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,2.5,10)
            layer.rect(0,0,10,2.5)
            layer.fill(255,50,50,fade)
            regStar(layer,0,0,3,8,8,2,2,0)
        break
        case 281:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(150,175,200,fade)
			regPoly(layer,0,0,6,4,4,0)
        break
        case 282:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.triangle(0,3.5,-1,6,1,6)
            layer.triangle(0,6.5,-1,9,1,9)
        break
        case 283:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.triangle(0,3.5,-1,6,1,6)
            layer.triangle(0,6.5,-1,9,1,9)
        break
        case 284:
            layer.fill(180,180,240,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
            layer.quad(-6,0,0,-1,6,0,0,1)
            layer.triangle(-1,0,1,0,0,6)
        break
        case 285:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.arc(-5,-0.5,3,3,-180,0)
            layer.arc(-5,0.5,3,3,0,180)
        break
        case 286:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.triangle(0,3.5,1,5.5,-1,5.5)
        break
        case 287:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.triangle(0,3.5,-1,5.5,1,5.5)
            layer.triangle(0,6,-1,8,1,8)
            layer.triangle(0,8.5,-1,10.5,1,10.5)
        break
        case 288:
            layer.fill(75,150,75,fade)
            layer.rect(0,2,4,6)
            layer.triangle(-4,-1,4,-1,0,-7)
            layer.noStroke()
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
        break
        case 289:
            layer.strokeWeight(1)
            layer.stroke(50,200,50,fade)
            layer.line(-5,3,5,-3)
            layer.stroke(200,50,50,fade)
            layer.line(-5,0,5,3)
            layer.stroke(50,50,200,fade)
            layer.line(-5,-3,5,0)
        break
        case 290:
            layer.fill(255,50,50,fade)
            layer.quad(0,0,-2,-2,0,-8,2,-2)
            layer.fill(150,175,200,fade)
            layer.quad(0,0,-3,3,0,6,3,3)
        break
        case 291:
            /*layer.fill(255,50,50,fade)
            layer.triangle(-2,-6,-4,3,0,3)
            layer.ellipse(3,0,4,4)*/
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.stroke(200,255,255,fade)
            layer.strokeWeight(1.5)
            layer.noFill()
            layer.ellipse(0,0,8)
        break
        case 292:
            layer.fill(255,50,50,fade)
            layer.triangle(-2,-6,-4,0,0,0)
            layer.triangle(2,6,4,0,0,0)
            layer.fill(150,175,200,fade)
            layer.triangle(-2,6,-4,0,0,0)
            layer.triangle(2,-6,4,0,0,0)
        break
        case 293:
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,8,5,5,3,3,0,0)
            layer.noFill()
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(0.6)
            regStar(layer,0,0,4,6,6,2.4,2.4,0)
            /*layer.strokeWeight(1)
            regStar(layer,0,0,4,10,10,4,4,0)*/
        break
        case 294:
            layer.fill(255,100,255,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
        break
        case 295:
            layer.stroke(200,255,255,fade)
            layer.strokeWeight(2)
            layer.arc(0,0,10,10,-90,240)
            layer.line(0,-5,0,-3)
        break
        case 296:
            layer.fill(225,fade)
            layer.rect(0,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(0,0,3,3)
            layer.fill(100,255,100,fade)
            layer.triangle(-6,6,-4,-3,-8,-3)
            layer.triangle(6,6,4,-3,8,-3)
            /*layer.triangle(-7,6,-4,-3,-10,-3)
            layer.triangle(7,6,4,-3,10,-3)*/
        break
        case 297:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,2.4,2.4,0)
            layer.scale(0.5)
            layer.stroke(0,fade)
            layer.strokeWeight(0.4)
            layer.fill(240,240,220,fade)
            layer.ellipse(0,0,16)
            layer.noStroke()
            layer.fill(220,220,200,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,255,100,fade)
            layer.ellipse(0,0,4)
            layer.triangle(-1,-3,1,-3,0,-7)
            layer.triangle(-1,3,1,3,0,7)
        break
        case 298:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(200,255,255,fade)
            layer.noStroke()
            layer.triangle(-2,-2,2,-2,0,3)
        break
        case 299:
            layer.fill(225,fade)
            layer.rect(0,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,2)
            layer.ellipse(-3,-3,2)
            layer.ellipse(-3,3,2)
            layer.ellipse(3,0,2)
            layer.ellipse(3,-3,2)
            layer.ellipse(3,3,2)
            layer.fill(100,255,255,fade)
            layer.triangle(-6,-6,-4,3,-8,3)
            layer.triangle(6,-6,4,3,8,3)
            layer.triangle(8.5,2,8.5,-2,12,0)
        break
        case 300:
            layer.fill(255,125,0,fade)
            layer.rect(-1.5,-1.5,7,7)
            layer.triangle(-5.5,0,-5.5,-3,-8,-1.5)
            layer.fill(255,255,0,fade)
            layer.rect(0,0,7,7)
            layer.fill(125,255,0,fade)
            layer.rect(1.5,1.5,7,7)
            layer.triangle(5.5,0,5.5,3,8,1.5)
        break
        case 301:
            layer.fill(255,50,50,fade)
            layer.quad(-2.5,-5,-3.5,-5,-5,3,-1,3)
            layer.quad(2.5,-5,3.5,-5,5,3,1,3)
            layer.ellipse(0,-4,2.5)
        break
        case 302:
            layer.fill(200,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
            layer.triangle(0,5,-1,7,1,7)
        break
        case 303:
            layer.fill(200,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
            layer.triangle(0,5,-1,7,1,7)
            layer.triangle(0,7.5,-1,9.5,1,9.5)
        break
        case 304:
            layer.fill(225,fade)
            layer.ellipse(0,2,5,5)
            layer.ellipse(sin(120)*2,cos(120)*2,5,5)
            layer.ellipse(-sin(120)*2,cos(120)*2,5,5)
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 305:
            layer.stroke(150,200,255,fade)
            layer.strokeWeight(1)
            layer.bezier(-5,0,-3,-3.5,3,-3.5,5,0)
            layer.bezier(-5,0,-3,3.5,3,3.5,5,0)
            layer.strokeWeight(3)
            layer.point(0,0)
        break
        case 306:
            layer.fill(200,150,100,fade)
            layer.rect(0,0,6,8)
            layer.beginShape()
            layer.vertex(-3,-3)
            layer.bezierVertex(-3,-4,-2,-5,-1,-5)
            layer.vertex(5,-5)
            layer.bezierVertex(4,-5,3,-4,3,-3)
            layer.endShape()
            layer.beginShape()
            layer.vertex(3,3)
            layer.bezierVertex(3,4,2,5,1,5)
            layer.vertex(-5,5)
            layer.bezierVertex(-4,5,-3,4,-3,3)
            layer.endShape()
        break
        case 307:
            layer.fill(150,200,100,fade)
            layer.stroke(125,175,75,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,150)
            layer.ellipse(0,0,4)
            layer.quad(0.6,-0.6,-3.6,-3.6,-0.6,0.6,3.6,3.6)
        break
        case 308:
            layer.fill(100,150,200,fade)
            layer.stroke(75,125,175,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(150,200,255,fade)
            layer.ellipse(0,0,4)
            layer.quad(0.6,-0.6,-3.6,-3.6,-0.6,0.6,3.6,3.6)
        break
        case 309:
            layer.fill(200,150,100,fade)
            layer.rect(0,0,6,8)
            layer.beginShape()
            layer.vertex(-3,-3)
            layer.bezierVertex(-3,-4,-2,-5,-1,-5)
            layer.vertex(5,-5)
            layer.bezierVertex(4,-5,3,-4,3,-3)
            layer.endShape()
            layer.beginShape()
            layer.vertex(3,3)
            layer.bezierVertex(3,4,2,5,1,5)
            layer.vertex(-5,5)
            layer.bezierVertex(-4,5,-3,4,-3,3)
            layer.endShape()
            layer.fill(255,225,200,fade)
            layer.triangle(-0.5,-0.5,-5,-0.5,-0.5,-5)
            layer.triangle(0.5,-0.5,5,-0.5,0.5,-5)
            layer.triangle(-0.5,0.5,-5,0.5,-0.5,5)
            layer.triangle(0.5,0.5,5,0.5,0.5,5)
        break
        case 310:
            layer.fill(200,150,100,fade)
            layer.rect(0,0,6,8)
            layer.beginShape()
            layer.vertex(-3,-3)
            layer.bezierVertex(-3,-4,-2,-5,-1,-5)
            layer.vertex(5,-5)
            layer.bezierVertex(4,-5,3,-4,3,-3)
            layer.endShape()
            layer.beginShape()
            layer.vertex(3,3)
            layer.bezierVertex(3,4,2,5,1,5)
            layer.vertex(-5,5)
            layer.bezierVertex(-4,5,-3,4,-3,3)
            layer.endShape()
            layer.fill(225,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 311:
            layer.fill(200,150,100,fade)
            layer.rect(0,0,6,8)
            layer.beginShape()
            layer.vertex(-3,-3)
            layer.bezierVertex(-3,-4,-2,-5,-1,-5)
            layer.vertex(5,-5)
            layer.bezierVertex(4,-5,3,-4,3,-3)
            layer.endShape()
            layer.beginShape()
            layer.vertex(3,3)
            layer.bezierVertex(3,4,2,5,1,5)
            layer.vertex(-5,5)
            layer.bezierVertex(-4,5,-3,4,-3,3)
            layer.endShape()
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 312:
            layer.stroke(150,255,100,fade)
            layer.strokeWeight(1)
            layer.bezier(-5,0,-3,-3.5,3,-3.5,5,0)
            layer.bezier(-5,0,-3,3.5,3,3.5,5,0)
            layer.strokeWeight(3)
            layer.point(0,0)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(-8,-2,-8,2,-5,0)
            layer.fill(150,175,200,fade)
            layer.triangle(6,-2,6,2,9,0)
        break
        case 313:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,100,fade)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
        break
        case 314:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,100,fade)
            layer.ellipse(0,-1.5,2)
            layer.ellipse(0,1.5,2)
        break
        case 315:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(200,255,100,fade)
            layer.triangle(-0.5,4,-0.5,-4,-4,-4)
            layer.triangle(0.5,-4,0.5,4,4,4)
        break
        case 316:
            layer.fill(200,255,100,fade)
            layer.triangle(-0.5,4,-0.5,-4,-4,-4)
            layer.triangle(0.5,-4,0.5,4,4,4)
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 317:
            layer.fill(200,255,100,fade)
            layer.triangle(-0.5,4,-0.5,-4,-4,-4)
            layer.triangle(0.5,-4,0.5,4,4,4)
            layer.fill(200,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
        break
        case 318:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
            layer.rect(-6,0,3,3)
        break
        case 319:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=5;a<la;a++){
                layer.vertex(lsin(90*a/(la-1))*(5-a%2*2.5),lcos(90*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
            layer.stroke(100,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=13;a<la;a++){
                layer.vertex(lsin(90+270*a/(la-1))*(5-a%2*2.5),lcos(90+270*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
        break
        case 320:
            layer.fill(255,50,50,fade)
            layer.quad(-2.5,-5,-3.5,-5,-5,3,-1,3)
            layer.quad(2.5,-5,3.5,-5,5,3,1,3)
            layer.fill(255,255,100)
            layer.quad(-0.5,-4,0,-6,0.5,-4,0,-2)
            layer.quad(-2,-4,0,-4.5,2,-4,0,-3.5)
        break
        case 321:
            layer.fill(0,150,255,fade)
            layer.rect(-6,-1,2,4)
            layer.rect(-3,-1,2,4)
            layer.rect(0,-1,2,4)
            layer.rect(3,-1,2,4)
            layer.rect(6,-1,2,4)
            layer.triangle(0,1.5,2,4,-2,4)
            layer.rect(0,5,4,1)
        break
        case 322:
            layer.stroke(60,fade)
            layer.strokeWeight(0.5)
            layer.rect(-2,-2,3,3)
            layer.rect(2,-2,3,3)
            layer.rect(-2,2,3,3)
            layer.rect(2,2,3,3)
            layer.rect(0,0,9,9)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
        break
        case 323:
            layer.stroke(60,fade)
            layer.strokeWeight(0.5)
            layer.rect(-2,-2,3,3)
            layer.rect(2,-2,3,3)
            layer.rect(-2,2,3,3)
            layer.rect(2,2,3,3)
            layer.rect(0,0,9,9)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 324:
            layer.fill(0,150,255,fade)
            for(let a=0,la=10;a<la;a++){
                layer.rect(-6.75+a*1.5,-1,1,4)
            }
            layer.triangle(0,1.5,2,5,-2,5)
        break
        case 325:
            layer.fill(0,150,255,fade)
            for(let a=0,la=10;a<la;a++){
                layer.rect(-6.75+a*1.5,-1,1,4)
            }
            layer.fill(255,50,50,fade)
            layer.triangle(0,5,2,1.5,-2,1.5)
        break
        case 326:
            layer.fill(0,150,255,fade)
            for(let a=0,la=10;a<la;a++){
                layer.rect(-6.75+a*1.5,-2.5,1,2)
            }
            for(let a=0,la=10;a<la;a++){
                layer.rect(-6.75+a*1.5,0,1,2)
            }
            layer.fill(255,50,50,fade)
            layer.triangle(0,5,0,1.5,-2,1.5)
            layer.fill(150,175,200,fade)
            layer.triangle(0,5,0,1.5,2,1.5)
        break
        case 327:
            layer.fill(255,50,50,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-3,-1,-1,-2.5,-2)
            layer.triangle(1,3,1,1,2.5,2)
            layer.triangle(-4.5,-3,-4.5,-1,-3,-2)
            layer.triangle(4.5,3,4.5,1,3,2)
        break
        case 328:
            layer.stroke(60,fade)
            layer.strokeWeight(0.5)
            layer.rect(-2,-2,3,3)
            layer.rect(2,-2,3,3)
            layer.rect(-2,2,3,3)
            layer.rect(2,2,3,3)
            layer.rect(0,0,9,9)
            layer.noStroke()
            layer.fill(180,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 329:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.stroke(240,240,200,fade)
            layer.strokeWeight(0.2)
            layer.rect(0,0,10)
            layer.quad(0,-7,-7,0,0,7,7,0)
        break
        case 330:
            layer.stroke(240,240,200,fade)
            layer.strokeWeight(0.2)
            layer.rect(0,0,10)
            layer.quad(0,-7,-7,0,0,7,7,0)
            layer.noStroke()
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
        break
        case 331:
            layer.fill(255,50,255,fade)
            layer.quad(-3,-6,-1.2,0.6,3,6,1.2,-0.6)
            layer.fill(50,255,50,fade)
            layer.quad(3,-6,1.2,0.6,-3,6,-1.2,-0.6)
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 332:
            layer.fill(255,fade)
            layer.arc(0,0,10,10,-180,0)
            layer.fill(50,225,50,fade)
            layer.arc(0,0,10,10,0,180)
            layer.ellipse(2.5,0,5)
            layer.fill(255,fade)
            layer.ellipse(-2.5,0,5)
            layer.ellipse(2.5,0,1.5)
            layer.fill(50,225,50,fade)
            layer.ellipse(-2.5,0,1.5)
            layer.triangle(5.5,-1,5.5,1,7,0)
        break
        case 333:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(75,fade)
            layer.rect(-5,0,2)
            layer.rect(-8,0,2)
        break
        case 334:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(75,fade)
            layer.rect(-5,0,2)
            layer.rect(-8,0,2)
            layer.rect(-11,0,2)
        break
        case 335:
            layer.stroke(240,240,160,fade)
            layer.strokeWeight(0.5)
            regTriangle(layer,0,0,4,4,0)
            regTriangle(layer,0,-3,2,2,60)
            regTriangle(layer,-1.5*constants.sqrt3,1.5,2,2,60)
            regTriangle(layer,1.5*constants.sqrt3,1.5,2,2,60)
        break
        case 336:
            layer.fill(125,255,255,fade)
            layer.rect(0,0,9,9)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,6,6)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,3,3)
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 337:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(125,fade)
            layer.stroke(100,fade)  
            layer.strokeWeight(1)
            layer.rect(0,-0.5,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-1.5,-2,-2.5,0,-1.5,2,-0.5,0)
            layer.quad(1.5,-2,2.5,0,1.5,2,0.5,0)
            layer.ellipse(0,0,1)
        break
        case 338:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(-3,-0.5,4.5,6,1)
            layer.rect(3,-0.5,3.75,5,1)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-1.5,-2,-2.5,0,-1.5,2,-0.5,0)
            layer.quad(1.5,-2,2.5,0,1.5,2,0.5,0)
            layer.ellipse(0,0,1)
        break
        case 339:
            layer.stroke(240,240,200,fade)
            layer.strokeWeight(0.2)
            layer.rect(0,0,8)
            layer.quad(0,-5.6,-5.6,0,0,5.6,5.6,0)
            layer.noStroke()
            layer.fill(240,240,200,fade)
            layer.rect(0,0,3,3)
            layer.fill(255,50,50,fade)
            layer.triangle(-7,-2,-7,2,-4,0)
            layer.fill(150,175,200,fade)
            layer.triangle(5,-2,5,2,8,0)
        break
        case 340:
            layer.fill(255,fade)
            layer.arc(0,0,10,10,-180,0)
            layer.fill(50,225,50,fade)
            layer.arc(0,0,10,10,0,180)
            layer.ellipse(2.5,0,5)
            layer.fill(255,fade)
            layer.ellipse(-2.5,0,5)
            layer.ellipse(2.5,0,1.5)
            layer.fill(50,225,50,fade)
            layer.ellipse(-2.5,0,1.5)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 341:
            layer.fill(255,fade)
            layer.arc(0,0,10,10,-180,0)
            layer.fill(50,225,50,fade)
            layer.arc(0,0,10,10,0,180)
            layer.ellipse(2.5,0,5)
            layer.fill(255,fade)
            layer.ellipse(-2.5,0,5)
            layer.ellipse(2.5,0,1.5)
            layer.fill(50,225,50,fade)
            layer.ellipse(-2.5,0,1.5)
            layer.fill(200,255,255,fade)
            layer.quad(0,-2,-1,0,0,2,1,0)
            layer.quad(-2.5,-2,-3.5,0,-2.5,2,-1.5,0)
            layer.quad(2.5,-2,3.5,0,2.5,2,1.5,0)
        break
        case 342:
            layer.fill(255,fade)
            layer.arc(0,0,10,10,-180,0)
            layer.fill(50,225,50,fade)
            layer.arc(0,0,10,10,0,180)
            layer.ellipse(2.5,0,5)
            layer.fill(255,fade)
            layer.ellipse(-2.5,0,5)
            layer.ellipse(2.5,0,1.5)
            layer.fill(50,225,50,fade)
            layer.ellipse(-2.5,0,1.5)
            layer.fill(0,150,0,fade)
            layer.rect(0,0,2,8)
            layer.rect(0,0,8,2)
            layer.fill(200,255,255,fade)
            layer.quad(0,-2,-1,0,0,2,1,0)
            layer.quad(-2.5,-2,-3.5,0,-2.5,2,-1.5,0)
            layer.quad(2.5,-2,3.5,0,2.5,2,1.5,0)
        break
        case 343:
            layer.fill(40,fade)
            layer.quad(-5.5,0,0,-6.75,5.5,0,0,6.75)
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
        break
        case 344:
            layer.fill(40,fade)
            layer.quad(-5.5,0,0,-6.75,5.5,0,0,6.75)
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.triangle(0,-7,-1,-9,1,-9)
        break
        case 345:
            layer.stroke(240,240,160,fade)
            layer.strokeWeight(0.5)
            regTriangle(layer,0,0,4,4,0)
            regTriangle(layer,0,-3,2,2,60)
            regTriangle(layer,-1.5*constants.sqrt3,1.5,2,2,60)
            regTriangle(layer,1.5*constants.sqrt3,1.5,2,2,60)
            layer.stroke(240,240,200,fade)
            layer.strokeWeight(0.2)
            layer.rect(0,0,10)
            layer.quad(0,-7,-7,0,0,7,7,0)
        break
        case 346:
            layer.stroke(255,100,200,fade)
            layer.strokeWeight(1)
            for(let a=0,la=12;a<la;a++){
                layer.line(lsin(a*30)*3,lcos(a*30)*3,lsin(a*30)*6,lcos(a*30)*6)
            }
            layer.fill(255,100,200,fade)
            layer.noStroke()
            layer.ellipse(0,8,2)
            layer.ellipse(0,10.5,2)
        break
        case 347:
            layer.fill(255,150,175,fade)
            layer.ellipse(0,0,3)
            layer.triangle(-2,0,-5,-2,-5,2)
            layer.triangle(2,0,5,-2,5,2)
            layer.rect(0,-3,4,2)
            layer.rect(0,3,4,2)
        break
        case 348:
            layer.stroke(240,240,200,fade)
            layer.strokeWeight(0.2)
            layer.rect(0,0,10)
            layer.quad(0,-7,-7,0,0,7,7,0)
            layer.noStroke()
            layer.fill(0,150,255,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 349:
            layer.stroke(255,100,200,fade)
            layer.strokeWeight(1)
            for(let a=0,la=12;a<la;a++){
                layer.line(lsin(a*30)*3,lcos(a*30)*3,lsin(a*30)*6,lcos(a*30)*6)
            }
            layer.fill(255,100,200,fade)
            layer.noStroke()
            layer.ellipse(0,8,2)
            layer.ellipse(0,10.5,2)
            layer.ellipse(0,13,2)
        break
        case 350:
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
            layer.fill(40,fade)
            layer.noStroke()
            layer.ellipse(0,8,2)
        break
        case 351:
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,12,12)
            layer.line(0,0,0,-3.75)
            layer.line(0,0,2.25,2.25)
            layer.fill(40,fade)
            layer.noStroke()
            layer.ellipse(0,9,2)
            layer.ellipse(0,11.5,2)
        break
        case 352:
            layer.fill(0,150,255,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.quad(-4.5,0,-3,1.5,-1.5,0,-3,-1.5)
        break
        case 353:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,3,-1.5,1,-1.5)
            layer.quad(4,3,0,3,0.8,-0.6,3.2,-0.6)
            layer.quad(-4.5,0,-3,-1.5,-1.5,0,-3,1.5)
        break
        case 354:
            layer.fill(150,fade)
            layer.triangle(0,0,-6,0,0,-6)
            layer.triangle(0,0,6,0,0,6)
            layer.fill(125,fade)
            layer.triangle(0,0,-6,0,0,6)
            layer.triangle(0,0,6,0,0,-6)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
        break
        case 355:
            layer.fill(120,fade)
            layer.ellipse(0,0,5)
            layer.noFill()
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
        break
        case 356:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-4,-3,2,3,2)
            layer.triangle(-2,-2,-3,0,-6,0)
            layer.triangle(2,-2,3,0,6,0)
        break
        case 357:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,0,-5,3,-1,3)
            layer.triangle(3,0,5,3,1,3)
            layer.triangle(-3,0,-5,-3,-1,-3)
            layer.triangle(3,0,5,-3,1,-3)
            layer.rect(0,-4,10,1)
            layer.rect(0,4,10,1)
        break
        case 358:
            layer.fill(150,150,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
        break
        case 359:
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.fill(80,fade)
            layer.triangle(0,-1.5,0,1.5,6,0)
        break
        case 360:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
        break
        case 361:
            layer.fill(80,fade)
            layer.rect(-2.5,0,1,8)
            layer.rect(-1,0,1,8)
            layer.rect(0,-3.5,5.5,1)
            layer.rect(0,3.7,5.5,1)
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 362:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.fill(200,0,0,fade)
            layer.triangle(0,-6,2,3,-2,3)
        break
        case 363:
            layer.fill(255,50,50,fade)
            layer.quad(-2.5,-5,-3.5,-5,-5,3,-1,3)
            layer.quad(2.5,-5,3.5,-5,5,3,1,3)
            layer.fill(75,150,75)
            layer.triangle(-1,-4,1,-4,0,-5.5)
            layer.rect(0,-3,1,2)
        break
        case 364:
            layer.fill(200,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(225,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.noFill()
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10)
            layer.line(2.5*constants.sqrt2,-2.5*constants.sqrt2,-2.5*constants.sqrt2,2.5*constants.sqrt2)
        break
        case 365:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
            layer.fill(100,150,255,fade)
            layer.triangle(7,-2,7,2,9,0)
        break
        case 366:
            layer.fill(200,fade)
            layer.ellipse(0,0,11)
            layer.fill(150,fade)
            layer.triangle(0,0,-6,0,0,-6)
            layer.triangle(0,0,6,0,0,6)
            layer.fill(125,fade)
            layer.triangle(0,0,-6,0,0,6)
            layer.triangle(0,0,6,0,0,-6)
        break
        case 367:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(150,fade)
            layer.triangle(0,0,-6,0,0,-6)
            layer.triangle(0,0,6,0,0,6)
            layer.fill(125,fade)
            layer.triangle(0,0,-6,0,0,6)
            layer.triangle(0,0,6,0,0,-6)
        break
        case 368:
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.stroke(75,150,75,fade)
            layer.line(-5,-1,1,-1)
            layer.line(-5,1,1,1)
            layer.line(-5,-1,-5,1)
            layer.line(1,-4,6,0)
            layer.line(1,4,6,0)
            layer.line(1,-4,1,-1)
            layer.line(1,4,1,1)
        break
        case 369:
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.stroke(75,150,75,fade)
            layer.line(-5,-1,1,-1)
            layer.line(-5,1,1,1)
            layer.line(-5,-1,-5,1)
            layer.line(1,-4,6,0)
            layer.line(1,4,6,0)
            layer.line(1,-4,1,-1)
            layer.line(1,4,1,1)
            layer.noStroke()
            layer.fill(75,150,75,fade)
            layer.triangle(0,5,-1,6.5,1,6.5)
        break
        case 370:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,5,5,3,3,0)
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,2,-3,-2,-3)
            layer.quad(-5.5,0,-4,-1.5,-2.5,0,-4,1.5)
            layer.ellipse(4,0,3)
        break
        case 371:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.triangle(0,3.5,-1,5.5,1,5.5)
            layer.triangle(0,6,-1,8,1,8)
            layer.triangle(0,8.5,-1,10.5,1,10.5)
        break
        case 372:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.triangle(0,3.5,-1,5.5,1,5.5)
            layer.triangle(0,6,-1,8,1,8)
            layer.triangle(0,8.5,-1,10.5,1,10.5)
            layer.triangle(0,11,-1,13,1,13)
        break
        case 373:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.triangle(0,3.5,-1,5.5,1,5.5)
            layer.triangle(0,6,-1,8,1,8)
            layer.triangle(0,8.5,-1,10.5,1,10.5)
            layer.triangle(0,11,-1,13,1,13)
        break
        case 374:
            layer.fill(225,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-22.5)
            for(let a=0,la=8;a<la;a++){
                layer.triangle(-1,3,1,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(22.5)
            layer.fill(150,fade)
            layer.ellipse(0,0,5)
        break
        case 375:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.ellipse(0,0,10)*/
            layer.fill(100,255,100,fade)
            layer.triangle(-1,-5.5,1,-5.5,0,-7)
            layer.triangle(-1,5.5,1,5.5,0,7)
            layer.stroke(100,255,100,fade)
            layer.strokeWeight(1.8)
            layer.line(-3.6,0,3.6,0)
            layer.line(-1.8,-1.8*constants.sqrt3,1.8,1.8*constants.sqrt3)
            layer.line(-1.8,1.8*constants.sqrt3,1.8,-1.8*constants.sqrt3)
        break
        case 376:
            /*layer.stroke(0,fade)
            layer.strokeWeight(0.6)
            layer.noFill()
            layer.ellipse(0,0,8)
            layer.line(-3,-1,-1,1)
            layer.line(-3,1,-1,-1)
            layer.line(3,-1,1,1)
            layer.line(3,1,1,-1)*/
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
            layer.noStroke()
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 377:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(225,0,225,fade)
            layer.quad(-2,0,0,-2,-2,-4,-4,-2)
            layer.quad(2,0,0,2,2,4,4,2)
        break
        case 378:
            layer.fill(180,fade)
            layer.rect(2,0,3,11)
            layer.rect(-2,-2,3,7)
            layer.rect(0,4,7,3)
        break
        case 379:
            layer.stroke(240,240,40,fade)
            layer.strokeWeight(1.5)
            layer.strokeCap(SQUARE)
            layer.arc(0.25,-0.25,7.5,7.5,-135,45)
            layer.arc(-0.25,0.25,7.5,7.5,45,225)
            layer.strokeCap(ROUND)
            layer.noStroke()
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
            layer.noStroke()
            layer.fill(225,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 380:
            layer.fill(140,120,160,fade)
            layer.stroke(120,100,140,fade)
            layer.strokeWeight(1)
            regPoly(layer,0,0,8,3.5,3.5,0)
            layer.noStroke()
            layer.fill(255,225,75,fade)
            layer.triangle(-2,4,2,4,0,-8)
        break
        case 381:
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,150,150,fade)
            layer.triangle(0,-5,-2.5,2.5,2.5,2.5)
        break
        case 382:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 383:
            layer.fill(125,255,255,fade)
            layer.rect(0,0,9,9)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,6,6)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,3,3)
            for(let a=0,la=6;a<la;a++){
                layer.fill([255,255,255,0,0,150][a],[0,150,255,255,150,0][a],[0,0,0,50,255,200][a],fade)
                layer.quad(0,0,2*lsin(a*60-30),2*lcos(a*60-30),8*lsin(a*60),8*lcos(a*60),2*lsin(a*60+30),2*lcos(a*60+30))
            }
        break
        case 384:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
            for(let a=0,la=6;a<la;a++){
                layer.fill([255,255,255,0,0,150][a],[0,150,255,255,150,0][a],[0,0,0,50,255,200][a],fade)
                layer.quad(0,0,2*lsin(a*60-30),2*lcos(a*60-30),8*lsin(a*60),8*lcos(a*60),2*lsin(a*60+30),2*lcos(a*60+30))
            }
        break
        case 385:
            for(let a=0,la=6;a<la;a++){
                layer.fill([255,255,255,0,0,150][a],[0,150,255,255,150,0][a],[0,0,0,50,255,200][a],fade)
                layer.quad(0,0,2*lsin(a*60-30),2*lcos(a*60-30),8*lsin(a*60),8*lcos(a*60),2*lsin(a*60+30),2*lcos(a*60+30))
            }
            layer.fill(225,fade)
            layer.triangle(-1.5,-2.5,1.5,-2.5,0,-5)
            layer.triangle(-1.5,2.5,1.5,2.5,0,5)
            layer.triangle(-2.5,-1.5,-2.5,1.5,-5,0)
            layer.triangle(2.5,-1.5,2.5,1.5,5,0)
        break
        case 386:
            layer.fill(255,50,50,fade)
            layer.rect(-1,-2.5,4,4)
            layer.arc(1,-2.5,6,4,-90,90)
            layer.rect(1,2.5,4,4)
            layer.arc(-1,2.5,6,4,90,270)
            layer.ellipse(-8,0,3,3)
        break
        case 387:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,8)
            layer.fill(200,0,0,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
        break
        case 388:
            layer.fill(140,120,160,fade)
            layer.stroke(120,100,140,fade)
            layer.strokeWeight(1)
            regPoly(layer,0,0,8,3.5,3.5,0)
            layer.noStroke()
            layer.fill(0,150,255,fade)
            layer.quad(0,0,-3,-4.5,0,6,3,-4.5)
        break
        case 389:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.fill(80,fade)
            layer.triangle(0,-1.5,0,1.5,6,0)
        break
        case 390:
            layer.fill(255,150,150,fade)
            regStar(layer,0,0,8,7.5,7.5,3,3,0)
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(225,0,225,fade)
            layer.quad(-2,0,0,-2,-2,-4,-4,-2)
            layer.quad(2,0,0,2,2,4,4,2)
        break
        case 391:
            for(let a=0,la=6;a<la;a++){
                layer.fill([255,255,255,0,0,150][a],[0,150,255,255,150,0][a],[0,0,0,50,255,200][a],fade)
                layer.quad(0,0,2*lsin(a*60-30),2*lcos(a*60-30),8*lsin(a*60),8*lcos(a*60),2*lsin(a*60+30),2*lcos(a*60+30))
            }
            layer.fill(200,fade)
            layer.triangle(0,-1.5,0,1.5,6,0)
        break
        case 392:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(75,fade)
            regStar(layer,0,0,6,2,2,6,6,0)
        break
        case 393:
            layer.fill(80,0,120,fade)
            layer.triangle(0,3,-6,3,-3,1)
            layer.triangle(0,3,6,3,3,1)
            layer.triangle(0,3,-1,-3,-2.5,0)
            layer.triangle(0,3,1,-3,2.5,0)
        break
        case 394:
            layer.fill(200,255,255,fade)
            layer.triangle(-0.25,-4,-5.25,0,-0.25,4)
            layer.triangle(0.25,-4,5.25,0,0.25,4)
        break
        case 395:
            layer.fill(200,255,255,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-4,-6,0,-1,4)
            layer.triangle(1,-4,6,0,1,4)
        break
        case 396:
            layer.fill(50,40,50,fade)
            layer.triangle(-1.5,6.5,1.5,6.5,0,8)
            layer.noFill()
            layer.stroke(50,40,50,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,2,2,0)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 397:
            layer.fill(200,255,100,fade)
            layer.triangle(-0.5,4,-0.5,-4,-4,-4)
            layer.triangle(0.5,-4,0.5,4,4,4)
            layer.triangle(0,4.5,-1,6,1,6)
        break
        case 398:
            layer.fill(255,50,50,fade)
            layer.ellipse(0,0,6)
            layer.quad(-4,-3,-6,-2,-6,2,-4,3)
            layer.quad(4,-3,6,-2,6,2,4,3)
        break
        case 399:
            layer.fill(138,141,207,fade)
            layer.rect(-2,0,2,12)
            layer.triangle(-1,-6,-1,-3,8,-4.5)
            layer.fill(200,0,0,fade)
            layer.quad(1,2,4,-1,7,2,4,5)
        break
        case 400:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,6)
            layer.rotate(-36)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-1.8,-1.8,1.8,-1.8,0,-6)
                layer.rotate(36)
            }
            layer.rotate(-72)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-4,-2,2,2,2)
        break
        case 401:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,6)
            layer.rotate(-36)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-1.8,-1.8,1.8,-1.8,0,-6)
                layer.rotate(36)
            }
            layer.rotate(-72)
            layer.fill(255,100,100,fade)
            layer.quad(-3,0,0,-3,3,0,0,3)
        break
        case 402:
            layer.fill(255,50,50,fade)
            layer.quad(-1,0,-3,-2,-1,-8,1,-2)
            layer.quad(1,0,3,2,1,8,-1,2)
            layer.fill(60,fade)
            layer.rect(0,0,6,2)
            layer.rect(0,-2.5,4,2)
            layer.rect(0,2.5,4,2)
        break
        case 403:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(180,200,220,fade)
            regPoly(layer,0,0,6,1.5,6,0)
            regPoly(layer,-4,0,6,1,4,0)
            regPoly(layer,4,0,6,1,4,0)
        break
        case 404:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.strokeWeight(1)
            layer.stroke(50,200,50,fade)
            layer.line(-5,3,5,3)
            layer.stroke(200,50,50,fade)
            layer.line(-5,0,5,0)
            layer.stroke(50,50,200,fade)
            layer.line(-5,-3,5,-3)
        break
        case 405:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,-0.5,-4,0.5,-5,0)
            layer.triangle(4,-0.5,4,0.5,5,0)
        break
        case 406:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,8)
            layer.line(-2*constants.sqrt2,2*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
        break
        case 407:
            layer.fill(255,50,50,fade)
            layer.quad(-2,3,-4,1,-2,-5,0,1)
            layer.fill(50,200,50,fade)
            layer.triangle(1,-1.5,1,1.5,6,0)
        break
        case 408:
            layer.fill(150,0,200,fade)
            layer.quad(-5,-0.5,5,-0.5,2.5,-2.5*constants.sqrt3,-2.5,-2.5*constants.sqrt3)
            layer.quad(-5,0.5,5,0.5,2.5,2.5*constants.sqrt3,-2.5,2.5*constants.sqrt3)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,-1,-5,-1,-4.5,1)
            layer.triangle(4,-1,5,-1,4.5,1)
        break
        case 409:
            layer.fill(150,0,200,fade)
            layer.quad(-5,-0.5,5,-0.5,2.5,-2.5*constants.sqrt3,-2.5,-2.5*constants.sqrt3)
            layer.quad(-5,0.5,5,0.5,2.5,2.5*constants.sqrt3,-2.5,2.5*constants.sqrt3)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,8)
            layer.line(-2*constants.sqrt2,2*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
        break
        case 410:
            layer.fill(75,150,75,fade)
            layer.rect(-3,2,3,4)
            layer.triangle(-6,0,0,0,-3,-4.5)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(2,0,4.5,6,1)
        break
        case 411:
            layer.strokeWeight(1)
            layer.stroke(50,200,50,fade)
            layer.line(-5,3,5,3)
            layer.stroke(200,50,50,fade)
            layer.line(-5,0,5,0)
            layer.stroke(50,50,200,fade)
            layer.line(-5,-3,5,-3)
            layer.noStroke()
            layer.fill(50,200,50,fade)
            layer.triangle(-2,-1.5,-2,1.5,3,0)
        break
        case 412:
            layer.fill(180,200,220,fade)
            regPoly(layer,0,0,6,1.5,6,0)
            regPoly(layer,-4,0,6,1,4,0)
            regPoly(layer,4,0,6,1,4,0)
            layer.fill(50,200,50,fade)
            layer.triangle(-2,-1.5,-2,1.5,3,0)
        break
        case 413:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(60,fade)
            layer.rect(-1,1,4)
            layer.rect(-1,-1,1.5)
            layer.rect(1,1,1.5)
        break
        case 414:
            layer.strokeWeight(1)
            layer.stroke(50,200,50,fade)
            layer.line(-5,3,5,3)
            layer.stroke(200,50,50,fade)
            layer.line(-5,0,5,0)
            layer.stroke(50,50,200,fade)
            layer.line(-5,-3,5,-3)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,-0.5,-4,0.5,-5,0)
            layer.triangle(4,-0.5,4,0.5,5,0)
        break
        case 415:
            layer.fill(140,120,160,fade)
            layer.stroke(120,100,140,fade)
            layer.strokeWeight(0.8)
            regPoly(layer,0,0,6.4,2.8,2.8,0)
            layer.noFill()
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
        break
        case 416:
            layer.fill(140,120,160,fade)
            layer.stroke(120,100,140,fade)
            layer.strokeWeight(1)
            regPoly(layer,0,0,8,3.5,3.5,0)
            layer.noStroke()
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
        break
        case 417:
            layer.fill(140,120,160,fade)
            layer.stroke(120,100,140,fade)
            layer.strokeWeight(1)
            regPoly(layer,0,0,8,3.5,3.5,0)
            layer.noStroke()
            layer.fill(200,fade)
            layer.triangle(0,-1.5,0,1.5,6,0)
        break
        case 418:
            layer.fill(140,120,160,fade)
            layer.stroke(120,100,140,fade)
            layer.strokeWeight(1)
            regPoly(layer,0,0,8,3.5,3.5,0)
            layer.noStroke()
            layer.fill(255,225,75,fade)
            layer.triangle(-2,4,2,4,0,-8)
            layer.quad(-3,-3,-5,-2,-5,2,-3,3)
            layer.quad(3,-3,5,-2,5,2,3,3)
        break
        case 419:
            layer.fill(140,120,160,fade)
            layer.stroke(120,100,140,fade)
            layer.strokeWeight(1)
            regPoly(layer,0,0,8,3.5,3.5,0)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 420:
            layer.fill(140,120,160,fade)
            layer.stroke(120,100,140,fade)
            layer.strokeWeight(1)
            regPoly(layer,0,0,8,3.5,3.5,0)
            layer.noStroke()
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 421:
            layer.fill(100,fade)
            layer.rect(-4,1,2,6)
            layer.rect(2,-1,10,2)
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 422:
            layer.fill(100,fade)
            layer.rect(-4,1,2,6)
            layer.rect(2,-1,10,2)
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
        break
        case 423:
            layer.fill(0,fade)
            layer.stroke(255,fade)
            layer.strokeWeight(1)
            layer.triangle(-3,-2.5,-3,2.5,5,0)
        break
        case 424:
            layer.fill(150,175,200,fade)
            layer.triangle(-5,-3,5,-3,0,-6)
            layer.arc(0,-3,10,16,0,180)
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
            layer.noStroke()
        break
        case 425:
            layer.fill(0,fade)
            layer.stroke(255,fade)
            layer.strokeWeight(1)
            layer.triangle(-4,-3.5,-4,-1,4,-2.25)
            layer.triangle(4,3.5,4,1,-4,2.25)
        break
        case 426:
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.triangle(-3.5,-3,-4.5,0,-5.5,-3)
            layer.triangle(-6,-3,-5,0,-7,0)
            layer.triangle(3.5,-3,4.5,0,5.5,-3)
            layer.triangle(6,-3,5,0,7,0)
        break
        case 427:
            for(let a=0,la=6;a<la;a++){
                layer.fill([255,255,255,0,0,150][a],[0,150,255,255,150,0][a],[0,0,0,50,255,200][a],fade)
                layer.quad(0,0,2*lsin(a*60-30),2*lcos(a*60-30),8*lsin(a*60),8*lcos(a*60),2*lsin(a*60+30),2*lcos(a*60+30))
            }
            layer.fill(225,fade)
            layer.triangle(-3,3,3,3,0,-6)
        break
        case 428:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,0,-5,3,-1,3)
            layer.triangle(3,0,5,3,1,3)
            layer.triangle(-3,0,-5,-3,-1,-3)
            layer.triangle(3,0,5,-3,1,-3)
            layer.rect(0,-4,10,1)
            layer.rect(0,4,10,1)
            layer.triangle(0,5,1,7,-1,7)
        break
        case 429:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(255,125,0,fade)
            layer.triangle(-2,-2,-2,2,4,0)
            layer.ellipse(-3.5,0,2)
        break
        case 430:
            /*layer.fill(255,50,50,fade)
            layer.triangle(-2,-6,-4,3,0,3)
            layer.ellipse(3,0,4,4)*/
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.fill(125,fade)
            layer.stroke(100,fade)  
            layer.strokeWeight(1)
            layer.rect(0,-0.5,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-1.5,-2,-2.5,0,-1.5,2,-0.5,0)
            layer.quad(1.5,-2,2.5,0,1.5,2,0.5,0)
            layer.ellipse(0,0,1)
        break
        case 431:
            layer.fill(150,175,200,fade)
            layer.triangle(-5,-3,5,-3,0,-6)
            layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)  
            layer.strokeWeight(1)
            layer.rect(0,-0.5,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-1.5,-2,-2.5,0,-1.5,2,-0.5,0)
            layer.quad(1.5,-2,2.5,0,1.5,2,0.5,0)
            layer.ellipse(0,0,1)
        break
        case 432:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,7,7,4.2,4.2,0)
            layer.fill(150,175,200,fade)
			layer.triangle(-4,-2.4,4,-2.4,0,-4.8)
			layer.arc(0,-2.4,8,12.8,0,180)
        break
        case 433:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,7,7,4.2,4.2,0)
            layer.fill(150,175,200,fade)
			layer.triangle(-1,-2.4,3,-2.4,-1,-4.8)
			layer.arc(-1,-2.4,8,12.8,0,90)
        break
        case 434:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(150,0,0,fade)
            regStar(layer,0,-1,8,6,6,3.6,3.6,0)
            layer.ellipse(0,7.5,4,4)
        break
        case 435:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,8)
            layer.line(-2*constants.sqrt2,2*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
            layer.noStroke()
            layer.fill(100,255,100,fade)
            layer.quad(0,4,-1,5,0,6,1,5)
            layer.fill(200,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 436:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.noFill()
            layer.stroke(150,200,255,fade)
            layer.strokeWeight(1)
            layer.bezier(-5,0,-3,-3.5,3,-3.5,5,0)
            layer.bezier(-5,0,-3,3.5,3,3.5,5,0)
            layer.strokeWeight(3)
            layer.point(0,0)
        break
        case 437:
            layer.fill(255,175,0,fade)
            layer.quad(-6,-6,2,-2,6,6,-2,2)
            layer.quad(-2,-2,6,-6,2,2,-6,6)
            layer.fill(255,75,0,fade)
            layer.quad(-5,-5,1,-1,5,5,-1,1)
            layer.quad(-1,-1,5,-5,1,1,-5,5)
            layer.ellipse(0,6,2)
            layer.fill(200,255,255,fade)
            layer.quad(0,-4,-2,0,0,4,2,0)
        break
        case 438:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.fill(255,255,50,fade)
            layer.quad(-3,-1,-1,-3,3,1,1,3)
        break
        case 439:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(200,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.triangle(-1.5,-5.5,1.5,-5.5,0,-7.5)
            layer.fill(225,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
        break
        case 440:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(150,0,0,fade)
            layer.noStroke()
            regStar(layer,0,0,8,3,3,1.8,1.8,0)
        break
        case 441:
            layer.fill(150,0,200,fade)
            layer.triangle(-1.5,5,1.5,5,0,6.5)
            layer.noFill()
            layer.stroke(150,0,200,fade)
            layer.strokeWeight(0.5)
            regPoly(layer,0,0,6,4,4,30)
            layer.line(-10/3,-2/3*constants.sqrt3,10/3,-2/3*constants.sqrt3)
            layer.line(-10/3,2/3*constants.sqrt3,10/3,2/3*constants.sqrt3)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(200,255,255,fade)
            layer.noStroke()
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
        break
        case 442:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(-3.5,0,4.5,6,1)
            layer.rect(3.5,0,4.5,6,1)
            layer.noStroke()
            layer.fill(40,fade)
            layer.ellipse(3.5,-2,1.2)
            layer.ellipse(3.5,0,1.2)
            layer.ellipse(3.5,2,1.2)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(-3.5,0,8)
            layer.line(-3.5-2*constants.sqrt2,2*constants.sqrt2,-3.5+2*constants.sqrt2,-2*constants.sqrt2)
        break
        case 443:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,8)
            layer.line(-2*constants.sqrt2,2*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
            layer.noStroke()
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 444:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.rect(6.5,-3,1,4)
            layer.rect(6.5,3,1,4)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 445:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,3,3,3,0,-6)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,8)
            layer.line(-2*constants.sqrt2,2*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
            layer.stroke(240,240,200,fade)
            layer.strokeWeight(0.2)
            layer.rect(0,0,10)
            layer.quad(0,-7,-7,0,0,7,7,0)
        break
        case 446:
            layer.fill(60,20,80,fade)
            layer.ellipse(0,0,10)
            layer.triangle(5.5,-1,5.5,1,7,0)
            layer.stroke(180,100,220,fade)
            layer.strokeWeight(1)
            layer.point(0,0)
            for(let a=0,la=5;a<la;a++){
                layer.point(lsin(a*72)*4,lcos(a*72)*4)
            }
            layer.strokeWeight(0.5)
            for(let a=0,la=5;a<la;a++){
                layer.line(0,0,lsin(a*72)*4,lcos(a*72)*4)
                layer.line(lsin(a*72+72)*4,lcos(a*72+72)*4,lsin(a*72)*4,lcos(a*72)*4)
            }
        break
        case 447:
            layer.fill(140,120,160,fade)
            layer.stroke(120,100,140,fade)
            layer.strokeWeight(1)
            regPoly(layer,-1,-1,8,3.5,3.5,0)
            regPoly(layer,1,1,8,3.5,3.5,0)
            layer.fill(255,255,50,fade)
            layer.noStroke()
            layer.quad(-3,-1,-1,-3,3,1,1,3)
        break
        case 448:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.noFill()
            layer.stroke(255,100,255,fade)
            layer.strokeWeight(1)
            layer.arc(0,0,5,5,0,315)
            layer.ellipse(0,0,2,2)
            layer.line(1,0,2.5,0)
        break
        case 449:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
        break
        case 450:
            layer.fill(80,100,120,fade)
            layer.rect(-1,0,8,6)
            layer.arc(3,0,6,6,-90,90)
            layer.fill(200,fade)
            layer.triangle(-3,-1.5,-3,1.5,6,0)
        break
        case 451:
            layer.fill(150,255,225,fade)
            layer.stroke(100,255,225,fade)
            layer.strokeWeight(2)
            layer.rect(-2,-2,4,4)
            layer.arc(0,0,8,8,-90,180)
            layer.noStroke()
            layer.fill(255,125,0,fade)
            layer.triangle(-1,-2,0.5,2,-2.5,2)
            layer.triangle(1,2,-0.5,-2,2.5,-2)
        break
        case 452:
            layer.fill(150,fade)
            layer.triangle(0,0,-6,0,0,-6)
            layer.triangle(0,0,6,0,0,6)
            layer.fill(125,fade)
            layer.triangle(0,0,-6,0,0,6)
            layer.triangle(0,0,6,0,0,-6)
            layer.fill(80,fade)
            layer.triangle(-3,-1.5,-3,1.5,6,0)
        break
        case 453:
            layer.fill(255,50,50,fade)
            layer.triangle(0,0,-4,-4,-4,4)
            layer.triangle(0,-1,-2,-3,0,-5)
            layer.triangle(0,1,-2,3,0,5)
            layer.triangle(1,-2,1,2,3,0)
            layer.triangle(4,-2,4,2,6,0)
        break
        case 454:
            layer.stroke(240,240,40,fade)
            layer.strokeWeight(1.5)
            layer.strokeCap(SQUARE)
            layer.arc(0.25,-0.25,7.5,7.5,-135,45)
            layer.arc(-0.25,0.25,7.5,7.5,45,225)
            layer.strokeCap(ROUND)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,-1,-5,-1,-4.5,1)
            layer.triangle(4,-1,5,-1,4.5,1)
        break
        case 455:
            layer.fill(50,200,255,fade)
            layer.ellipse(0,0,9)
            layer.triangle(-1,-5,1,-5,0,-6.5)
            layer.triangle(-1,5,1,5,0,6.5)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,-1,-5,-1,-4.5,1)
            layer.triangle(4,-1,5,-1,4.5,1)
        break
        case 456:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(200,255,255,fade)
            layer.noStroke()
            layer.triangle(-2,-2,2,-2,0,3)
            layer.noStroke()
            layer.fill(75,fade)
            layer.rect(-5,0,2)
        break
        case 457:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,-1,-5,-1,-4.5,1)
            layer.triangle(4,-1,5,-1,4.5,1)
        break
        case 458:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,10,10,-165,-105)
            layer.arc(0,0,10,10,-75,-15)
            layer.arc(0,0,10,10,15,75)
            layer.arc(0,0,10,10,105,165)
        break
        case 459:
            layer.fill(200,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(225,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,10,10,-165,-105)
            layer.arc(0,0,10,10,-75,-15)
            layer.arc(0,0,10,10,15,75)
            layer.arc(0,0,10,10,105,165)
        break
        case 460:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-2,-4,2,-4)
            layer.triangle(0,-3.5,-2,-1.5,2,-1.5)
            layer.quad(0,-1,3,2,0,5,-3,2)
        break
        case 461:
            layer.stroke(225,75,25,fade)
            layer.strokeWeight(1.5)
            layer.point(0,0)
            layer.ellipse(0,0,6,6)
            layer.line(0,-3,0,-5)
            layer.line(-3,0,-5,0)
            layer.line(0,3,0,5)
            layer.line(3,0,5,0)
        break
        case 462:
            layer.fill(0,150,255,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.rect(-3,2,3,3)
            layer.quad(-4.5,-2,-3,-0.5,-1.5,-2,-3,-3.5)
        break
        case 463:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,5,5,3,3,0)
            layer.stroke(225,75,25,fade)
            layer.strokeWeight(1.5)
            layer.point(0,0)
            layer.ellipse(0,0,6,6)
            layer.line(0,-3,0,-5)
            layer.line(-3,0,-5,0)
            layer.line(0,3,0,5)
            layer.line(3,0,5,0)
            layer.noStroke()
            layer.fill(255,125,25,fade)
            layer.ellipse(4,4,3)
        break
        case 464:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(125,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 465:
            layer.fill(50,200,255,fade)
            layer.ellipse(0,0,9)
            layer.triangle(-1,-5,1,-5,0,-6.5)
            layer.triangle(-1,5,1,5,0,6.5)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,1,-5,1,-4.5,-1)
            layer.triangle(4,1,5,1,4.5,-1)
            layer.ellipse(-4,4,2)
        break
        case 466:
            layer.fill(50,200,255,fade)
            layer.ellipse(0,0,8)
            layer.triangle(-1,-5,1,-5,0,-6.5)
            layer.triangle(-1,5,1,5,0,6.5)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,1,-5,1,-4.5,-1)
            layer.triangle(4,1,5,1,4.5,-1)
            layer.ellipse(-4,4,2)
            layer.triangle(3,5,5,5,4,2.5)
        break
        case 467:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.strokeWeight(0.8)
            layer.rect(-4.5,0,2.25,3,0.5)
            layer.rect(4.5,0,2.25,3,0.5)
            layer.noStroke()
            layer.fill(200,100,200,fade)
            layer.rect(-1.8,0,3.6,2.4)
            layer.triangle(0,-3.6,0,3.6,4.8,0)
        break
        case 468:
            layer.fill(255,125,0,fade)
            layer.rect(-1.5,-1.5,7,7)
            layer.fill(255,255,0,fade)
            layer.rect(0,0,7,7)
            layer.triangle(0,6,-1,8,1,8)
            layer.fill(125,255,0,fade)
            layer.rect(1.5,1.5,7,7)
        break
        case 469:
            layer.fill(150,0,200,fade)
            layer.quad(-5,-0.5,5,-0.5,2.5,-2.5*constants.sqrt3,-2.5,-2.5*constants.sqrt3)
            layer.quad(-5,0.5,5,0.5,2.5,2.5*constants.sqrt3,-2.5,2.5*constants.sqrt3)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
        break
        case 470:
            for(let a=0,la=4;a<la;a++){
                layer.fill(a*50,0,a*50,fade)
                regStar(layer,0,0,8,6-a,6-a,3.6-a*0.6,3.6-a*0.6,0)
            }
            layer.fill(255,125,125,fade)
            layer.triangle(6,0,-3,-2,-3,2)
            layer.fill(255,50,50,fade)
            regStar(layer,0,0,8,4,4,2.4,2.4,0)
            layer.ellipse(0,8.5,4,4)
        break
        case 471:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(150,175,200,fade)
			layer.triangle(-4,-2.4,4,-2.4,0,-4.8)
			layer.arc(0,-2.4,8,12.8,0,180)
            layer.ellipse(0,8.5,4,4)
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.75)
            layer.noFill()
            layer.ellipse(0,0,12,12)
            layer.line(-3*constants.sqrt2,3*constants.sqrt2,3*constants.sqrt2,-3*constants.sqrt2)
        break
        case 472:
            layer.fill(200,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
            layer.ellipse(0,6,3,3)
        break
        case 473:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.fill(240,100,80,fade)
            layer.triangle(4,-6,1,3,7,3)
        break
        case 474:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-2,-4,2,-4)
            layer.triangle(0,-3.5,-2,-1.5,2,-1.5)
            layer.quad(0,-1,3,2,0,5,-3,2)
        break
        case 475:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,8)
            layer.line(-2*constants.sqrt2,2*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 476:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
        break
        case 477:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
            layer.triangle(0,4,-1,5.5,1,5.5)
        break
        case 478:
            layer.stroke(255,75,75,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.fill(200,0,0,fade)
            layer.noStroke()
            layer.ellipse(0,0,3)
            layer.ellipse(-4.5,0,3)
            layer.ellipse(4.5,0,3)
        break
        case 479:
            displayMtgManaSymbol(layer,0,0,-1,0,0.4,fade,2,[1])
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(40,fade)
            layer.ellipse(0,-4,1.2)
            layer.ellipse(0,-2,1.2)
            layer.ellipse(0,0,1.2)
            layer.ellipse(0,2,1.2)
            layer.ellipse(0,4,1.2)
        break
        case 480:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(40,fade)
            layer.ellipse(0,-4,1.2)
            layer.ellipse(0,-2,1.2)
            layer.ellipse(0,0,1.2)
            layer.ellipse(0,2,1.2)
            layer.ellipse(0,4,1.2)
        break
        case 481:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(-3.5,0,4.5,6,1)
            layer.rect(3.5,0,4.5,6,1)
            layer.noStroke()
            layer.fill(255,255,150,fade)
            regStar(layer,-3.5,0,10,0.5,0.5,3.5,3.5,0)
        break
        case 482:
            layer.fill(150,0,200,fade)
            layer.quad(-5,-0.5,5,-0.5,2.5,-2.5*constants.sqrt3,-2.5,-2.5*constants.sqrt3)
            layer.quad(-5,0.5,5,0.5,2.5,2.5*constants.sqrt3,-2.5,2.5*constants.sqrt3)
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 483:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 484:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
        break
        case 485:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
            layer.fill(200,50,0,fade)
            layer.triangle(0,4,-2,-2,2,-2)
        break
        case 486:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(200,255,255,fade)
            layer.noStroke()
            layer.triangle(-2,2,2,2,0,-3)
            layer.noStroke()
            layer.fill(75,fade)
            layer.rect(-5,0,2)
        break
        case 487:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(255,125,0,fade)
            layer.triangle(-2,-2,-2,2,4,0)
            layer.triangle(-2.5,0,-4,-1,-4,1)
        break
        case 488:
            layer.scale(0.8)
            layer.fill(255,100,150,fade)
            layer.stroke(255,125,175,fade)
            layer.strokeWeight(1.2)
            layer.strokeJoin(ROUND)
            regStarGear(layer,0,0,6,2,5.6,5.6,7.2,7.2,30)  
            layer.strokeJoin(MITER)
            layer.noStroke()
            layer.fill(255,150,200,fade)
            layer.ellipse(0,0,4.8)
            for(let a=0,la=3;a<la;a++){
                layer.quad(-1.2,-3.4,1.2,-3.4,0.4,-4.8,-0.4,-4.8)
                layer.rotate(120)
            }
            layer.scale(1.25)
            layer.fill(200,fade)
            layer.triangle(0,-1.5,0,1.5,6,0)
        break
        case 489:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(40,120,40,fade)
            layer.ellipse(-1.2,0,1.6)
            layer.fill(40,fade)
            layer.ellipse(1,-2,1.2)
            layer.ellipse(1,0,1.2)
            layer.ellipse(1,2,1.2)
        break
        case 490:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(-3.5,0,4.5,6,1)
            layer.rect(3.5,0,4.5,6,1)
            layer.noStroke()
            layer.fill(40,120,40,fade)
            layer.ellipse(-4.7,0,1.6)
            layer.fill(40,fade)
            layer.ellipse(-2.5,-2,1.2)
            layer.ellipse(-2.5,0,1.2)
            layer.ellipse(-2.5,2,1.2)
        break
        case 491:
            layer.fill(150,0,0,fade)
            layer.beginShape()
            for(let a=0,la=16;a<la;a++){
                layer.vertex(sin(a/la*360)*(6-a%2*3.6),cos(a/la*360)*(6-a%2*3.6))
            }
            layer.endShape()
            layer.triangle(0,6.5,-1,9.5,1,9.5)
            layer.rect(0,10.5,2,0.5)
        break
        case 492:
            layer.scale(0.8)
            layer.fill(255,100,150,fade)
            layer.stroke(255,125,175,fade)
            layer.strokeWeight(1.2)
            layer.strokeJoin(ROUND)
            regStarGear(layer,0,0,6,2,5.6,5.6,7.2,7.2,30)  
            layer.strokeJoin(MITER)
            layer.noStroke()
            layer.fill(255,150,200,fade)
            layer.ellipse(0,0,4.8)
            for(let a=0,la=3;a<la;a++){
                layer.quad(-1.2,-3.4,1.2,-3.4,0.4,-4.8,-0.4,-4.8)
                layer.rotate(120)
            }
            layer.scale(1.25)
            layer.stroke(255,175,225,fade)
            layer.strokeWeight(1)
            for(let a=0,la=12;a<la;a++){
                layer.line(lsin(a*30)*3,lcos(a*30)*3,lsin(a*30)*6,lcos(a*30)*6)
            }
        break
        case 493:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(50,200,255,fade)
            layer.triangle(-2,4,2,4,0,7)
            layer.fill(100,255,150,fade)
            layer.triangle(-2,6,2,6,0,9)
        break
        case 494:
            layer.fill(150,fade)
            layer.triangle(0,0,-6,0,0,-6)
            layer.triangle(0,0,6,0,0,6)
            layer.fill(125,fade)
            layer.triangle(0,0,-6,0,0,6)
            layer.triangle(0,0,6,0,0,-6)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,1,-5,1,-4.5,-1)
            layer.triangle(4,1,5,1,4.5,-1)
        break
        case 495:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(225,fade)
            layer.rect(0,0,7.5,7.5,1.5)
            layer.fill(40,fade)
            layer.ellipse(-2.25,0,1.5)
            layer.ellipse(-2.25,-2.25,1.5)
            layer.ellipse(-2.25,2.25,1.5)
            layer.ellipse(2.25,0,1.5)
            layer.ellipse(2.25,-2.25,1.5)
            layer.ellipse(2.25,2.25,1.5)
        break
        case 496:
            layer.stroke(150,255,100,fade)
            layer.strokeWeight(1)
            layer.bezier(-5,0,-3,-3.5,3,-3.5,5,0)
            layer.bezier(-5,0,-3,3.5,3,3.5,5,0)
            layer.strokeWeight(3)
            layer.point(0,0)
            layer.fill(150,255,100,fade)
            layer.noStroke()
            layer.triangle(0,3.5,-1,5,1,5)
        break
        case 497:
            layer.fill(150,200,100,fade)
            layer.stroke(125,175,75,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,150)
            layer.ellipse(0,0,4)
            layer.quad(0.6,-0.6,-3.6,-3.6,-0.6,0.6,3.6,3.6)
            layer.fill(150,200,100,fade)
            layer.noStroke()
            layer.triangle(0,4,-1,5.5,1,5.5)
        break
        case 498:
            layer.fill(150,200,100,fade)
            layer.stroke(125,175,75,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,150)
            layer.ellipse(0,0,4)
            layer.quad(0.6,-0.6,-3.6,-3.6,-0.6,0.6,3.6,3.6)
            layer.fill(150,200,100,fade)
            layer.noStroke()
            layer.triangle(0,4,-1,5.5,1,5.5)
            layer.triangle(0,6,-1,7.5,1,7.5)
        break
        case 499:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.noFill()
            layer.stroke(150,200,255,fade)
            layer.strokeWeight(1)
            layer.bezier(-5,0,-3,-3.5,3,-3.5,5,0)
            layer.bezier(-5,0,-3,3.5,3,3.5,5,0)
            layer.strokeWeight(3)
            layer.point(0,0)
        break
        case 500:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,6,8,1.5)
            layer.noFill()
            layer.stroke(150,200,255,fade)
            layer.strokeWeight(1)
            layer.bezier(-5,0,-3,-3.5,3,-3.5,5,0)
            layer.bezier(-5,0,-3,3.5,3,3.5,5,0)
            layer.strokeWeight(3)
            layer.point(0,0)
        break
        case 501:
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
        break
        case 502:
            displayMtgManaSymbol(layer,0,0,1,0,0.4,fade,-1,[])
        break
        case 503:
            displayMtgManaSymbol(layer,0,0,2,0,0.4,fade,-1,[])
        break
        case 504:
            displayMtgManaSymbol(layer,0,0,3,0,0.4,fade,-1,[])
        break
        case 505:
            displayMtgManaSymbol(layer,0,0,4,0,0.4,fade,-1,[])
        break
        case 506:
            displayMtgManaSymbol(layer,0,0,5,0,0.4,fade,-1,[])
        break
        case 507:
            displayMtgManaSymbol(layer,0,0,0,0,0.4,fade,-1,[])
        break
        case 508:
            layer.fill(150,0,0,fade)
            layer.beginShape()
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.endShape()
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
        break
        case 509:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(200,255,255,fade)
            layer.triangle(0,0,-2,-2,-2,2)
            layer.triangle(0,0,2,-2,2,2)
        break
        case 510:
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 511:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
        break
        case 512:
            layer.fill(60,fade)
            layer.rect(0,0,4,1.2)
            layer.rect(0,-2,7,1.2)
            layer.rect(0,2,7,1.2)
            layer.rect(0,-4,4,1.2)
            layer.rect(0,4,4,1.2)
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 513:
            layer.fill(60,fade)
            layer.rect(0,0,4,1.2)
            layer.rect(0,-2,7,1.2)
            layer.rect(0,2,7,1.2)
            layer.rect(0,-4,4,1.2)
            layer.rect(0,4,4,1.2)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 514:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(200,fade)
            layer.triangle(-3.5,0,-5,-1,-5,1)
            layer.fill(50,255,255,fade)
            layer.triangle(5,0,3.5,-1,3.5,1)
        break
        case 515:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(200,fade)
            layer.triangle(-3.5,0,-5,-1,-5,1)
            layer.triangle(5,0,3.5,-1,3.5,1)
        break
        case 516:
            for(let a=0,la=10;a<la;a++){
                layer.fill(255,200*a/la,200*a/la,fade)
                layer.arc(0,0,10,10,a*36,a*36+36)
            }
            displayMtgManaSymbol(layer,0,0,6,0,0.3,fade,-1,[])
        break
        case 517:
            layer.fill(225,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-22.5)
            for(let a=0,la=8;a<la;a++){
                layer.triangle(-1,3,1,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(22.5)
            layer.fill(200,fade)
            layer.triangle(0,-1.5,0,1.5,6,0)
        break
        case 518:
            displayMtgManaSymbol(layer,0,0,-1,0,0.4,fade,-1,[])
        break
        case 519:
            layer.fill(150,fade)
            layer.triangle(0,0,-6,0,0,-6)
            layer.triangle(0,0,6,0,0,6)
            layer.fill(125,fade)
            layer.triangle(0,0,-6,0,0,6)
            layer.triangle(0,0,6,0,0,-6)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,-1,-5,-1,-4.5,1)
            layer.triangle(4,-1,5,-1,4.5,1)
        break
        case 520:
            layer.fill(150,fade)
            layer.triangle(0,0,-4,0,0,-4)
            layer.triangle(0,0,4,0,0,4)
            layer.fill(125,fade)
            layer.triangle(0,0,-4,0,0,4)
            layer.triangle(0,0,4,0,0,-4)
            layer.stroke(200,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.rect(0,0,10)
        break
        case 521:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.ellipse(0,-6,4,4)
        break
        case 522:
            layer.fill(0,fade)
            layer.ellipse(0,0,9,9)
            for(let a=0,la=10;a<la;a++){
                layer.rotate(36)
                layer.triangle(-0.5,-4,0.5,-4,0,-6)
            }
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 523:
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
            layer.fill(30,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
        break
        case 524:
            displayMtgManaSymbol(layer,0,0,1,0,0.4,fade,-1,[])
            layer.fill(240,240,120,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
        break
        case 525:
            displayMtgManaSymbol(layer,0,0,2,0,0.4,fade,-1,[])
            layer.fill(60,150,240,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
        break
        case 526:
            displayMtgManaSymbol(layer,0,0,3,0,0.4,fade,-1,[])
            layer.fill(120,30,120,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
        break
        case 527:
            displayMtgManaSymbol(layer,0,0,4,0,0.4,fade,-1,[])
            layer.fill(60,240,60,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
        break
        case 528:
            displayMtgManaSymbol(layer,0,0,5,0,0.4,fade,-1,[])
            layer.fill(240,60,60,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
        break
        case 529:
            displayMtgManaSymbol(layer,0,0,0,0,0.4,fade,-1,[])
            layer.fill(30,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
        break
        case 530:
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
            layer.fill(30,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
            layer.triangle(0,-7.5,-1,-9.5,1,-9.5)
        break
        case 531:
            displayMtgManaSymbol(layer,0,0,1,0,0.4,fade,-1,[])
            layer.fill(240,240,120,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
            layer.triangle(0,-7.5,-1,-9.5,1,-9.5)
        break
        case 532:
            displayMtgManaSymbol(layer,0,0,2,0,0.4,fade,-1,[])
            layer.fill(60,150,240,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
            layer.triangle(0,-7.5,-1,-9.5,1,-9.5)
        break
        case 533:
            displayMtgManaSymbol(layer,0,0,3,0,0.4,fade,-1,[])
            layer.fill(120,30,120,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
            layer.triangle(0,-7.5,-1,-9.5,1,-9.5)
        break
        case 534:
            displayMtgManaSymbol(layer,0,0,4,0,0.4,fade,-1,[])
            layer.fill(60,240,60,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
            layer.triangle(0,-7.5,-1,-9.5,1,-9.5)
        break
        case 535:
            displayMtgManaSymbol(layer,0,0,5,0,0.4,fade,-1,[])
            layer.fill(240,60,60,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
            layer.triangle(0,-7.5,-1,-9.5,1,-9.5)
        break
        case 536:
            displayMtgManaSymbol(layer,0,0,0,0,0.4,fade,-1,[])
            layer.fill(30,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
            layer.triangle(0,-7.5,-1,-9.5,1,-9.5)
        break
        case 537:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
        break
        case 538:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
        break
        case 539:
            displayMtgManaSymbol(layer,0,-3,-1,0,0.4,fade,-1,[])
            displayMtgManaSymbol(layer,0,3,1,0,0.4,fade,-1,[])
        break
        case 540:
            displayMtgManaSymbol(layer,0,-3,-1,0,0.4,fade,-1,[])
            displayMtgManaSymbol(layer,0,3,2,0,0.4,fade,-1,[])
        break
        case 541:
            displayMtgManaSymbol(layer,0,-3,-1,0,0.4,fade,-1,[])
            displayMtgManaSymbol(layer,0,3,3,0,0.4,fade,-1,[])
        break
        case 542:
            displayMtgManaSymbol(layer,0,-3,-1,0,0.4,fade,-1,[])
            displayMtgManaSymbol(layer,0,3,4,0,0.4,fade,-1,[])
        break
        case 543:
            displayMtgManaSymbol(layer,0,-3,-1,0,0.4,fade,-1,[])
            displayMtgManaSymbol(layer,0,3,5,0,0.4,fade,-1,[])
        break
        case 544:
            layer.fill(180,0,0,fade)
            layer.quad(0,5,-0.8,0,0,-5,0.8,0)
            layer.quad(-1,5,-2,0.4,-4,-4,-3,0.6)
            layer.quad(1,5,2,0.4,4,-4,3,0.6)
        break
        case 545:
            layer.fill(150,175,200,fade)
            layer.quad(0,-3,-3,0,0,3,3,0)
            layer.ellipse(-4,-4,3,3)
            layer.ellipse(-4,4,3,3)
            layer.ellipse(4,-4,3,3)
            layer.ellipse(4,4,3,3)
            layer.triangle(-1.5,-4,1.5,-4,0,-6)
            layer.triangle(-1.5,4,1.5,4,0,6)
        break
        case 546:
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.triangle(0,-3.5,-1,-6.5,1,-6.5)
        break
        case 547:
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,10,10,-165,-105)
            layer.arc(0,0,10,10,-75,-15)
            layer.arc(0,0,10,10,15,75)
            layer.arc(0,0,10,10,105,165)
            layer.noStroke()
            layer.fill(0,150,255,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 548:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
            layer.triangle(-1,4.5,1,4.5,0,6)
        break
        case 549:
            layer.fill(200,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
        break
        case 550:
            layer.fill(200,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
            layer.triangle(-1,4.5,1,4.5,0,6)
        break
        case 551:
            layer.fill(255,50,50,fade)
            layer.rect(-1,-2.5,4,4)
            layer.arc(1,-2.5,6,4,-90,90)
            layer.rect(1,2.5,4,4)
            layer.arc(-1,2.5,6,4,90,270)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
        break
        case 552:
            layer.fill(255,50,50,fade)
            layer.rect(-1,-2.5,4,4)
            layer.arc(1,-2.5,6,4,-90,90)
            layer.rect(1,2.5,4,4)
            layer.arc(-1,2.5,6,4,90,270)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
            layer.triangle(-1,4.5,1,4.5,0,6)
        break
        case 553:
            layer.fill(150,0,0,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,6,-1,-6)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
        break
        case 554:
            layer.fill(255,50,50,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(150,0,0,fade)
            layer.arc(0,0,6,6,0,180)
            layer.triangle(-3,0,-2.25,-4,-1.5,0)
            layer.triangle(3,0,2.25,-4,1.5,0)
            layer.triangle(-1.5,0,1.5,0,0,-6)
        break
        case 555:
            layer.fill(255,50,50,fade)
            layer.triangle(-0.25,-4,-4.25,0,-0.25,4)
            layer.triangle(0.25,-4,4.25,0,0.25,4)
            layer.triangle(0,-7,-1.5,-4.5,1.5,-4.5)
        break
        case 556:
            layer.fill(255,50,50,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-4,-5,0,-1,4)
            layer.triangle(1,-4,5,0,1,4)
            layer.triangle(0,-7,-1.5,-4.5,1.5,-4.5)
        break
        case 557:
            layer.fill(255,50,50,fade)
            layer.rect(-0.75,0,1,8)
            layer.rect(0.75,0,1,8)
            layer.triangle(-1.75,-4,-5.75,0,-1.75,4)
            layer.triangle(1.75,-4,5.75,0,1.75,4)
            layer.triangle(0,-7,-1.5,-4.5,1.5,-4.5)
        break
        case 558:
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,1,8)
            layer.rect(-1,0,1,8)
            layer.rect(1.5,0,1,8)
            layer.triangle(-2.5,-4,-6.5,0,-2.5,4)
            layer.triangle(2.5,-4,6.5,0,2.5,4)
            layer.triangle(0,-7,-1.5,-4.5,1.5,-4.5)
        break
        case 559:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.triangle(6.5,-1.5,6.5,1.5,8.5,0)
        break
        case 560:
            layer.fill(150,0,0,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.rect(2.5,0,5,2)
                layer.triangle(8,0,5,-2,5,2)
            }
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
        break
        case 561:
            layer.fill(225,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-22.5)
            for(let a=0,la=8;a<la;a++){
                layer.triangle(-1,3,1,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(22.5)
            layer.triangle(0,6,-1.5,8,1.5,8)
            layer.fill(150,fade)
            layer.ellipse(0,0,5)
        break
        case 562:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.noFill()
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,4,5,5,2,2,0)
        break
        case 563:
            /*layer.fill(255,50,50,fade)
            layer.triangle(-2,-6,-4,3,0,3)
            layer.ellipse(3,0,4,4)*/
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.fill(125,fade)
            layer.stroke(100,fade)  
            layer.strokeWeight(1)
            layer.rect(0,-0.5,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(0,-2,-1,0,0,2,1,0)
            layer.quad(-2.5,-2,-3.5,0,-2.5,2,-1.5,0)
            layer.quad(2.5,-2,3.5,0,2.5,2,1.5,0)
        break
        case 564:
            layer.fill(150,175,200,fade)
            layer.triangle(-5,-3,5,-3,0,-6)
            layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)  
            layer.strokeWeight(1)
            layer.rect(0,-0.5,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(0,-2,-1,0,0,2,1,0)
            layer.quad(-2.5,-2,-3.5,0,-2.5,2,-1.5,0)
            layer.quad(2.5,-2,3.5,0,2.5,2,1.5,0)
        break
        case 565:
            layer.stroke(60,fade)
            layer.strokeWeight(0.5)
            layer.rect(-2,-2,3,3)
            layer.rect(2,-2,3,3)
            layer.rect(-2,2,3,3)
            layer.rect(2,2,3,3)
            layer.rect(0,0,9,9)
            displayMtgManaSymbol(layer,0,0,0,0,0.4,fade,-1,[])
        break
        case 566:
            layer.fill(60,fade)
            layer.triangle(-0.25,-4,-5.25,0,-0.25,4)
            layer.triangle(0.25,-4,5.25,0,0.25,4)
            displayMtgManaSymbol(layer,0,0,6,0,0.3,fade,-1,[])
        break
        case 567:
            layer.fill(60,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-4,-6,0,-1,4)
            layer.triangle(1,-4,6,0,1,4)
            displayMtgManaSymbol(layer,0,0,6,0,0.3,fade,-1,[])
        break
        case 568:
            layer.fill(60,fade)
            layer.triangle(-0.25,-4,-5.25,0,-0.25,4)
            layer.triangle(0.25,-4,5.25,0,0.25,4)
            displayMtgManaSymbol(layer,0,0,1,0,0.3,fade,-1,[])
        break
        case 569:
            layer.fill(60,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-4,-6,0,-1,4)
            layer.triangle(1,-4,6,0,1,4)
            displayMtgManaSymbol(layer,0,0,1,0,0.3,fade,-1,[])
        break
        case 570:
            layer.fill(60,fade)
            layer.triangle(-0.25,-4,-5.25,0,-0.25,4)
            layer.triangle(0.25,-4,5.25,0,0.25,4)
            displayMtgManaSymbol(layer,0,0,2,0,0.3,fade,-1,[])
        break
        case 571:
            layer.fill(60,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-4,-6,0,-1,4)
            layer.triangle(1,-4,6,0,1,4)
            displayMtgManaSymbol(layer,0,0,2,0,0.3,fade,-1,[])
        break
        case 572:
            layer.fill(60,fade)
            layer.triangle(-0.25,-4,-5.25,0,-0.25,4)
            layer.triangle(0.25,-4,5.25,0,0.25,4)
            displayMtgManaSymbol(layer,0,0,3,0,0.3,fade,-1,[])
        break
        case 573:
            layer.fill(60,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-4,-6,0,-1,4)
            layer.triangle(1,-4,6,0,1,4)
            displayMtgManaSymbol(layer,0,0,3,0,0.3,fade,-1,[])
        break
        case 574:
            layer.fill(60,fade)
            layer.triangle(-0.25,-4,-5.25,0,-0.25,4)
            layer.triangle(0.25,-4,5.25,0,0.25,4)
            displayMtgManaSymbol(layer,0,0,4,0,0.3,fade,-1,[])
        break
        case 575:
            layer.fill(60,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-4,-6,0,-1,4)
            layer.triangle(1,-4,6,0,1,4)
            displayMtgManaSymbol(layer,0,0,4,0,0.3,fade,-1,[])
        break
        case 576:
            layer.fill(60,fade)
            layer.triangle(-0.25,-4,-5.25,0,-0.25,4)
            layer.triangle(0.25,-4,5.25,0,0.25,4)
            displayMtgManaSymbol(layer,0,0,5,0,0.3,fade,-1,[])
        break
        case 577:
            layer.fill(60,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-4,-6,0,-1,4)
            layer.triangle(1,-4,6,0,1,4)
            displayMtgManaSymbol(layer,0,0,5,0,0.3,fade,-1,[])
        break
        case 578:
            layer.fill(60,fade)
            layer.triangle(-0.25,-4,-5.25,0,-0.25,4)
            layer.triangle(0.25,-4,5.25,0,0.25,4)
            displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
        break
        case 579:
            layer.fill(60,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-4,-6,0,-1,4)
            layer.triangle(1,-4,6,0,1,4)
            displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
        break
        case 580:
            displayMtgManaSymbol(layer,0,0,6,0,0.3,fade,-1,[])
            layer.noFill()
            layer.stroke(150,200,255,fade)
            layer.strokeWeight(1)
            layer.bezier(-5,0,-3,-3.5,3,-3.5,5,0)
            layer.bezier(-5,0,-3,3.5,3,3.5,5,0)
            layer.strokeWeight(3)
            layer.point(0,0)
        break
        case 581:
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,2,[1])
        break
        case 582:
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,2,[1])
            layer.fill(40,fade)
            layer.triangle(0,-7,-1,-9,1,-9)
        break
        case 583:
            layer.fill(0,150,255,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,-2,3,3)
            layer.quad(-4.5,0,-3,1.5,-1.5,0,-3,-1.5)
        break
        case 584:
            displayMtgManaSymbol(layer,0,0,4,0,0.3,fade,-1,[])
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,10,10,-165,-105)
            layer.arc(0,0,10,10,-75,-15)
            layer.arc(0,0,10,10,15,75)
            layer.arc(0,0,10,10,105,165)
        break
        case 585:
            layer.fill(150,175,200,fade)
            layer.quad(-1,0,-3,-2,-1,-8,1,-2)
            layer.quad(1,0,3,2,1,8,-1,2)
            layer.fill(60,fade)
            layer.rect(0,0,6,2)
            layer.rect(0,-2.5,4,2)
            layer.rect(0,2.5,4,2)
        break
        case 586:
            displayMtgManaSymbol(layer,0,0,-1,0,0.4,fade,2,[1])
            layer.fill(200,fade)
            layer.triangle(0,-1.5,0,1.5,6,0)
        break
        case 587:
            layer.fill(75,fade)
            layer.triangle(-6,0,-2,0,-4,2)
            layer.triangle(6,0,2,0,4,-2)
            layer.stroke(75,fade)
            layer.noFill()
            layer.strokeWeight(2)
            layer.strokeCap(SQUARE)
            layer.arc(0,0,8,8,-180,-45)
            layer.arc(0,0,8,8,0,135)
            layer.strokeCap(ROUND)
            layer.noStroke()
            displayMtgManaSymbol(layer,0,0,6,0,0.3,fade,-1,[])
        break
        case 588:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            displayMtgManaSymbol(layer,0,0,6,0,0.3,fade,-1,[])
        break
        case 589:
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
            layer.fill(125,fade)
            layer.stroke(100,fade)  
            layer.strokeWeight(1)
            layer.rect(0,-0.5,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-1.5,-2,-2.5,0,-1.5,2,-0.5,0)
            layer.quad(1.5,-2,2.5,0,1.5,2,0.5,0)
            layer.ellipse(0,0,1)
        break
        case 590:
            layer.fill(255,fade)
            layer.arc(0,0,10,10,-180,0)
            layer.fill(89,84,89,fade)
            layer.arc(0,0,10,10,0,180)
            layer.ellipse(2.5,0,5)
            layer.fill(255,fade)
            layer.ellipse(-2.5,0,5)
            layer.ellipse(2.5,0,1.5)
            layer.fill(89,84,89,fade)
            layer.ellipse(-2.5,0,1.5)
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 591:
            layer.fill(255,fade)
            layer.arc(0,0,10,10,-180,0)
            layer.fill(89,84,89,fade)
            layer.arc(0,0,10,10,0,180)
            layer.ellipse(2.5,0,5)
            layer.fill(255,fade)
            layer.ellipse(-2.5,0,5)
            layer.ellipse(2.5,0,1.5)
            layer.fill(89,84,89,fade)
            layer.ellipse(-2.5,0,1.5)
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 592:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.stroke(255,175,100,fade)
            layer.strokeWeight(1.8)
            layer.line(-1.8,0,1.8,0)
            layer.line(-1.8,0,0,-4.2)
            layer.line(1.8,0,0,4.2)
            layer.fill(100,fade)
            layer.noStroke()
            layer.triangle(-4,-2,-4,2,6,0)
        break
        case 593:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.stroke(255,175,100,fade)
            layer.strokeWeight(1.8)
            layer.line(-1.8,0,1.8,0)
            layer.line(-1.8,0,0,-4.2)
            layer.line(1.8,0,0,4.2)
            layer.fill(100,fade)
            layer.noStroke()
            layer.triangle(-2,4,2,4,0,-6)
        break
        case 594:
            displayMtgManaSymbol(layer,0,0,-1,0,0.4,fade,-1,[])
            layer.fill(125,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 595:
            layer.stroke(255,255,150,fade)
            layer.strokeWeight(1)
            for(let a=0,la=5;a<la;a++){
                layer.rotate(72)
                layer.line(0,0,0,5)
                layer.line(0,5,-2,4)
            }
            layer.noStroke()
            layer.fill(255,100,100,fade)
            regStar(layer,0,0,5,2,2,6,6,0)
            layer.fill(255,175,175,fade)
            regStar(layer,0,0,5,1.5,1.5,4.5,4.5,0)
            layer.fill(255,fade)
            regStar(layer,0,0,5,1,1,3,3,0)
        break
        case 596:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
            layer.fill(160,fade)
            layer.beginShape()
            layer.vertex(-6,0)
            layer.vertex(-4,-2)
            layer.vertex(-4,-1)
            layer.vertex(-1,-1)
            layer.vertex(-1,-4)
            layer.vertex(-2,-4)
            layer.vertex(0,-6)
            layer.vertex(2,-4)
            layer.vertex(1,-4)
            layer.vertex(1,-1)
            layer.vertex(4,-1)
            layer.vertex(4,-2)
            layer.vertex(6,0)
            layer.vertex(4,2)
            layer.vertex(4,1)
            layer.vertex(1,1)
            layer.vertex(1,4)
            layer.vertex(2,4)
            layer.vertex(0,6)
            layer.vertex(-2,4)
            layer.vertex(-1,4)
            layer.vertex(-1,1)
            layer.vertex(-4,1)
            layer.vertex(-4,2)
            layer.endShape()
        break
        case 597:
            layer.fill(125,255,255,fade)
            layer.rect(0,0,9,9)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,6,6)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,3,3)
            layer.fill(160,fade)
            layer.beginShape()
            layer.vertex(-6,0)
            layer.vertex(-4,-2)
            layer.vertex(-4,-1)
            layer.vertex(-1,-1)
            layer.vertex(-1,-4)
            layer.vertex(-2,-4)
            layer.vertex(0,-6)
            layer.vertex(2,-4)
            layer.vertex(1,-4)
            layer.vertex(1,-1)
            layer.vertex(4,-1)
            layer.vertex(4,-2)
            layer.vertex(6,0)
            layer.vertex(4,2)
            layer.vertex(4,1)
            layer.vertex(1,1)
            layer.vertex(1,4)
            layer.vertex(2,4)
            layer.vertex(0,6)
            layer.vertex(-2,4)
            layer.vertex(-1,4)
            layer.vertex(-1,1)
            layer.vertex(-4,1)
            layer.vertex(-4,2)
            layer.endShape()
        break
        case 598:
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
            layer.triangle(0,9.5,-1,11,1,11)
        break
        case 599:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(138,141,207,fade)
            layer.rect(-2,0,2,12)
            layer.triangle(-1,-6,-1,-3,8,-4.5)
        break
        case 600:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(225,fade)
            layer.rect(-1,0.25,3,1.5)
            layer.triangle(0.5,1,0.5,-1.5,3,1)
        break
        case 601:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,5,5,3,3,0)
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,10,10,-165,-105)
            layer.arc(0,0,10,10,-75,-15)
            layer.arc(0,0,10,10,15,75)
            layer.arc(0,0,10,10,105,165)
        break
        case 602:
            layer.fill(50,200,255,fade)
            layer.ellipse(0,0,9)
            layer.triangle(-1,-5,1,-5,0,-6.5)
            layer.triangle(-1,5,1,5,0,6.5)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,1,-5,1,-4.5,-1)
            layer.triangle(4,1,5,1,4.5,-1)
        break
        case 603:
            layer.fill(60,fade)
            layer.rect(0,0,4,1.2)
            layer.rect(0,-2,7,1.2)
            layer.rect(0,2,7,1.2)
            layer.rect(0,-4,4,1.2)
            layer.rect(0,4,4,1.2)
            layer.noFill()
            layer.stroke(225,75,25,fade)
            layer.strokeWeight(1.5)
            layer.point(0,0)
            layer.ellipse(0,0,6,6)
            layer.line(0,-3,0,-5)
            layer.line(-3,0,-5,0)
            layer.line(0,3,0,5)
            layer.line(3,0,5,0)
        break
        case 604:
            layer.fill(255,50,50,fade)
            layer.rect(0,-3,10,2)
            layer.triangle(-3,-1,-5,4,-1,4)
            layer.triangle(3,-1,5,4,1,4)
            layer.ellipse(0,-6,2.5)
            layer.fill(200,fade)
            layer.quad(0,-1,-1.5,0.5,0,2,1.5,0.5)
        break
        case 605:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.fill(80,fade)
            layer.triangle(4,-6,1,3,7,3)
            layer.rect(4,4,6,1)
        break
        case 606:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,8)
            layer.line(-2*constants.sqrt2,2*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
        break
        case 607:
            layer.fill(150,0,0,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.rect(2.5,0,5,2)
                layer.triangle(8,0,5,-2,5,2)
            }
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 608:
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
        break
        case 609:
            layer.fill(200,fade)
            layer.rect(0,0,12,8)
            layer.fill(80,fade)
            layer.beginShape()
            layer.vertex(-6,-4)
            layer.vertex(-6,-3)
            layer.vertex(5,4)
            layer.vertex(6,4)
            layer.vertex(6,3)
            layer.vertex(-5,-4)
            layer.endShape()
            layer.beginShape()
            layer.vertex(6,-4)
            layer.vertex(6,-3)
            layer.vertex(-5,4)
            layer.vertex(-6,4)
            layer.vertex(-6,3)
            layer.vertex(5,-4)
            layer.endShape()
        break
        case 610:
            layer.fill(80,140,160,fade)
            layer.ellipse(0,0,12)
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.arc(0,-2,10,4,15,165)
            layer.line(0,0,0,2)
            layer.line(-3,0,-4,1.5)
            layer.line(3,0,4,1.5)
        break
        case 611:
            layer.fill(150,0,0,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,6,-1,-6)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
        break
        case 612:
            layer.fill(150,0,0,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,6,-1,-6)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
            layer.triangle(-1,4.5,1,4.5,0,6)
        break
        case 613:
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,10,10,-165,-105)
            layer.arc(0,0,10,10,-75,-15)
            layer.arc(0,0,10,10,15,75)
            layer.arc(0,0,10,10,105,165)
            layer.fill(255,fade)
            layer.noStroke()
            layer.triangle(-4,-2,-4,2,6,0)
        break
        case 614:
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,10,10,-165,-105)
            layer.arc(0,0,10,10,-75,-15)
            layer.arc(0,0,10,10,15,75)
            layer.arc(0,0,10,10,105,165)
            layer.fill(255,fade)
            layer.noStroke()
            layer.triangle(-0.25,-2,-2.75,0,-0.25,2)
            layer.triangle(0.25,-2,2.75,0,0.25,2)
        break
        case 615:
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,10,10,-165,-105)
            layer.arc(0,0,10,10,-75,-15)
            layer.arc(0,0,10,10,15,75)
            layer.arc(0,0,10,10,105,165)
            layer.fill(255,fade)
            layer.noStroke()
            layer.rect(0,0,1,4)
            layer.triangle(-1,-2,-3.5,0,-1,2)
            layer.triangle(1,-2,3.5,0,1,2)
        break
        case 616:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(255,125,0,fade)
            layer.triangle(-2,-2,-2,2,4,0)
        break
        case 617:
            layer.fill(255,50,50,fade)
            layer.rect(0,-3,10,2)
            layer.triangle(-3,-1,-5,4,-1,4)
            layer.triangle(3,-1,5,4,1,4)
            layer.fill(200,fade)
            layer.quad(0,-1,-1.5,0.5,0,2,1.5,0.5)
        break
        case 618:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-1,-7,0,-8,1)
            layer.quad(-9,2,-8,1,-7,2,-8,3)
            layer.quad(-9,-2,-8,-1,-7,-2,-8,-3)
        break
        case 619:
            displayMtgManaSymbol(layer,0,0,-1,0,0.4,fade,-1,[])
            layer.fill(30,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
        break
        case 620:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.fill(200,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.triangle(-1.5,-5.5,1.5,-5.5,0,-7.5)
            layer.fill(225,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
        break
        case 621:
            /*layer.fill(255,50,50,fade)
            layer.triangle(-2,-6,-4,3,0,3)
            layer.ellipse(3,0,4,4)*/
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.fill(125,fade)
            layer.stroke(100,fade)  
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-4,-3,-3,-4,4,3,3,4)
            layer.quad(-4,3,-3,4,4,-3,3,-4)
        break
        case 622:
            layer.fill(150,175,200,fade)
            layer.triangle(-5,-3,5,-3,0,-6)
            layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)  
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-4,-3,-3,-4,4,3,3,4)
            layer.quad(-4,3,-3,4,4,-3,3,-4)
        break
        case 623:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(60,fade)
            layer.quad(-4,-3,-3,-4,4,3,3,4)
            layer.quad(-4,3,-3,4,4,-3,3,-4)
        break
        case 624:
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-4,-3,-3,-4,4,3,3,4)
            layer.quad(-4,3,-3,4,4,-3,3,-4)
        break
        case 625:
            layer.fill(200,150,75,fade)
            layer.ellipse(0,0,10)
            layer.fill(150,100,50,fade)
            layer.ellipse(-2,-2,2.5)
            layer.ellipse(-1,2.5,2)
            layer.ellipse(2.5,0.5,3)
        break
        case 626:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,5,5,3,3,0)
            layer.fill(100,60,100,fade)
            layer.ellipse(0,2,7)
            layer.fill(255,100,100,fade)
            layer.triangle(0,-2,-2,-5,2,-5)
        break
        case 627:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(100,255,255,fade)
            layer.triangle(0,-0.5,-2,-3,2,-3)
            layer.triangle(0,0.5,-2,3,2,3)
        break
        case 628:
            layer.fill(125,255,255,fade)
            layer.rect(0,0,9,9)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,6,6)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,3,3)
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
        break
        case 629:
            layer.fill(175,255,255,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(200,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.triangle(-1.5,-5.5,1.5,-5.5,0,-7.5)
            layer.fill(225,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
        break
        case 630:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(150,0,200,fade)
            layer.strokeWeight(0.5)
            regPoly(layer,0,0,6,4,4,30)
            layer.line(-10/3,-2/3*constants.sqrt3,10/3,-2/3*constants.sqrt3)
            layer.line(-10/3,2/3*constants.sqrt3,10/3,2/3*constants.sqrt3)
        break
        case 631:
            layer.fill(50,225,125,fade)
            layer.stroke(25,200,100,fade)
            layer.strokeWeight(0.75)
            layer.strokeJoin(ROUND)
            regStar(layer,0,0,6,3.5,3.5,5,5,30)
            layer.strokeJoin(MITER)
            layer.noStroke()
            layer.fill(100,fade)
            layer.triangle(0,0,-2,-1.5,-2,1.5)
            layer.triangle(2.5,0,0.5,-1.5,0.5,1.5)
        break
        case 632:
            layer.fill(160,180,200,fade)
            layer.rect(-2.5,-2.5,4,4)
            layer.rect(2.5,-2.5,4,4)
            layer.rect(-2.5,2.5,4,4)
            layer.rect(2.5,2.5,4,4)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 633:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(75,150,75,fade)
            layer.rect(0,1,2,3)
            layer.triangle(-2,-0.5,2,-0.5,0,-3.5)
        break
        case 634:
            layer.fill(40,fade)
            layer.ellipse(0,0,10)
            layer.stroke(240,fade)
            layer.strokeWeight(1)
            layer.line(2.25,-3,-2.25,3)
            layer.line(-2.25,-3,2.25,3)
            layer.line(-2.25,-3,-3,-2.5)
            layer.line(2.25,3,3,2.5)
            layer.noStroke()
            layer.fill(100,fade)
            layer.triangle(4.5,0,-2.25,-1.5,-2.25,1.5)
        break
        case 635:
            layer.fill(40,fade)
            layer.ellipse(0,0,10)
            layer.stroke(240,fade)
            layer.strokeWeight(1)
            layer.line(2.25,-3,-2.25,3)
            layer.line(-2.25,-3,2.25,3)
            layer.line(-2.25,-3,-3,-2.5)
            layer.line(2.25,3,3,2.5)
            layer.noStroke()
            layer.fill(150,175,200,fade)
			layer.triangle(-2.5,-1.5,2.5,-1.5,0,-3)
			layer.arc(0,-1.5,5,8,0,180)
        break
        case 636:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(225,fade)
            layer.rect(-1,-1.25,3,1.5)
            layer.triangle(0.5,-0.5,0.5,-3,3,-0.5)
            layer.ellipse(-1.5,1.5,2)
            layer.ellipse(1.5,1.5,2)
        break
        case 637:
            layer.fill(100,60,100,fade)
            layer.ellipse(0,0,7)
            layer.fill(255,100,100,fade)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(0,-4,-2,-6,2,-6)
                layer.rotate(120)
            }
        break
        case 638:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
            layer.triangle(-4.5,-0.5,-4.5,0.5,-6,0)
            layer.triangle(4.5,-0.5,4.5,0.5,6,0)
            layer.rect(0,5,3,1)
        break
        case 639:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,5,5,3,3,0)
            layer.triangle(-5.5,-0.5,-5.5,0.5,-7,0)
            layer.triangle(5.5,-0.5,5.5,0.5,7,0)
            layer.rect(0,6,3,1)
        break
        case 640:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.stroke(100,255,100,fade)
            layer.strokeWeight(1.8)
            layer.line(-3.6,0,3.6,0)
            layer.line(-1.8,-1.8*constants.sqrt3,1.8,1.8*constants.sqrt3)
            layer.line(-1.8,1.8*constants.sqrt3,1.8,-1.8*constants.sqrt3)
            layer.fill(100,fade)
            layer.noStroke()
            layer.triangle(-4,-2,-4,2,6,0)
        break
        case 641:
            layer.stroke(75,255,255,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.noStroke()
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
        break
        case 642:
            layer.fill(40,fade)
            layer.ellipse(0,0,10)
            layer.stroke(240,fade)
            layer.strokeWeight(1)
            layer.line(2.25,-3,-2.25,3)
            layer.line(-2.25,-3,2.25,3)
            layer.line(-2.25,-3,-3,-2.5)
            layer.line(2.25,3,3,2.5)
            layer.noStroke()
            layer.fill(255,100,100,fade)
            layer.triangle(0,-4,-2,-7,2,-7)
            layer.fill(255,225,25,fade)
            layer.beginShape()
            layer.vertex(0,2)
            layer.vertex(-3,0)
            layer.vertex(-4,-5)
            layer.vertex(-5,1)
            layer.vertex(0,4)
            layer.vertex(5,1)
            layer.vertex(4,-5)
            layer.vertex(3,0)
            layer.endShape()
        break
        case 643:
            layer.stroke(150,255,255,fade)
            layer.strokeWeight(1)
            for(let a=0,la=3;a<la;a++){
                layer.line(-5,0,5,0)
                layer.line(-3,0,-4.5,-1.5)
                layer.line(-3,0,-4.5,1.5)
                layer.line(3,0,4.5,-1.5)
                layer.line(3,0,4.5,1.5)
                layer.rotate(120)
            }
        break
        case 644:
            layer.fill(255,50,50,fade)
            layer.triangle(-4,-4,-4,-0.5,7,-2.25)
            layer.triangle(4,4,4,-0.5,-7,2.25)
            layer.rect(-6,-2.25,3)
            layer.rect(6,2.25,3)
        break
        case 645:
            layer.fill(255,50,50,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.ellipse(0,0,10)*/
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(1)
            layer.line(0,3,-3,1)
            layer.line(0,3,3,1)
            layer.line(-3,1,-1.5,-3)
            layer.line(0,0,-1.5,-3)
            layer.line(3,1,1.5,-3)
            layer.line(0,0,1.5,-3)
        break
        case 646:
            layer.strokeWeight(0.6)
            layer.stroke(100,0,100,fade)
            layer.triangle(-4.8,0,-0.3,-4.5,-0.3,4.5)
            layer.stroke(255,255,100,fade)
            layer.triangle(4.8,0,0.3,-4.5,0.3,4.5)
            layer.noStroke()
            layer.fill(25,fade)
            layer.arc(0,0,6,6,-180,0)
            layer.fill(255,fade)
            layer.arc(0,0,6,6,0,180)
            layer.quad(-3,0,-1.5,1.5,0,0,-1.5,-1.5)
            layer.fill(25,fade)
            layer.quad(3,0,1.5,1.5,0,0,1.5,-1.5)
        break
        case 647:
            layer.strokeWeight(0.6)
            layer.stroke(100,0,100,fade)
            layer.triangle(4.8,0,0.3,-4.5,0.3,4.5)
            layer.stroke(255,255,100,fade)
            layer.triangle(-4.8,0,-0.3,-4.5,-0.3,4.5)
            layer.noStroke()
            layer.fill(25,fade)
            layer.arc(0,0,6,6,0,180)
            layer.fill(255,fade)
            layer.arc(0,0,6,6,-180,0)
            layer.quad(3,0,1.5,1.5,0,0,1.5,-1.5)
            layer.fill(25,fade)
            layer.quad(-3,0,-1.5,1.5,0,0,-1.5,-1.5)
        break
        case 648:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,5,5,3,3,0)
            layer.fill(200,255,255,fade)
            layer.quad(-1.5,-2,-2.5,0,-1.5,2,-0.5,0)
            layer.quad(1.5,-2,2.5,0,1.5,2,0.5,0)
            layer.ellipse(0,0,1)
        break
        case 649:
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,5,5,3,3,0)
            layer.fill(200,255,255,fade)
            layer.quad(-1.5,-2,-2.5,0,-1.5,2,-0.5,0)
            layer.quad(1.5,-2,2.5,0,1.5,2,0.5,0)
            layer.ellipse(0,0,1)
        break
        case 650:
            layer.fill(40,fade)
            layer.ellipse(0,0,10)
            layer.stroke(240,fade)
            layer.strokeWeight(1)
            layer.line(2.25,-3,-2.25,3)
            layer.line(-2.25,-3,2.25,3)
            layer.line(-2.25,-3,-3,-2.5)
            layer.line(2.25,3,3,2.5)
            layer.noStroke()
            layer.fill(255,225,25,fade)
            layer.beginShape()
            layer.vertex(0,2)
            layer.vertex(-3,0)
            layer.vertex(-4,-5)
            layer.vertex(-5,1)
            layer.vertex(0,4)
            layer.vertex(5,1)
            layer.vertex(4,-5)
            layer.vertex(3,0)
            layer.endShape()
        break
        case 651:
            layer.stroke(240,240,40,fade)
            layer.strokeWeight(1.5)
            layer.strokeCap(SQUARE)
            layer.arc(0.25,-0.25,7.5,7.5,-135,45)
            layer.arc(-0.25,0.25,7.5,7.5,45,225)
            layer.strokeCap(ROUND)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 652:
            layer.stroke(255,75,75,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.fill(150,175,200,fade)
            layer.noStroke()
            layer.ellipse(-2.25,0,3)
            layer.ellipse(2.25,0,3)
        break
        case 653:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,8)
            layer.line(-2*constants.sqrt2,2*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
        break
        case 654:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(75,fade)
            layer.rect(-5,0,2)
            layer.noFill()
            layer.stroke(150,0,200,fade)
            layer.strokeWeight(0.5)
            regPoly(layer,0,0,6,4,4,30)
            layer.line(-10/3,-2/3*constants.sqrt3,10/3,-2/3*constants.sqrt3)
            layer.line(-10/3,2/3*constants.sqrt3,10/3,2/3*constants.sqrt3)
        break
        case 655:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.fill(255,255,50,fade)
            layer.quad(-3,-1,-1,-3,3,1,1,3)
        break
        case 656:
            layer.fill(180,200,220,fade)
            regPoly(layer,0,0,6,1.5,6,0)
            regPoly(layer,-4,0,6,1,4,0)
            regPoly(layer,4,0,6,1,4,0)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,-0.5,-4,0.5,-5,0)
            layer.triangle(4,-0.5,4,0.5,5,0)
        break
        case 657:
            layer.fill(150,0,0,fade)
            layer.beginShape()
            for(let a=0,la=16;a<la;a++){
                layer.vertex(sin(a/la*360)*(6-a%2*3.6),cos(a/la*360)*(6-a%2*3.6))
            }
            layer.endShape()
            layer.triangle(0,6.5,-1,9.5,1,9.5)
            layer.rect(0,10.5,2,0.5)
            layer.rect(0,11.75,2,0.5)
        break
        case 658:
            layer.fill(200,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
            layer.noFill()
            layer.stroke(225,75,25,fade)
            layer.strokeWeight(1.5)
            layer.point(0,0)
            layer.ellipse(0,0,6,6)
            layer.line(0,-3,0,-5)
            layer.line(-3,0,-5,0)
            layer.line(0,3,0,5)
            layer.line(3,0,5,0)
        break
        case 659:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(150,200,255,fade)
            layer.strokeWeight(1)
            layer.bezier(-5,0,-3,-3.5,3,-3.5,5,0)
            layer.bezier(-5,0,-3,3.5,3,3.5,5,0)
            layer.strokeWeight(3)
            layer.point(0,0)
            layer.fill(150,200,255,fade)
            layer.noStroke()
            layer.triangle(0,4,-1,5.5,1,5.5)
        break
        case 660:
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,8,8,-165,-105)
            layer.arc(0,0,8,8,-75,-15)
            layer.arc(0,0,8,8,15,75)
            layer.arc(0,0,8,8,105,165)
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
        break
        case 661:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.stroke(255,255,150,fade)
            layer.strokeWeight(1)
            for(let a=0,la=5;a<la;a++){
                layer.rotate(72)
                layer.line(0,0,0,5)
                layer.line(0,5,-2,4)
            }
            layer.noStroke()
            layer.fill(255,255,150,fade)
            layer.triangle(-1.5,6,-0.5,6,-1,7)
            layer.triangle(0.5,6,1.5,6,1,7)
        break
        case 662:
            layer.fill(0,fade)
            layer.ellipse(0,0,9,9)
            for(let a=0,la=10;a<la;a++){
                layer.rotate(36)
                layer.triangle(-0.5,-4,0.5,-4,0,-6)
            }
            layer.noFill()
            layer.stroke(255,255,150,fade)
            layer.strokeWeight(1)
            for(let a=0,la=5;a<la;a++){
                layer.rotate(72)
                layer.line(0,0,0,5)
                layer.line(0,5,-2,4)
            }
        break
        case 663:
            layer.fill(255,200,0,fade)
            layer.arc(0,0,10,10,-180,-120)
            layer.arc(0,0,10,10,-60,0)
            layer.arc(0,0,10,10,60,120)
            layer.fill(40,fade)
            layer.arc(0,0,10,10,0,60)
            layer.arc(0,0,10,10,-120,-60)
            layer.arc(0,0,10,10,120,180)
        break
        case 664:
            layer.fill(255,200,0,fade)
            layer.arc(0,0,10,10,-180,-120)
            layer.arc(0,0,10,10,-60,0)
            layer.arc(0,0,10,10,60,120)
            layer.fill(40,fade)
            layer.arc(0,0,10,10,0,60)
            layer.arc(0,0,10,10,-120,-60)
            layer.arc(0,0,10,10,120,180)
            layer.fill(225,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 665:
            layer.fill(255,200,0,fade)
            layer.arc(0,0,10,10,-180,-120)
            layer.arc(0,0,10,10,-60,0)
            layer.arc(0,0,10,10,60,120)
            layer.fill(40,fade)
            layer.arc(0,0,10,10,0,60)
            layer.arc(0,0,10,10,-120,-60)
            layer.arc(0,0,10,10,120,180)
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 666:
            layer.fill(40,fade)
            layer.ellipse(0,0,10)
            layer.stroke(240,fade)
            layer.strokeWeight(1)
            layer.line(2.25,-3,-2.25,3)
            layer.line(-2.25,-3,2.25,3)
            layer.line(-2.25,-3,-3,-2.5)
            layer.line(2.25,3,3,2.5)
            layer.noStroke()
            layer.fill(255,100,100,fade)
            layer.triangle(0,-4,-2,-7,2,-7)
            layer.fill(255,200,0,fade)
            layer.arc(0,0,6,6,-180,-120)
            layer.arc(0,0,6,6,-60,0)
            layer.arc(0,0,6,6,60,120)
            layer.fill(40,fade)
            layer.arc(0,0,6,6,0,60)
            layer.arc(0,0,6,6,-120,-60)
            layer.arc(0,0,6,6,120,180)
        break
        case 667:
            layer.fill(40,fade)
            layer.ellipse(0,0,10)
            layer.stroke(240,fade)
            layer.strokeWeight(1)
            layer.line(2.25,-3,-2.25,3)
            layer.line(-2.25,-3,2.25,3)
            layer.line(-2.25,-3,-3,-2.5)
            layer.line(2.25,3,3,2.5)
            layer.noStroke()
            layer.fill(200,0,0,fade)
            layer.quad(-2,0,0,-6,2,0,0,6)
            layer.quad(-6,0,0,-2,6,0,0,2)
            layer.fill(255,200,0,fade)
            layer.arc(0,0,6,6,-180,-120)
            layer.arc(0,0,6,6,-60,0)
            layer.arc(0,0,6,6,60,120)
            layer.fill(40,fade)
            layer.arc(0,0,6,6,0,60)
            layer.arc(0,0,6,6,-120,-60)
            layer.arc(0,0,6,6,120,180)
        break
        case 668:
            layer.stroke(75,255,255,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.fill(75,255,255,fade)
            layer.noStroke()
            layer.triangle(0,6.5,-1,9.5,1,9.5)
        break
        case 669:
            layer.fill(225,240,240,fade)
            layer.rect(-2.5,-2.5,4,4)
            layer.rect(2.5,2.5,4,4)
            layer.fill(120,210,240,fade)
            layer.triangle(-0.5,0.5,-4.5,0.5,-0.5,4.5)
            layer.triangle(0.5,-0.5,4.5,-0.5,0.5,-4.5)
        break
        case 670:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.stroke(100,255,100,fade)
            layer.strokeWeight(1.8)
            layer.line(-3.6,0,3.6,0)
            layer.line(-1.8,-1.8*constants.sqrt3,1.8,1.8*constants.sqrt3)
            layer.line(-1.8,1.8*constants.sqrt3,1.8,-1.8*constants.sqrt3)
            layer.fill(100,fade)
            layer.noStroke()
            layer.triangle(-2,4,2,4,0,-6)
        break
        case 671:
            for(let a=0,la=6;a<la;a++){
                layer.fill([255,255,255,0,0,150][a],[0,150,255,255,150,0][a],[0,0,0,50,255,200][a],fade)
                layer.quad(0,0,2*lsin(a*60-30),2*lcos(a*60-30),8*lsin(a*60),8*lcos(a*60),2*lsin(a*60+30),2*lcos(a*60+30))
            }
            layer.noFill()
            layer.stroke(60,fade)
            layer.strokeWeight(0.5)
            layer.rect(-2,-2,3,3)
            layer.rect(2,-2,3,3)
            layer.rect(-2,2,3,3)
            layer.rect(2,2,3,3)
            layer.rect(0,0,9,9)
        break
        case 672:
            layer.stroke(150,0,200,fade)
            layer.strokeWeight(0.5)
            regPoly(layer,0,0,6,4,4,30)
            layer.line(-10/3,-2/3*constants.sqrt3,10/3,-2/3*constants.sqrt3)
            layer.line(-10/3,2/3*constants.sqrt3,10/3,2/3*constants.sqrt3)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            //layer.rect(0,-0.5,4.5,6,1)
            layer.rect(0,0,4.5,6,1)
        break
        case 673:
            layer.stroke(150,175,200,fade)
            layer.strokeWeight(1)
			layer.line(-5,-3,0,-6)
            layer.line(5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            //layer.rect(0,-0.5,4.5,6,1)
            layer.rect(0,0,4.5,6,1)
        break
        case 674:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
        break
        case 675:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.fill(60,fade)
            layer.rect(0,1,10,1)
            layer.rect(-4.5,-0.5,1,2)
            layer.rect(4.5,-0.5,1,2)
            layer.fill(120,fade)
            layer.rect(-1.5,-0.5,1,2)
            layer.rect(1.5,-0.5,1,2)
        break
        case 676:
            layer.fill(255,255,150,fade)
            layer.ellipse(0,0,9)
            layer.ellipse(-2.5,-2.5,3.5)
            layer.ellipse(-2.5,2.5,3.5)
            layer.ellipse(2.5,-2.5,3.5)
            layer.ellipse(2.5,2.5,3.5)
            layer.fill(0,fade)
            layer.ellipse(0,0,8)
            layer.ellipse(-2.5,-2.5,2.5)
            layer.ellipse(-2.5,2.5,2.5)
            layer.ellipse(2.5,-2.5,2.5)
            layer.ellipse(2.5,2.5,2.5)
            layer.fill(255,255,150,fade)
            layer.ellipse(-2,-0.5,1.5)
            layer.ellipse(2,-0.5,1.5)
        break
        case 677:
            layer.fill(255,255,200,fade)
            layer.stroke(255,fade)
            layer.strokeWeight(1)
            layer.strokeJoin(ROUND)
            layer.beginShape()
            layer.vertex(0,6)
            layer.bezierVertex(-7.5,3,4.5,-2,0,-6)
            layer.bezierVertex(7.5,-3,-4.5,2,0,6)
            layer.endShape()
            layer.strokeJoin(MITER)
        break
        case 678:
            layer.stroke(75,255,255,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.fill(75,255,255,fade)
            layer.quad(-2,0,0,-2,2,0,0,2)
        break
        case 679:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.noStroke()
            layer.stroke(240,240,160,fade)
            layer.strokeWeight(0.5)
            regTriangle(layer,0,0,4,4,0)
            regTriangle(layer,0,-3,2,2,60)
            regTriangle(layer,-1.5*constants.sqrt3,1.5,2,2,60)
            regTriangle(layer,1.5*constants.sqrt3,1.5,2,2,60)
        break
        case 680:
            layer.stroke(255,255,150,fade)
            layer.strokeWeight(1)
            for(let a=0,la=5;a<la;a++){
                layer.rotate(72)
                layer.line(0,0,0,5)
                layer.line(0,5,-2,4)
            }
            layer.noStroke()
            layer.fill(75,225,75,fade)
            layer.quad(-2,0,0,-5,2,0,0,5)
            layer.quad(-5,0,-3,-2,-1,0,-3,2)
            layer.quad(5,0,3,-2,1,0,3,2)
        break
        case 681:
            layer.fill(255,50,50,fade)
            layer.quad(-5,-5,1,-1,5,5,-1,1)
            layer.quad(5,-5,-1,-1,-5,5,1,1)
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 682:
            layer.fill(150,175,200,fade)
            layer.triangle(-5,-3,5,-3,0,-6)
            layer.arc(0,-3,10,16,0,180)
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 683:
            layer.fill(200,150,75,fade)
            layer.ellipse(0,0,10)
            layer.fill(150,100,50,fade)
            layer.ellipse(-2,-2,2.5)
            layer.ellipse(-1,2.5,2)
            layer.ellipse(2.5,0.5,3)
            layer.fill(125,fade)
            layer.stroke(100,fade)  
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-4,-3,-3,-4,4,3,3,4)
            layer.quad(-4,3,-3,4,4,-3,3,-4)
        break
        case 684:
            layer.fill(220,225,230,fade)
            layer.ellipse(0,0,10)
            layer.fill(80,60,80,fade)
            for(let a=0,la=8;a<la;a++){
                layer.ellipse(3.5*lsin(a/la*360),3.5*lcos(a/la*360),1.5)
            }
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 685:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,3.6,3.6,2.16,2.16,0)
        break
        case 686:
            layer.fill(255,50,50,fade)
            layer.triangle(-2,0,2,0,0,-6)
            layer.triangle(-4.5,-4.5,1.5,-1.5,-1.5,1.5)
            layer.triangle(4.5,-4.5,-1.5,-1.5,1.5,1.5)
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 687:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(120,210,240,fade)
            layer.triangle(-0.5,0.5,-4.5,0.5,-0.5,4.5)
            layer.triangle(0.5,-0.5,4.5,-0.5,0.5,-4.5)
        break
        case 688:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
            layer.noFill()
            layer.stroke(225,75,25,fade)
            layer.strokeWeight(1.5)
            layer.point(0,0)
            layer.ellipse(0,0,6,6)
            layer.line(0,-3,0,-5)
            layer.line(-3,0,-5,0)
            layer.line(0,3,0,5)
            layer.line(3,0,5,0)
        break
        case 689:
            layer.fill(200,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
            layer.fill(255,100,100,fade)
            regTriangle(layer,0,0,3,3,60)
        break
        case 690:
            layer.fill(200,180,120,fade)
            layer.ellipse(0,0,8)
            layer.rect(0,-4,2,4)
            layer.rect(0,4,2,4)
            layer.rect(-4,0,4,2)
            layer.rect(4,0,4,2)
            layer.fill(160,fade)
            layer.rect(-3,-1,4,4)
            layer.rect(3,1,4,4)
        break
        case 691:
            layer.fill(150,0,200,fade)
            layer.triangle(-1.5,5,1.5,5,0,6.5)
            layer.noStroke()
            layer.fill(0,100,200,fade)
            layer.triangle(2,-2,-2,2,-2,-6)
            layer.fill(200,fade)
            layer.triangle(2,-2,-2,2,2,6)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(200,255,255,fade)
            layer.noStroke()
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
        break
        case 692:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(125,255,255,fade)
            layer.rect(0,0,7.5,7.5)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,5,5)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,2.5,2.5)
        break
        case 693:
            layer.fill(140,120,160,fade)
            layer.stroke(120,100,140,fade)
            layer.strokeWeight(1)
            regPoly(layer,0,0,8,3.5,3.5,0)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,-1,-5,-1,-4.5,1)
            layer.triangle(4,-1,5,-1,4.5,1)
        break
        case 694:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(75,fade)
            layer.rect(-5,0,2)
            layer.fill(100,fade)
            layer.rect(-4,1,2,6)
            layer.rect(2,-1,10,2)
        break
        case 695:
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
            layer.fill(160,fade)
            layer.beginShape()
            layer.vertex(-6,0)
            layer.vertex(-4,-2)
            layer.vertex(-4,-1)
            layer.vertex(-1,-1)
            layer.vertex(-1,-4)
            layer.vertex(-2,-4)
            layer.vertex(0,-6)
            layer.vertex(2,-4)
            layer.vertex(1,-4)
            layer.vertex(1,-1)
            layer.vertex(4,-1)
            layer.vertex(4,-2)
            layer.vertex(6,0)
            layer.vertex(4,2)
            layer.vertex(4,1)
            layer.vertex(1,1)
            layer.vertex(1,4)
            layer.vertex(2,4)
            layer.vertex(0,6)
            layer.vertex(-2,4)
            layer.vertex(-1,4)
            layer.vertex(-1,1)
            layer.vertex(-4,1)
            layer.vertex(-4,2)
            layer.endShape()
        break
        case 696:
            layer.fill(0,fade)
            layer.ellipse(0,0,9,9)
            for(let a=0,la=10;a<la;a++){
                layer.rotate(36)
                layer.triangle(-0.5,-4,0.5,-4,0,-6)
            }
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
        break
        case 697:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,-0.5,4.5,6,1)
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,8)
            layer.line(-2*constants.sqrt2,2*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
            layer.noStroke()
            layer.fill(75,fade)
            layer.rect(-5,0,2)
        break
        case 698:
            layer.fill(200,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.triangle(-1.5,-5.5,1.5,-5.5,0,-7.5)
            layer.fill(225,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.fill(0,fade)
            layer.quad(-2.4,0,0,-3,2.4,0,0,3)
            layer.fill(225,255,255,fade)
            layer.quad(-2,0,0,-2.5,2,0,0,2.5)
        break
        case 699:
            layer.fill(200,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.triangle(-1.5,-5.5,1.5,-5.5,0,-7.5)
            layer.fill(225,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            displayMtgManaSymbol(layer,0,0,6,0,0.5,fade,-1,[])
        break
        case 700:
            layer.strokeWeight(1)
            layer.stroke(50,200,50,fade)
            layer.line(-5,3,5,3)
            layer.stroke(200,50,50,fade)
            layer.line(-5,0,5,0)
            layer.stroke(50,50,200,fade)
            layer.line(-5,-3,5,-3)
            layer.noStroke()
            layer.fill(180,0,0,fade)
            layer.quad(0,5,-0.8,0,0,-5,0.8,0)
            layer.quad(-1,5,-2,0.4,-4,-4,-3,0.6)
            layer.quad(1,5,2,0.4,4,-4,3,0.6)
        break
        case 701:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.stroke(255,255,100,fade)
            layer.noFill()
            layer.strokeWeight(1.8)
            layer.ellipse(0,0,6,6)
            layer.fill(100,fade)
            layer.noStroke()
            layer.triangle(-4,-2,-4,2,6,0)
        break
        case 702:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(60,fade)
            layer.rect(0,0,4,1.2)
            layer.rect(0,-2,7,1.2)
            layer.rect(0,2,7,1.2)
            layer.rect(0,-4,4,1.2)
            layer.rect(0,4,4,1.2)
        break
        case 703:
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
            layer.noStroke()
            layer.fill(60,fade)
            layer.rect(0,0,4,1.2)
            layer.rect(0,-2,7,1.2)
            layer.rect(0,2,7,1.2)
            layer.rect(0,-4,4,1.2)
            layer.rect(0,4,4,1.2)
        break
        case 704:
            layer.fill(200,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,3.6,3.6,2.16,2.16,0)
        break
        case 705:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.stroke(180,150,180,fade)
            layer.strokeWeight(1.2)
            layer.arc(0,-1.8,3.6,3.6,-180,0)
            layer.arc(1.8,0,3.6,3.6,-90,90)
            layer.arc(0,1.8,3.6,3.6,0,180)
            layer.arc(-1.8,0,3.6,3.6,90,270)
            layer.point(0,0)
            layer.fill(100,fade)
            layer.noStroke()
            layer.triangle(-2,4,2,4,0,-6)
        break
        case 706:
            layer.fill(150,175,200,fade)
            layer.rect(0,0,8,8)
            layer.triangle(-1,-4,1,-4,0,-7)
            layer.triangle(-4,-1,-4,1,-7,0)
            layer.triangle(-1,4,1,4,0,7)
            layer.triangle(4,-1,4,1,7,0)
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 707:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,2,8)
            layer.rect(0,0,8,2)
            layer.stroke(255,100,100,fade)
            layer.noFill()
            layer.strokeWeight(1)
            layer.rect(0,0,10,10)
        break
        case 708:
            layer.fill(150,175,200,fade)
            layer.triangle(-2,-1,2,-1,0,-6)
            layer.triangle(-2,1,2,1,0,6)
            layer.fill(255,225,150,fade)
            layer.triangle(-1,-2,-1,2,-6,0)
            layer.triangle(1,-2,1,2,6,0)
        break
        case 709:
            layer.fill(150,fade)
            layer.rect(0,0,7.5,10,2)
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 710:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(40,fade)
            layer.rect(2,0,6,2)
            layer.triangle(-1,-3,-1,3,-5,0)
        break
        case 711:
            layer.noFill()
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,2,2,0)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(225,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
        break
        case 712:
            layer.noFill()
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,2,2,0)
            displayMtgManaSymbol(layer,0,0,0,0,0.32,fade,-1,[])
        break
        case 713:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.noFill()
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,2,2,0)
        break
        case 714:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(120,210,240,fade)
            layer.triangle(-0.5,0.5,-4.5,0.5,-0.5,4.5)
            layer.triangle(0.5,-0.5,4.5,-0.5,0.5,-4.5)
        break
        case 715:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(225,fade)
            layer.rect(0,0,1,10)
            layer.arc(-1.5,0,4,10,90,270)
            layer.arc(1.5,0,4,10,-90,90)
        break
        case 716:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,-0.5,-4,0.5,-5,0)
            layer.triangle(4,-0.5,4,0.5,5,0)
        break
        case 717:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,-0.5,-4,0.5,-5,0)
            layer.triangle(4,-0.5,4,0.5,5,0)
        break
        case 718:
            for(let a=0,la=4;a<la;a++){
                layer.fill(a*50,0,a*50,fade)
                regStar(layer,0,0,8,6-a,6-a,3.6-a*0.6,3.6-a*0.6,0)
            }
            layer.fill(100,150,255,fade)
            layer.triangle(7,-2,7,2,9,0)
        break
        case 719:
            layer.stroke(60,fade)
            layer.strokeWeight(0.5)
            layer.rect(-2,-2,3,3)
            layer.rect(2,-2,3,3)
            layer.rect(-2,2,3,3)
            layer.rect(2,2,3,3)
            layer.rect(0,0,9,9)
            layer.noStroke()
            layer.fill(100,150,255,fade)
            layer.triangle(6,-2,6,2,8,0)
        break
        case 720:
            layer.fill(75,255,75,fade)
            layer.rect(0,0,8,8)
            layer.fill(225,fade)
            layer.rect(0,0,6,6)
            layer.fill(75,255,75,fade)
            layer.rect(-1.5,0,1,4)
            layer.rect(1.5,0,1,4)
            layer.rect(0,-1,2,1)
            layer.rect(0,1,2,1)
            layer.fill(200,fade)
            layer.triangle(0,-1.5,0,1.5,6,0)
        break
        case 721:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(-3.5,0,4.5,6,1)
            layer.rect(3.5,0,4.5,6,1)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(-3.5,0,8)
            layer.line(3.5-2*constants.sqrt2,2*constants.sqrt2,3.5+2*constants.sqrt2,-2*constants.sqrt2)
            layer.noStroke()
            layer.fill(255,255,150,fade)
            regStar(layer,3.5,0,10,0.5,0.5,3.5,3.5,0)
        break
        case 722:
            layer.fill(150,0,0,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.rect(2.5,0,5,2)
                layer.triangle(8,0,5,-2,5,2)
            }
            layer.fill(150,0,0,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,6,-1,-6)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
        break
        case 723:
            layer.fill(150,0,0,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.rect(2.5,0,5,2)
                layer.triangle(8,0,5,-2,5,2)
            }
            layer.fill(150,0,0,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,6,-1,-6)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
            layer.triangle(-1,4.5,1,4.5,0,6)
        break
        case 724:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(100,0,150,fade)
            layer.ellipse(0,0,9)
            layer.triangle(-2,-4,2,-4,0,-6)
            layer.triangle(-2,4,2,4,0,6)
            layer.fill(150,125,175,fade)
            layer.ellipse(0,0,4.5)
            layer.triangle(-2,-1,-2,1,-3,0)
            layer.triangle(2,-1,2,1,3,0)
        break
        case 725:
            layer.fill(255,255,150,fade)
            layer.quad(-6,-6,1,-1,6,6,-1,1)
            layer.quad(-1,-1,2,-2,1,1,-2,2)
            layer.fill(175,100,0,fade)
            for(let a=0,la=8;a<la;a++){
                layer.ellipse(4*lsin(a*45),4*lcos(a*45),2.5)
            }
        break
        case 726:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(255,255,150,fade)
            regStar(layer,0,0,10,0.5,0.5,3.5,3.5,0)
        break
        case 727:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(100,0,100,fade)
            layer.rect(0,0,4,4)
            layer.quad(0,-2*constants.sqrt2,-2*constants.sqrt2,0,0,2*constants.sqrt2,2*constants.sqrt2,0)
        break
        case 728:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,10,10,-165,-105)
            layer.arc(0,0,10,10,-75,-15)
            layer.arc(0,0,10,10,15,75)
            layer.arc(0,0,10,10,105,165)
        break
        case 729:
            layer.fill(255,50,50,fade)
            layer.rect(0,-4,9,1)
            layer.rect(0,4,9,1)
            layer.rect(-4,1,1,5)
            layer.rect(4,-1,1,5)
            layer.rect(0,0,3)
        break
        case 730:
            layer.fill(225,215,205,fade)
            layer.beginShape()
            layer.vertex(3,1)
            layer.bezierVertex(0,0,-3,-3,-6,-7)
            layer.bezierVertex(-3,-2,0,2,3,4)
            layer.bezierVertex(0.5,3,-2,0.5,-4.5,-3)
            layer.bezierVertex(-2,1.5,0.5,5,3,6)
            layer.endShape()
            layer.fill(75,fade)
            layer.ellipse(0,0,2)
        break
        case 731:
            layer.fill(225,215,205,fade)
            layer.beginShape()
            layer.vertex(-3,1)
            layer.bezierVertex(0,0,3,-3,6,-7)
            layer.bezierVertex(3,-2,0,2,-3,4)
            layer.bezierVertex(-0.5,3,2,0.5,4.5,-3)
            layer.bezierVertex(2,1.5,-0.5,5,-3,6)
            layer.endShape()
            layer.fill(75,fade)
            layer.ellipse(0,0,2)
        break
        case 732:
            layer.fill(255,fade)
            layer.arc(0,0,10,10,-180,0)
            layer.fill(50,225,50,fade)
            layer.arc(0,0,10,10,0,180)
            layer.ellipse(2.5,0,5)
            layer.fill(255,fade)
            layer.ellipse(-2.5,0,5)
            layer.ellipse(2.5,0,1.5)
            layer.fill(50,225,50,fade)
            layer.ellipse(-2.5,0,1.5)
            layer.fill(240,240,150,fade)
            layer.rect(0,0,9,1)
            layer.triangle(0,-1,-3,-1,-1.5,-3)
            layer.triangle(0,-1,3,-1,1.5,-3)
            layer.triangle(0,1,-3,1,-1.5,3)
            layer.triangle(0,1,3,1,1.5,3)
        break
        case 733:
            layer.fill(225,215,205,fade)
            layer.beginShape()
            layer.vertex(0,-1)
            layer.bezierVertex(-3,-2,-6,-5,-9,-9)
            layer.bezierVertex(-6,-3,-3,1,0,1)
            layer.bezierVertex(3,1,6,-3,9,-9)
            layer.bezierVertex(6,-5,3,-2,0,-1)
            layer.endShape()
            layer.beginShape()
            layer.vertex(0,4)
            layer.bezierVertex(-3,1,-6,-2,-9,-6)
            layer.bezierVertex(-6,0,-3,4,0,4)
            layer.bezierVertex(3,4,6,0,9,-6)
            layer.bezierVertex(6,-2,3,1,0,2)
            layer.endShape()
            layer.fill(245,fade)
            layer.ellipse(0,0,8)
            layer.fill(235,fade)
            layer.ellipse(0,0,7)
            layer.fill(175,fade)
            layer.ellipse(-1.5,-0.5,3)
            layer.ellipse(2,1,2)
            layer.fill(75,fade)
            layer.ellipse(0,0,2)
        break
        case 734:
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-2,3,2,3,0,8)
                layer.rotate(45)
            }
            layer.triangle(0,-4.5,-1,-7.5,1,-7.5)
            layer.triangle(0,-8,-1,-11,1,-11)
        break
        case 735:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,1.5,6)
            layer.rect(0,0,6,1.5)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,8)
            layer.line(-2*constants.sqrt2,2*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
        break
        case 736:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(255,255,150,fade)
            regStar(layer,0,0,10,0.5,0.5,3.5,3.5,0)
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 737:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(255,255,150,fade)
            regStar(layer,0,0,10,0.5,0.5,3.5,3.5,0)
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 738:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(75,fade)
            layer.rect(-5,0,2)
        break
        case 739:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.triangle(0,3.5,-1,6.5,1,6.5)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(75,fade)
            layer.rect(-5,0,2)
        break
        case 740:
            layer.fill(255,255,0,fade)
            layer.quad(-0.5,-3,-0.5,3,-2,5,-2,-5)
            layer.quad(4.5,-3,4.5,3,3,5,3,-5)
            layer.fill(0,255,255,fade)
            layer.quad(0.5,-3,0.5,3,2,5,2,-5)
            layer.quad(-4.5,-3,-4.5,3,-3,5,-3,-5)
        break
        case 741:
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,2,2,0)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,1,-5,1,-4.5,-1)
            layer.triangle(4,1,5,1,4.5,-1)
        break
        case 742:
            layer.fill(255,50,50,fade)
            layer.rect(0,-4,9,1)
            layer.rect(0,4,9,1)
            layer.rect(-4,1,1,5)
            layer.rect(4,-1,1,5)
            layer.rect(0,0,3)
            layer.rect(-7,0,3)
        break
        case 743:
            layer.fill(255,125,0,fade)
            layer.triangle(-2,-2,-2,2,4,0)
            layer.ellipse(-3.5,0,2)
            layer.noFill()
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,-2.3,-2.3)
            layer.line(0,0,2.3,-2.3)
            layer.line(0,0,-2.3,2.3)
            layer.line(0,0,2.3,2.3)
        break
        case 744:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-3,-3,3,6,0)
            layer.fill(75,0,125)
            for(let a=0,la=7;a<la;a++){
                layer.triangle(0,-3.4,-1,-5,1,-5)
                layer.rotate(180/la)
                layer.triangle(0,-5,-0.75,-3.8,0.75,-3.8)
                layer.rotate(180/la)
            }
        break
        case 745:
            layer.stroke(75,255,255,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 746:
            layer.fill(200,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
            layer.fill(180,fade)
            layer.rect(1.6,0,2.4,8.8)
            layer.rect(-1.6,-1.6,2.4,5.6)
            layer.rect(0,3.2,5.6,2.4)
        break
        case 747:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(138,141,207,fade)
            layer.rect(-2,0,2,12)
            layer.triangle(-1,-6,-1,-3,8,-4.5)
        break
        case 748:
            layer.fill(255,175,0,fade)
            layer.quad(-6,-6,2,-2,6,6,-2,2)
            layer.quad(-2,-2,6,-6,2,2,-6,6)
            layer.fill(255,75,0,fade)
            layer.quad(-5,-5,1,-1,5,5,-1,1)
            layer.quad(-1,-1,5,-5,1,1,-5,5)
            layer.fill(200,255,255,fade)
            layer.quad(0,-4,-2,0,0,4,2,0)
        break
        case 749:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.stroke(75,150,75,fade)
            layer.strokeWeight(1)
            layer.line(-5,-2,1,-2)
            layer.line(-5,2,1,2)
            layer.line(-5,-2,-5,2)
            layer.line(1,-5,7,0)
            layer.line(1,5,7,0)
            layer.line(1,-5,1,-2)
            layer.line(1,5,1,2)
        break
        case 750:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.rect(-1,-5,1,3)
            layer.rect(1,-5,1,3)
        break
        case 751:
            layer.fill(125,255,255,fade)
            layer.rect(0,0,9,9)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,6,6)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,3,3)
            layer.fill(225,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 752:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.fill(60,fade)
            layer.rect(0,1,10,1)
            layer.rect(-4.5,-0.5,1,2)
            layer.rect(4.5,-0.5,1,2)
            layer.fill(120,240,120,fade)
            layer.triangle(-2,0,2,0,0,-3.5)
        break
        case 753:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.strokeWeight(0.5)
            layer.colorMode(HSB,360,1,1,1)
            for(let a=0,la=15;a<la;a++){
                layer.stroke((a/la*1080)%360,0.8,1,fade)
                layer.line(
                    lsin(a/la*360)*(abs(lsin(a/la*1260))*0.4+1)*3.6,
                    lcos(a/la*360)*(abs(lsin(a/la*1260))*0.4+1)*3.6,
                    lsin(a/la*360)*(abs(lsin(a/la*1260))*0.4+1)*4.8,
                    lcos(a/la*360)*(abs(lsin(a/la*1260))*0.4+1)*4.8
                )
            }
            layer.colorMode(RGB,255,255,255,1)
        break
        case 754:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,8,5,5,2.5,2.5,0)
            layer.fill(175,200,185,fade)
            layer.noStroke()
            layer.quad(0,0,-3,-3,0,-6,3,-3)
            layer.quad(0,0,-1.2*constants.sqrt2,1.2*constants.sqrt2,0,2.4*constants.sqrt2,1.2*constants.sqrt2,1.2*constants.sqrt2)
            layer.arc(0,2.4*constants.sqrt2,4.8,4.8,-45,225)
        break
        case 755:
            layer.stroke(150,175,200,fade)
            layer.strokeWeight(0.75)
			layer.line(-3.75,-2.25,0,-4.5)
            layer.line(3.75,-2.25,0,-4.5)
			layer.arc(0,-2.25,7.5,12,0,180)
            layer.fill(175,200,185,fade)
            layer.noStroke()
            layer.quad(0,0,-3,-3,0,-6,3,-3)
            layer.quad(0,0,-1.2*constants.sqrt2,1.2*constants.sqrt2,0,2.4*constants.sqrt2,1.2*constants.sqrt2,1.2*constants.sqrt2)
            layer.arc(0,2.4*constants.sqrt2,4.8,4.8,-45,225)
        break
        case 756:
            layer.stroke(75,150,75,fade)
            layer.strokeWeight(0.75)
            layer.line(-3.75,-1.5,0.75,-1.5)
            layer.line(-3.75,1.5,0.75,1.5)
            layer.line(-3.75,-1.5,-3.75,1.5)
            layer.line(0.75,-3.75,5.25,0)
            layer.line(0.75,3.75,5.25,0)
            layer.line(0.75,-3.75,0.75,-1.5)
            layer.line(0.75,3.75,0.75,1.5)
            layer.fill(175,200,185,fade)
            layer.noStroke()
            layer.quad(0,0,-3,-3,0,-6,3,-3)
            layer.quad(0,0,-1.2*constants.sqrt2,1.2*constants.sqrt2,0,2.4*constants.sqrt2,1.2*constants.sqrt2,1.2*constants.sqrt2)
            layer.arc(0,2.4*constants.sqrt2,4.8,4.8,-45,225)
        break
        case 757:
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,4,5,5,2,2,0)
            layer.fill(175,200,185,fade)
            layer.noStroke()
            layer.quad(0,0,-3,-3,0,-6,3,-3)
            layer.quad(0,0,-1.2*constants.sqrt2,1.2*constants.sqrt2,0,2.4*constants.sqrt2,1.2*constants.sqrt2,1.2*constants.sqrt2)
            layer.arc(0,2.4*constants.sqrt2,4.8,4.8,-45,225)
        break
        case 758:
            layer.stroke(150,0,200,fade)
            layer.strokeWeight(0.5)
            regPoly(layer,0,0,6,4,4,30)
            layer.line(-10/3,-2/3*constants.sqrt3,10/3,-2/3*constants.sqrt3)
            layer.line(-10/3,2/3*constants.sqrt3,10/3,2/3*constants.sqrt3)
            layer.fill(175,200,185,fade)
            layer.noStroke()
            layer.quad(0,0,-3,-3,0,-6,3,-3)
            layer.quad(0,0,-1.2*constants.sqrt2,1.2*constants.sqrt2,0,2.4*constants.sqrt2,1.2*constants.sqrt2,1.2*constants.sqrt2)
            layer.arc(0,2.4*constants.sqrt2,4.8,4.8,-45,225)
        break
        case 759:
            layer.fill(255,50,50,fade)
            layer.quad(0,6,-3.5,2.5,0,-8,3.5,2.5)
            layer.fill(255,255,50,fade)
            layer.triangle(0,0,-4,-4,-4,4)
            layer.triangle(5,0,1,-4,1,4)
        break
        case 760:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(200,255,255,fade)
            layer.quad(-1.5,-2,-2.5,0,-1.5,2,-0.5,0)
            layer.quad(1.5,-2,2.5,0,1.5,2,0.5,0)
            layer.ellipse(0,0,1)
        break
        case 761:
            layer.fill(150,175,200,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,3,5,-1.5,1,-1.5)
        break
        case 762:
            displayMtgManaSymbol(layer,0,0,-1,0,0.4,fade,-1,[])
            layer.fill(30,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
            layer.triangle(0,-7.5,-1,-9.5,1,-9.5)
        break
        case 763:
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,14,14)
            layer.line(-3.5*constants.sqrt2,3.5*constants.sqrt2,3.5*constants.sqrt2,-3.5*constants.sqrt2)
        break
        case 764:
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
            layer.fill(40,fade)
            layer.noStroke()
            layer.ellipse(0,8,2)
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,14,14)
            layer.line(-3.5*constants.sqrt2,3.5*constants.sqrt2,3.5*constants.sqrt2,-3.5*constants.sqrt2)
        break
        case 765:
            layer.fill(200,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(120,135,150,fade)
            layer.triangle(-1.5,2,-1.5,-2,-5.5,0)
            layer.triangle(1.5,-2,1.5,2,5.5,0)
        break
        case 766:
            layer.stroke(255,fade)
            layer.strokeWeight(0.3)
            regPoly(layer,0,0,6,5,5,0)
            regPoly(layer,0,0,6,5.8,5.8,30)
        break
        case 767:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.triangle(-2,4,2,4,0,7)
            layer.stroke(240,240,160,fade)
            layer.strokeWeight(0.5)
            layer.noFill()
            regTriangle(layer,0,0,4,4,0)
            regTriangle(layer,0,-3,2,2,60)
            regTriangle(layer,-1.5*constants.sqrt3,1.5,2,2,60)
            regTriangle(layer,1.5*constants.sqrt3,1.5,2,2,60)
        break
        case 768:
            layer.fill(255,200,50)
            layer.rect(-3,4,2)
            layer.triangle(-2,3,-2,5,5,4)
            layer.triangle(-4,3,-2,5,5,-4)
            layer.rect(0,-5,6,1)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 769:
            layer.fill(255,200,50)
            layer.rect(-3,4,2)
            layer.triangle(-2,3,-2,5,5,4)
            layer.triangle(-4,3,-2,5,5,-4)
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 770:
            layer.fill(225,25,25,fade)
            regStar(layer,0,0,5,6,6,2.5,2.5,180)
            layer.stroke(255,255,50,fade)
            layer.noFill()
            layer.strokeWeight(1)
            layer.ellipse(0,0,12)
        break
        case 771:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.triangle(0,-7,-1,-9,1,-9)
            layer.triangle(0,-9.5,-1,-11.5,1,-11.5)
            layer.triangle(0,-12,-1,-14,1,-14)
        break
        case 772:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.triangle(0,-7,-1,-9,1,-9)
            layer.triangle(0,-9.5,-1,-11.5,1,-11.5)
            layer.triangle(0,-12,-1,-14,1,-14)
            layer.triangle(0,-14.5,-1,-16.5,1,-16.5)
        break
        case 773:
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
            layer.fill(30,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
            layer.triangle(0,-7.5,-1,-9.5,1,-9.5)
            layer.triangle(0,-10,-1,-12,1,-12)
        break
        case 774:
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
            layer.fill(30,fade)
            layer.triangle(0,-5,-1,-7,1,-7)
            layer.triangle(0,-7.5,-1,-9.5,1,-9.5)
            layer.triangle(0,-10,-1,-12,1,-12)
            layer.triangle(0,-12.5,-1,-14.5,1,-14.5)
        break
        case 775:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.stroke(200,255,255,fade)
            layer.strokeWeight(1.5)
            layer.noFill()
            layer.ellipse(0,0,8)
        break
        case 776:
            /*layer.fill(255,50,50,fade)
            layer.triangle(-2,-6,-4,3,0,3)
            layer.ellipse(3,0,4,4)*/
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.stroke(255,255,150,fade)
            layer.strokeWeight(1)
            for(let a=0,la=5;a<la;a++){
                layer.rotate(72)
                layer.line(0,0,0,5)
                layer.line(0,5,-2,4)
            }
        break
        case 777:
            layer.fill(200,fade)
            regStar(layer,0,0,5,6,6,2.5,2.5,180)
            layer.fill(255,25,25,fade)
            regStar(layer,0,0,5,5,5,1.5,1.5,180)
            layer.fill(200,fade)
            regStar(layer,0,0,5,4,4,0.5,0.5,180)
        break
        case 778:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.fill(200,fade)
            regStar(layer,0,0,5,6,6,2.5,2.5,180)
            layer.fill(225,25,25,fade)
            regStar(layer,0,0,5,5,5,1.5,1.5,180)
        break
        case 779:
            layer.fill(225,fade)
            layer.ellipse(0,0,10)
            layer.fill(0,fade)
            layer.arc(0,2,6,3,-180,0)
        break
        case 780:
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-2.5,0,0,-3.125,2.5,0,0,3.125)
            layer.fill(225,255,255,fade)
            layer.quad(-2,0,0,-2.5,2,0,0,2.5)
        break
        case 781:
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
            displayMtgManaSymbol(layer,0,0,6,0,0.2,fade,2,[1])
        break
        case 782:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 783:
            layer.fill(60,fade)
            layer.rect(0,0,4,1.2)
            layer.rect(0,-2,7,1.2)
            layer.rect(0,2,7,1.2)
            layer.rect(0,-4,4,1.2)
            layer.rect(0,4,4,1.2)
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 784:
            layer.fill(225,25,25,fade)
            regStar(layer,-3,0,5,3,3,1.25,1.25,180)
            layer.stroke(255,255,50,fade)
            layer.noFill()
            layer.strokeWeight(0.5)
            layer.ellipse(-3,0,6)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(3,3,1.5,-1.5,4.5,-1.5)
        break
        case 785:
            layer.fill(225,25,25,fade)
            regStar(layer,-3,0,5,3,3,1.25,1.25,180)
            layer.stroke(255,255,50,fade)
            layer.noFill()
            layer.strokeWeight(0.5)
            layer.ellipse(-3,0,6)
            layer.noStroke()
            layer.fill(0,150,255,fade)
            layer.triangle(3,3,1.5,-1.5,4.5,-1.5)
        break
        case 786:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(25,225,175,fade)
            layer.quad(-0.5,0,-0.5,2,-2.5,0,-2.5,-2)
            layer.quad(0.5,0,0.5,-2,2.5,0,2.5,2)
        break
        case 787:
            layer.fill(25,225,175,fade)
            layer.quad(-0.5,0,-0.5,2,-2.5,0,-2.5,-2)
            layer.quad(0.5,0,0.5,-2,2.5,0,2.5,2)
            layer.fill(200,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
        break
        case 788:
            layer.rotate(45)
            layer.stroke(200,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,4,10)
            layer.stroke(50,225,100,fade)
            layer.line(-4,1,4,-1)
            layer.rotate(-45)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 789:
            layer.fill(175,200,185,fade)
            layer.noStroke()
            layer.quad(0,0,-3,-3,0,-6,3,-3)
            layer.quad(0,0,-1.2*constants.sqrt2,1.2*constants.sqrt2,0,2.4*constants.sqrt2,1.2*constants.sqrt2,1.2*constants.sqrt2)
            layer.arc(0,2.4*constants.sqrt2,4.8,4.8,-45,225)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 790:
            layer.fill(50,0,150,fade)
            layer.triangle(-0.5,-2,-0.5,1,-4,-4)
            layer.triangle(-0.5,2,-0.5,-1,-3.5,3.5)
            layer.triangle(0.5,-2,0.5,1,4,-4)
            layer.triangle(0.5,2,0.5,-1,3.5,3.5)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 791:
            layer.fill(50,0,150,fade)
            layer.triangle(-0.5,-2,-0.5,1,-4,-4)
            layer.triangle(-0.5,2,-0.5,-1,-3.5,3.5)
            layer.triangle(0.5,-2,0.5,1,4,-4)
            layer.triangle(0.5,2,0.5,-1,3.5,3.5)
            layer.triangle(-1,4,1,4,0,6)
        break
        case 792:
            layer.fill(50,0,150,fade)
            layer.triangle(-0.5,-2,-0.5,1,-4,-4)
            layer.triangle(-0.5,2,-0.5,-1,-3.5,3.5)
            layer.triangle(0.5,-2,0.5,1,4,-4)
            layer.triangle(0.5,2,0.5,-1,3.5,3.5)
        break
        case 793:
            layer.fill(0,150,255,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.rect(-3,2,3,3)
            layer.quad(-4.5,-2,-3,-0.5,-1.5,-2,-3,-3.5)
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 794:
            layer.fill(225,25,25,fade)
            regStar(layer,0,0,5,6,6,2.5,2.5,180)
            layer.fill(150,0,0,fade)
            layer.triangle(4.5,0,0,-1,0,1)
            layer.triangle(1.5,-3,-3,-4,-3,-2)
            layer.triangle(1.5,3,-3,2,-3,4)
        break
        case 795:
            layer.stroke(150,0,200,fade)
            layer.strokeWeight(0.5)
            regPoly(layer,0,0,6,4,4,30)
            layer.line(-10/3,-2/3*constants.sqrt3,10/3,-2/3*constants.sqrt3)
            layer.line(-10/3,2/3*constants.sqrt3,10/3,2/3*constants.sqrt3)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,-0.5,4.5,6,1)
            layer.noStroke()
            layer.fill(150,0,200)
            layer.triangle(-1.5,4.5,1.5,4.5,0,6.5)
        break
        case 796:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(225,25,25,fade)
            regStar(layer,0,0,5,3,3,1.25,1.25,180)
        break
        case 797:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(225,25,25,fade)
            regStar(layer,0,0,5,6,6,2.5,2.5,180)
        break
        case 798:
            layer.fill(225,25,25,fade)
            regStar(layer,0,0,5,6,6,2.5,2.5,180)
            layer.fill(25,175,25,fade)
            regTriangle(layer,0,0,4.5,4.5,30)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 799:
            layer.fill(225,25,25,fade)
            regStar(layer,0,0,5,6,6,2.5,2.5,180)
            layer.fill(25,225,225,fade)
            regStar(layer,0,0,5,3.6,3.6,1.5,1.5,180)
        break
        case 800:
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-2,3,2,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(-90)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,2,3,-2,3)
        break
        case 801:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 802:
            layer.fill(225,fade)
            layer.ellipse(0,0,10)
            layer.fill(0,fade)
            layer.arc(0,0.5,6,3,0,180)
        break
        case 803:
            layer.fill(255,fade)
            layer.arc(0,0,10,10,-180,0)
            layer.fill(89,84,89,fade)
            layer.arc(0,0,10,10,0,180)
            layer.ellipse(2.5,0,5)
            layer.fill(255,fade)
            layer.ellipse(-2.5,0,5)
            layer.ellipse(2.5,0,1.5)
            layer.fill(89,84,89,fade)
            layer.ellipse(-2.5,0,1.5)
            layer.fill(255,255,150,fade)
            layer.quad(-6,-6,1,-1,6,6,-1,1)
            layer.quad(-1,-1,2,-2,1,1,-2,2)
            layer.fill(175,100,0,fade)
            for(let a=0,la=8;a<la;a++){
                layer.ellipse(4*lsin(a*45),4*lcos(a*45),2.5)
            }
        break
        case 804:
            layer.fill(175,200,185,fade)
            layer.noStroke()
            layer.quad(0,0,-3,-3,0,-6,3,-3)
            layer.quad(0,0,-1.2*constants.sqrt2,1.2*constants.sqrt2,0,2.4*constants.sqrt2,1.2*constants.sqrt2,1.2*constants.sqrt2)
            layer.arc(0,2.4*constants.sqrt2,4.8,4.8,-45,225)
            for(let a=0,la=5;a<la;a++){
                layer.rotate(72)
                layer.fill(...[[150,0,0],[150,175,200],[75,150,75],[255,255,200],[150,0,200]][a])
                layer.quad(0,0,0,3,lsin(36)*5,lcos(36)*5,lsin(72)*3,lcos(72)*3)
            }
        break
        case 805:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.rect(-1,-5,1,3)
            layer.rect(1,-5,1,3)
        break
        case 806:
            layer.stroke(225,75,25,fade)
            layer.strokeWeight(1.5)
            layer.point(0,0)
            layer.ellipse(0,0,6,6)
            layer.line(0,-3,0,-5)
            layer.line(-3,0,-5,0)
            layer.line(0,3,0,5)
            layer.line(3,0,5,0)
            layer.noStroke()
            layer.fill(225,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 807:
            layer.fill(200,150,100,fade)
            layer.rect(0,0,6,8)
            layer.beginShape()
            layer.vertex(-3,-3)
            layer.bezierVertex(-3,-4,-2,-5,-1,-5)
            layer.vertex(5,-5)
            layer.bezierVertex(4,-5,3,-4,3,-3)
            layer.endShape()
            layer.beginShape()
            layer.vertex(3,3)
            layer.bezierVertex(3,4,2,5,1,5)
            layer.vertex(-5,5)
            layer.bezierVertex(-4,5,-3,4,-3,3)
            layer.endShape()
            layer.fill(200,255,100,fade)
            layer.triangle(-0.5,4,-0.5,-4,-4,-4)
            layer.triangle(0.5,-4,0.5,4,4,4)
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 808:
            layer.fill(100,fade)
            layer.rect(-4,1,2,6)
            layer.rect(2,-1,10,2)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 809:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(225,fade)
            layer.rect(-1,-1.25,3,1.5)
            layer.triangle(0.5,-0.5,0.5,-3,3,-0.5)
            layer.rect(1,1.25,3,1.5)
            layer.triangle(-0.5,0.5,-0.5,3,-3,0.5)
        break
        case 810:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.triangle(0,3.5,-1,6.5,1,6.5)
            layer.triangle(0,7,-1,10,1,10)
        break
        case 811:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.triangle(0,3.5,-1,6.5,1,6.5)
            layer.triangle(0,7,-1,10,1,10)
            layer.triangle(0,10.5,-1,13.5,1,13.5)
        break
        case 812:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(225,0,225,fade)
            layer.quad(-2,0,0,-2,-2,-4,-4,-2)
            layer.quad(2,0,0,2,2,4,4,2)
        break
        case 813:
            layer.fill(255,50,50,fade)
            layer.triangle(-0.25,-4,-5.25,0,-0.25,4)
            layer.triangle(0.25,-4,5.25,0,0.25,4)
            layer.triangle(-1.5,-4.5,0,-7,1.5,-4.5)
        break
        case 814:
            layer.fill(255,50,50,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-4,-6,0,-1,4)
            layer.triangle(1,-4,6,0,1,4)
            layer.triangle(-1.5,-4.5,0,-7,1.5,-4.5)
        break
        case 815:
            layer.fill(255,50,50,fade)
            layer.rect(-0.75,0,1,8)
            layer.rect(0.75,0,1,8)
            layer.triangle(-1.75,-4,-6.75,0,-1.75,4)
            layer.triangle(1.75,-4,6.75,0,1.75,4)
            layer.triangle(-1.5,-4.5,0,-7,1.5,-4.5)
        break
        case 816:
            layer.fill(255,255,150,fade)
            layer.quad(-6,-6,1,-1,6,6,-1,1)
            layer.quad(-1,-1,2,-2,1,1,-2,2)
            layer.fill(175,100,0,fade)
            for(let a=0,la=8;a<la;a++){
                layer.ellipse(4*lsin(a*45),4*lcos(a*45),2.5)
            }
            layer.fill(255,150,255,fade)
            layer.ellipse(0,0,3)
        break
        case 817:
            layer.fill(150,0,0,fade)
            halfRegStar(layer,0,0,4,6,6,3.6,3.6,0)
            layer.fill(0,100,200,fade)
            halfRegStar(layer,0,0,4,6,6,3.6,3.6,180)
            layer.fill(225,0,225,fade)
            layer.quad(-2,0,0,-2,2,0,0,2)
        break
        case 818:
            layer.fill(125,175,255,fade*0.8)
            layer.ellipse(0,0,6)
            regStar(layer,0,0,5,6,6,2.25,2.25,36)
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 819:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(125,175,255,fade*0.8)
            layer.ellipse(0,0,6)
            regStar(layer,0,0,5,6,6,2.25,2.25,36)
        break
        case 820:
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
            layer.fill(125,175,255,fade*0.8)
            layer.ellipse(0,0,6)
            regStar(layer,0,0,5,6,6,2.25,2.25,36)
        break
        case 821:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.stroke(100,255,255,fade)
            layer.strokeWeight(1.2)
            layer.quad(-2.4,0,0,-2.4,2.4,0,0,2.4)
            layer.strokeWeight(0.6)
            layer.quad(-4.2,0,0,-4.2,4.2,0,0,4.2)
            layer.fill(100,fade)
            layer.noStroke()
            layer.triangle(-4,-2,-4,2,6,0)
        break
        case 822:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.stroke(100,255,255,fade)
            layer.strokeWeight(1.2)
            layer.quad(-2.4,0,0,-2.4,2.4,0,0,2.4)
            layer.strokeWeight(0.6)
            layer.quad(-4.2,0,0,-4.2,4.2,0,0,4.2)
            layer.fill(100,fade)
            layer.noStroke()
            layer.triangle(-2,4,2,4,0,-6)
        break
        case 823:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            /*layer.stroke(120,40,30,fade)
            layer.strokeWeight(1.2)
            layer.ellipse(0,0,4.8)
            layer.strokeWeight(1.8)
            layer.line(-3,-3,3,-3)
            layer.line(-3,3,3,3)*/
            layer.stroke(120,40,30,fade)
            layer.strokeWeight(1.2)
            layer.ellipse(0,0,4.8)
            layer.strokeWeight(1.8)
            layer.line(-4.2,0,0,-4.2)
            layer.line(4.2,0,0,4.2)
            layer.point(0,0)
            layer.fill(100,fade)
            layer.noStroke()
            layer.triangle(-2,4,2,4,0,-6)
        break
        case 824:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.stroke(180,150,180,fade)
            layer.strokeWeight(1.2)
            layer.arc(0,-1.8,3.6,3.6,-180,0)
            layer.arc(1.8,0,3.6,3.6,-90,90)
            layer.arc(0,1.8,3.6,3.6,0,180)
            layer.arc(-1.8,0,3.6,3.6,90,270)
            layer.point(0,0)
            layer.fill(100,fade)
            layer.noStroke()
            layer.triangle(-4,-2,-4,2,6,0)
        break
        case 825:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.stroke(255,100,100,fade)
            layer.strokeWeight(1.8)
            layer.line(-3.6,0,3.6,0)
            layer.line(-1.2,-1.8,-1.2,1.8)
            layer.line(1.2,-1.8,1.2,1.8)
            layer.fill(100,fade)
            layer.noStroke()
            layer.triangle(-4,-2,-4,2,6,0)
        break
        case 826:
            layer.fill(40,fade)
            layer.ellipse(0,0,10)
            layer.stroke(240,fade)
            layer.strokeWeight(1)
            layer.line(2.25,-3,-2.25,3)
            layer.line(-2.25,-3,2.25,3)
            layer.line(-2.25,-3,-3,-2.5)
            layer.line(2.25,3,3,2.5)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 827:
            layer.fill(150,175,200,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
        break
        case 828:
            layer.stroke(60,fade)
            layer.strokeWeight(0.5)
            layer.rect(-2,-2,3,3)
            layer.rect(2,-2,3,3)
            layer.rect(-2,2,3,3)
            layer.rect(2,2,3,3)
            layer.rect(0,0,9,9)
            layer.noStroke()
            layer.fill(60,fade)
            layer.rect(0,6.5,2)
        break
        case 829:
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.fill(180,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 830:
            layer.fill(150,175,200,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.fill(180,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 831:
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.fill(60,fade)
            layer.rect(0,0,4)
            layer.triangle(-2.5,-2,-2.5,2,-4.5,-2)
            layer.triangle(2.5,2,2.5,-2,4.5,2)
        break
        case 832:
            layer.fill(150,175,200,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.fill(60,fade)
            layer.rect(0,0,4)
            layer.triangle(-2.5,-2,-2.5,2,-4.5,-2)
            layer.triangle(2.5,2,2.5,-2,4.5,2)
        break
        case 833:
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.fill(225,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 834:
            layer.fill(150,175,200,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.fill(225,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 835:
            layer.fill(240,150,60,fade)
            layer.ellipse(-2,-3.5,4)
            layer.beginShape()
            layer.vertex(-2+constants.sqrt2,-3.5-constants.sqrt2)
            layer.vertex(-2-constants.sqrt2,-3.5+constants.sqrt2)
            layer.vertex(0.5,0.5)
            layer.vertex(-3,5.5)
            layer.vertex(3,0.5)
            layer.endShape()
        break
        case 836:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(225,fade)
            layer.rect(0,0,1,10)
            layer.arc(-1.5,0,4,10,90,270)
            layer.arc(1.5,0,4,10,-90,90)
        break
        case 837:
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.fill(225,fade)
            layer.rect(0,0,1,10)
            layer.arc(-1.5,0,4,10,90,270)
            layer.arc(1.5,0,4,10,-90,90)
        break
        case 838:
            layer.rotate(-45)
            layer.fill(200,fade)
            layer.rect(0,0,3,10,1.5)
            layer.fill(240,240,160,fade)
            layer.rect(-3.5,0,2,8,1)
            layer.rect(3.5,0,2,8,1)
        break
        case 839:
            layer.fill(240,240,160,fade)
            layer.rect(0,7.5,2)
            layer.rotate(-45)
            layer.rect(-3.5,0,2,8,1)
            layer.rect(3.5,0,2,8,1)
            layer.fill(200,fade)
            layer.rect(0,0,3,10,1.5)
        break
        case 840:
            layer.fill(200,180,100,fade)
            layer.ellipse(0,0,9)
            layer.fill(0,fade)
            layer.ellipse(0,0,3)
            layer.rect(0,1.5,1,3,0.5)
        break
        case 841:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(200,180,100,fade)
            layer.ellipse(0,0,6)
            layer.fill(0,fade)
            layer.ellipse(0,0,2)
            layer.rect(0,1,2/3,2,1/3)
        break
        case 842:
            layer.fill(200,180,100,fade)
            for(let a=0,la=3;a<la;a++){
                layer.rotate(120)
                layer.rect(0,-2.4,0.3,4.8)
                layer.quad(0,-4,-0.5,-4.8,0,-7.2,0.5,-4.8)
            }
            layer.fill(180,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 843:
            layer.fill(240,150,60,fade)
            layer.rect(0,-3,6,1.5)
            layer.triangle(0,-1.5,-2.5,2.5,2.5,2.5)
            layer.fill(200,255,255,fade)
            layer.quad(-1.5,0,0,-2,1.5,0,0,2)
        break
        case 844:
            layer.fill(240,240,160,fade)
            layer.rect(0,7.5,2)
            layer.triangle(0,9,-1,12,1,12)
            layer.rotate(-45)
            layer.rect(-3.5,0,2,8,1)
            layer.rect(3.5,0,2,8,1)
            layer.fill(200,fade)
            layer.rect(0,0,3,10,1.5)
        break
        case 845:
            layer.fill(240,240,160,fade)
            layer.rect(0,7.5,2)
            layer.triangle(0,9,-1,12,1,12)
            layer.triangle(0,12.5,-1,15.5,1,15.5)
            layer.rotate(-45)
            layer.rect(-3.5,0,2,8,1)
            layer.rect(3.5,0,2,8,1)
            layer.fill(200,fade)
            layer.rect(0,0,3,10,1.5)
        break
        case 846:
            layer.fill(240,240,160,fade)
            layer.rect(0,7.5,2)
            layer.triangle(0,9,-1,12,1,12)
            layer.triangle(0,12.5,-1,15.5,1,15.5)
            layer.triangle(0,16,-1,19,1,19)
            layer.rotate(-45)
            layer.rect(-3.5,0,2,8,1)
            layer.rect(3.5,0,2,8,1)
            layer.fill(200,fade)
            layer.rect(0,0,3,10,1.5)
        break
        case 847:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(200,180,100,fade)
            layer.ellipse(0,0,9)
            layer.fill(0,fade)
            layer.ellipse(0,0,3)
            layer.rect(0,1.5,1,3,0.5)
        break
        case 848:
			layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(200,180,100,fade)
            layer.ellipse(0,0,6)
            layer.fill(0,fade)
            layer.ellipse(0,0,2)
            layer.rect(0,1,2/3,2,1/3)
        break
        case 849:
			layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(200,180,100,fade)
            layer.ellipse(0,0,6)
            layer.fill(0,fade)
            layer.ellipse(0,0,2)
            layer.rect(0,1,2/3,2,1/3)
        break
        case 850:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(-3,3,3,3,0,-6)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,8)
            layer.line(-2*constants.sqrt2,2*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
        break
        case 851:
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,8,5,5,3,3,0,0)
            layer.stroke(150,0,200,fade)
            layer.strokeWeight(0.5)
            regPoly(layer,0,0,6,4,4,30)
            layer.line(-10/3,-2/3*constants.sqrt3,10/3,-2/3*constants.sqrt3)
            layer.line(-10/3,2/3*constants.sqrt3,10/3,2/3*constants.sqrt3)
        break
        case 852:
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.4,-8)
            layer.vertex(-3.2,1.2)
            layer.vertex(0.2,1.2)
            layer.vertex(-0.4,8)
            layer.vertex(3.2,-1.2)
            layer.vertex(-0.4,-1.2)
            layer.endShape()
            layer.triangle(0,-9,-1,-11.5,1,-11.5)
        break
        case 853:
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.4,-8)
            layer.vertex(-3.2,1.2)
            layer.vertex(0.2,1.2)
            layer.vertex(-0.4,8)
            layer.vertex(3.2,-1.2)
            layer.vertex(-0.4,-1.2)
            layer.endShape()
            layer.triangle(0,-9,-1,-11.5,1,-11.5)
            layer.triangle(0,-12,-1,-14.5,1,-14.5)
        break
        case 854:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.fill(80,fade)
            layer.ellipse(5,-2,3)
            layer.ellipse(5,2,3)
        break
        case 855:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
        break
        case 856:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-1.5,-4.5,1.5)
        break
        case 857:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-1.5,-4.5,1.5)
        break
        case 858:
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-1.5,-4.5,1.5)
        break
        case 859:
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(200,fade)
            layer.rect(0,0,2,6)
            layer.rect(0,0,6,2)
        break
        case 860:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(200,fade)
            layer.rect(0,0,2,6)
            layer.rect(0,0,6,2)
        break
        case 861:
            layer.stroke(60,fade)
            layer.strokeWeight(0.75)
            layer.rect(-0.5,-0.5,6,8,1)
            layer.rect(0.5,0.5,6,8,1)
            layer.noStroke()
            layer.fill(240,fade)
            layer.quad(0,-4.5,-1.5,-6,0,-7.5,1.5,-6)
        break
        case 862:
            layer.stroke(60,fade)
            layer.strokeWeight(0.75)
            layer.rect(-0.5,-0.5,6,8,1)
            layer.rect(0.5,0.5,6,8,1)
            layer.noStroke()
            layer.fill(240,fade)
            layer.rect(0,0,1,8)
            layer.quad(0,-4.5,-1.5,-6,0,-7.5,1.5,-6)
        break
        case 863:
            layer.stroke(60,fade)
            layer.strokeWeight(0.75)
            layer.rect(-0.5,-0.5,6,8,1)
            layer.rect(0.5,0.5,6,8,1)
            layer.noStroke()
            layer.fill(240,fade)
            layer.rect(-0.75,0,1,8)
            layer.rect(0.75,0,1,8)
            layer.quad(0,-4.5,-1.5,-6,0,-7.5,1.5,-6)
        break
        case 864:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(225,75,75,fade)
            regTriangle(layer,-2.5,0,2,2,0)
            layer.fill(225,75,225,fade)
            regTriangle(layer,0,-2.5,2,2,30)
            layer.fill(225,150,75,fade)
            regTriangle(layer,2.5,0,2,2,60)
            layer.fill(225,225,75,fade)
            regTriangle(layer,0,2.5,2,2,90)
        break
        case 865:
            layer.fill(0,150,255,fade)
            layer.ellipse(0,0,8)
            layer.rect(-6,0,3,3)
            for(let a=0,la=4;a<la;a++){
                layer.rotate(90)
                layer.triangle(0,-2,-2,0,-6,-6)
            }
            layer.fill(50,255,255,fade)
            layer.ellipse(0,0,4,4)
            for(let a=0,la=4;a<la;a++){
                layer.rotate(90)
                layer.triangle(0,-1,-1,0,-4,-4)
            }
        break
        case 866:
            layer.fill(200,fade)
            layer.ellipse(0,0,11)
            layer.fill(150,fade)
            layer.triangle(0,0,-6,0,0,-6)
            layer.triangle(0,0,6,0,0,6)
            layer.fill(125,fade)
            layer.triangle(0,0,-6,0,0,6)
            layer.triangle(0,0,6,0,0,-6)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 867:
            layer.fill(150,0,200,fade)
            layer.quad(-5,-0.5,5,-0.5,2.5,-2.5*constants.sqrt3,-2.5,-2.5*constants.sqrt3)
            layer.quad(-5,0.5,5,0.5,2.5,2.5*constants.sqrt3,-2.5,2.5*constants.sqrt3)
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 868:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.fill(240,fade)
            layer.quad(0,-4.5,-1.5,-6,0,-7.5,1.5,-6)
        break
        case 869:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.fill(240,fade)
            layer.rect(0,0,1,8)
            layer.quad(0,-4.5,-1.5,-6,0,-7.5,1.5,-6)
        break
        case 870:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.fill(240,fade)
            layer.rect(-0.75,0,1,8)
            layer.rect(0.75,0,1,8)
            layer.quad(0,-4.5,-1.5,-6,0,-7.5,1.5,-6)
        break
        case 871:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(0.8)
            layer.rect(0,-2,3.6,4.8,0.8)
            layer.noStroke()
            layer.fill(200,fade)
            layer.triangle(0,3,-6,3,-3,1)
            layer.triangle(0,3,6,3,3,1)
        break
        case 872:
            layer.stroke(150,0,200,fade)
            layer.strokeWeight(0.5)
            regPoly(layer,0,0,6,4,4,30)
            layer.line(-10/3,-2/3*constants.sqrt3,10/3,-2/3*constants.sqrt3)
            layer.line(-10/3,2/3*constants.sqrt3,10/3,2/3*constants.sqrt3)
            layer.scale(0.6)
            layer.noStroke()
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.stroke(150,0,200,fade)
            layer.strokeWeight(0.5)
            layer.noFill()
            regPoly(layer,0,0,6,4,4,30)
            layer.line(-10/3,-2/3*constants.sqrt3,10/3,-2/3*constants.sqrt3)
            layer.line(-10/3,2/3*constants.sqrt3,10/3,2/3*constants.sqrt3)
        break
        case 873:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 874:
            layer.stroke(150,0,200,fade)
            layer.strokeWeight(0.5)
            regPoly(layer,0,0,6,4,4,30)
            layer.line(-10/3,-2/3*constants.sqrt3,10/3,-2/3*constants.sqrt3)
            layer.line(-10/3,2/3*constants.sqrt3,10/3,2/3*constants.sqrt3)
            layer.scale(0.6)
            layer.noStroke()
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.stroke(150,0,200,fade)
            layer.strokeWeight(0.5)
            layer.noFill()
            regPoly(layer,0,0,6,4,4,30)
            layer.line(-10/3,-2/3*constants.sqrt3,10/3,-2/3*constants.sqrt3)
            layer.line(-10/3,2/3*constants.sqrt3,10/3,2/3*constants.sqrt3)
        break
        case 875:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
        break
        case 876:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
            layer.stroke(150,fade)
            layer.strokeWeight(2)
            layer.line(-4,-4,4,4)
        break
        case 877:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
            layer.scale(0.8)
            layer.noStroke()
            layer.fill(200,fade)
            layer.ellipse(0,0,11)
            layer.fill(150,fade)
            layer.triangle(0,0,-6,0,0,-6)
            layer.triangle(0,0,6,0,0,6)
            layer.fill(125,fade)
            layer.triangle(0,0,-6,0,0,6)
            layer.triangle(0,0,6,0,0,-6)
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
        break
        case 878:
            layer.fill(160,180,200,fade)
            layer.rect(-2.5,-2.5,4,4)
            layer.rect(2.5,-2.5,4,4)
            layer.rect(-2.5,2.5,4,4)
            layer.rect(2.5,2.5,4,4)
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 879:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=13;a<la;a++){
                layer.vertex(lsin(240*a/(la-1))*(5-a%2*2.5),lcos(240*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
            layer.stroke(100,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=7;a<la;a++){
                layer.vertex(lsin(-120+120*a/(la-1))*(5-a%2*2.5),lcos(-120+120*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
        break
        case 880:
            layer.fill(255,50,50,fade)
            layer.rect(-4.5,0,2,1.5)
            layer.rect(4.5,0,2,1.5)
            layer.triangle(0,0,-3.5,-2,-3.5,2)
            layer.triangle(0,0,3.5,-2,3.5,2)
        break
        case 881:
            layer.image(graphics.minor[0],-7.5,-4.5,15,9)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 882:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.fill(225,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 883:
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.fill(225,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 884:
            layer.fill(200,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,constants.sqrt2*2,-constants.sqrt2*2,0,-constants.sqrt2*4,-constants.sqrt2*2,-constants.sqrt2*2)
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,5,5,3,3,0)
            layer.fill(75,fade)
            regStar(layer,0,0,6,2,2,6,6,0)
        break
        case 885:
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.triangle(0,3.5,-1,6,1,6)
        break
        case 886:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(150,175,200,fade)
            layer.triangle(-3,0,-5,3,-1,3)
            layer.triangle(3,0,5,3,1,3)
            layer.triangle(-3,0,-5,-3,-1,-3)
            layer.triangle(3,0,5,-3,1,-3)
        break
        case 887:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
            layer.fill(240,120,60,fade)
            layer.quad(0,-4,-4,0,0,4,4,0)
            layer.fill(160,fade)
            layer.beginShape()
            layer.vertex(-6,0)
            layer.vertex(-4,-2)
            layer.vertex(-4,-1)
            layer.vertex(-1,-1)
            layer.vertex(-1,-4)
            layer.vertex(-2,-4)
            layer.vertex(0,-6)
            layer.vertex(2,-4)
            layer.vertex(1,-4)
            layer.vertex(1,-1)
            layer.vertex(4,-1)
            layer.vertex(4,-2)
            layer.vertex(6,0)
            layer.vertex(4,2)
            layer.vertex(4,1)
            layer.vertex(1,1)
            layer.vertex(1,4)
            layer.vertex(2,4)
            layer.vertex(0,6)
            layer.vertex(-2,4)
            layer.vertex(-1,4)
            layer.vertex(-1,1)
            layer.vertex(-4,1)
            layer.vertex(-4,2)
            layer.endShape()
        break
        case 888:
            layer.noFill()
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,2,2,0)
            layer.noStroke()
            layer.fill(180,0,0,fade)
            layer.quad(0,5,-0.8,0,0,-5,0.8,0)
            layer.quad(-1,5,-2,0.4,-4,-4,-3,0.6)
            layer.quad(1,5,2,0.4,4,-4,3,0.6)
        break
        case 889:
            layer.fill(242,204,252,fade)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(255,244,255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,1.6)
                layer.rotate(72)
            }
            layer.fill(115,9,135,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,244,255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(115,9,135,fade)
            layer.ellipse(-2,0,1.2)
            /*layer.fill(255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(89,84,89,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(89,84,89,fade)
            layer.ellipse(-2,0,1.2)*/
            layer.triangle(5.5,-1,5.5,1,7,0)
        break
        case 890:
            layer.fill(242,204,252,fade)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(255,244,255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,1.6)
                layer.rotate(72)
            }
            layer.fill(115,9,135,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,244,255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(115,9,135,fade)
            layer.ellipse(-2,0,1.2)
            /*layer.fill(255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(89,84,89,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(89,84,89,fade)
            layer.ellipse(-2,0,1.2)*/
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 891:
            layer.fill(242,204,252,fade)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(255,244,255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,1.6)
                layer.rotate(72)
            }
            layer.fill(115,9,135,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,244,255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(115,9,135,fade)
            layer.ellipse(-2,0,1.2)
            /*layer.fill(255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(89,84,89,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(89,84,89,fade)
            layer.ellipse(-2,0,1.2)*/
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 892:
            layer.fill(242,204,252,fade)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(255,244,255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,1.6)
                layer.rotate(72)
            }
            layer.fill(115,9,135,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,244,255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(115,9,135,fade)
            layer.ellipse(-2,0,1.2)
            /*layer.fill(255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(89,84,89,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(89,84,89,fade)
            layer.ellipse(-2,0,1.2)*/
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 893:
            layer.fill(242,204,252,fade)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(255,244,255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,1.6)
                layer.rotate(72)
            }
            layer.fill(115,9,135,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,244,255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(115,9,135,fade)
            layer.ellipse(-2,0,1.2)
            /*layer.fill(255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(89,84,89,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(89,84,89,fade)
            layer.ellipse(-2,0,1.2)*/
            layer.fill(255,255,150,fade)
            layer.quad(-6,-6,1,-1,6,6,-1,1)
            layer.quad(-1,-1,2,-2,1,1,-2,2)
            layer.fill(175,100,0,fade)
            for(let a=0,la=8;a<la;a++){
                layer.ellipse(4*lsin(a*45),4*lcos(a*45),2.5)
            }
        break
        case 894:
            layer.fill(242,204,252,fade)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(255,244,255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,1.6)
                layer.rotate(72)
            }
            layer.fill(115,9,135,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,244,255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(115,9,135,fade)
            layer.ellipse(-2,0,1.2)
            /*layer.fill(255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(89,84,89,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(89,84,89,fade)
            layer.ellipse(-2,0,1.2)*/
            layer.fill(240,240,150,fade)
            layer.rect(0,0,9,1)
            layer.triangle(0,-1,-3,-1,-1.5,-3)
            layer.triangle(0,-1,3,-1,1.5,-3)
            layer.triangle(0,1,-3,1,-1.5,3)
            layer.triangle(0,1,3,1,1.5,3)
        break
        case 895:
            layer.fill(242,204,252,fade)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(255,244,255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,1.6)
                layer.rotate(72)
            }
            layer.fill(115,9,135,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,244,255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(115,9,135,fade)
            layer.ellipse(-2,0,1.2)
            /*layer.fill(255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(89,84,89,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(89,84,89,fade)
            layer.ellipse(-2,0,1.2)*/
            layer.fill(200,255,255,fade)
            layer.quad(0,-2,-1,0,0,2,1,0)
            layer.quad(-2.5,-2,-3.5,0,-2.5,2,-1.5,0)
            layer.quad(2.5,-2,3.5,0,2.5,2,1.5,0)
        break
        case 896:
            layer.fill(242,204,252,fade)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(255,244,255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,1.6)
                layer.rotate(72)
            }
            layer.fill(115,9,135,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,244,255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(115,9,135,fade)
            layer.ellipse(-2,0,1.2)
            /*layer.fill(255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(89,84,89,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(89,84,89,fade)
            layer.ellipse(-2,0,1.2)*/
            layer.fill(0,150,0,fade)
            layer.rect(0,0,2,8)
            layer.rect(0,0,8,2)
            layer.fill(200,255,255,fade)
            layer.quad(0,-2,-1,0,0,2,1,0)
            layer.quad(-2.5,-2,-3.5,0,-2.5,2,-1.5,0)
            layer.quad(2.5,-2,3.5,0,2.5,2,1.5,0)
        break
        case 897:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.triangle(-4.5,-0.5,-4.5,0.5,-6,0)
            layer.triangle(4.5,-0.5,4.5,0.5,6,0)
            layer.rect(0,5,3,1)
        break
        case 898:
            layer.fill(150,0,200,fade)
            layer.triangle(-1.5,5,1.5,5,0,6.5)
            layer.noFill()
            layer.stroke(150,0,200,fade)
            layer.strokeWeight(0.5)
            regPoly(layer,0,0,6,4,4,30)
            layer.line(-10/3,-2/3*constants.sqrt3,10/3,-2/3*constants.sqrt3)
            layer.line(-10/3,2/3*constants.sqrt3,10/3,2/3*constants.sqrt3)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(200,255,255,fade)
            layer.noStroke()
            layer.quad(-2.4,0,0,-3,2.4,0,0,3)
        break
        case 899:
            layer.fill(150,fade)
            layer.triangle(0,0,-6,0,0,-6)
            layer.triangle(0,0,6,0,0,6)
            layer.fill(125,fade)
            layer.triangle(0,0,-6,0,0,6)
            layer.triangle(0,0,6,0,0,-6)
            layer.fill(100,fade)
            layer.triangle(-3,-1.5,-3,1.5,6,0)
        break
        case 900:
            layer.fill(40,fade)
            layer.ellipse(0,0,10)
            layer.stroke(240,fade)
            layer.strokeWeight(1)
            layer.line(2.25,-3,-2.25,3)
            layer.line(-2.25,-3,2.25,3)
            layer.line(-2.25,-3,-3,-2.5)
            layer.line(2.25,3,3,2.5)
            layer.noStroke()
            layer.fill(150,175,200,fade)
			layer.triangle(-3,-1.8,3,-1.8,0,-3.6)
			layer.arc(0,-1.8,6,9.6,0,180)
        break
        case 901:
            layer.fill(255,255,50,fade)
            layer.rotate(-15)
            layer.beginShape()
            layer.vertex(0.4,-8)
            layer.vertex(-3.2,1.2)
            layer.vertex(0.4,1.2)
            layer.vertex(-0.4,8)
            layer.vertex(3.2,-1.2)
            layer.vertex(-0.4,-1.2)
            layer.endShape()
            layer.rotate(30)
            layer.beginShape()
            layer.vertex(0.4,-8)
            layer.vertex(-3.2,1.2)
            layer.vertex(0.4,1.2)
            layer.vertex(-0.4,8)
            layer.vertex(3.2,-1.2)
            layer.vertex(-0.4,-1.2)
            layer.endShape()
            layer.rotate(-15)
            layer.fill(180,0,0,fade)
            layer.quad(0,5,-0.8,0,0,-5,0.8,0)
            layer.quad(-1,5,-2,0.4,-4,-4,-3,0.6)
            layer.quad(1,5,2,0.4,4,-4,3,0.6)
        break
        case 902:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(100,255,255,fade)
            layer.triangle(0,-0.5,-2,-3,2,-3)
            layer.triangle(0,0.5,-2,3,2,3)
            layer.fill(255,100,255,fade)
            layer.triangle(-0.5,0,-3,-2,-3,2)
            layer.triangle(0.5,0,3,-2,3,2)
        break
        case 903:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,5,5,3,3,0)
        break
        case 904:
            layer.fill(150,175,200,fade)
            layer.triangle(-0.25,-4,-5.25,0,-0.25,4)
            layer.triangle(0.25,-4,5.25,0,0.25,4)
            layer.triangle(-1.5,-4.5,0,-7,1.5,-4.5)
        break
        case 905:
            layer.fill(150,175,200,fade)
            layer.rect(0,0,1,8)
            layer.triangle(-1,-4,-6,0,-1,4)
            layer.triangle(1,-4,6,0,1,4)
            layer.triangle(-1.5,-4.5,0,-7,1.5,-4.5)
        break
        case 906:
            layer.fill(150,175,200,fade)
            layer.rect(-0.75,0,1,8)
            layer.rect(0.75,0,1,8)
            layer.triangle(-1.75,-4,-6.75,0,-1.75,4)
            layer.triangle(1.75,-4,6.75,0,1.75,4)
            layer.triangle(-1.5,-4.5,0,-7,1.5,-4.5)
        break
        case 907:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.stroke(200,255,255,fade)
            layer.strokeWeight(1.5)
            layer.noFill()
            layer.ellipse(0,0,8)
        break
        case 908:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.stroke(255,255,150,fade)
            layer.strokeWeight(1)
            for(let a=0,la=5;a<la;a++){
                layer.rotate(72)
                layer.line(0,0,0,5)
                layer.line(0,5,-2,4)
            }
        break
        case 909:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.fill(225,fade)
            layer.rect(0,0,1,10)
            layer.arc(-1.5,0,4,10,90,270)
            layer.arc(1.5,0,4,10,-90,90)
        break
        case 910:
            layer.fill(150,175,200,fade)
			layer.triangle(-4,-2.4,4,-2.4,0,-4.8)
			layer.arc(0,-2.4,8,12.8,0,180)
            layer.triangle(-4.5,-0.5,-4.5,0.5,-6,0)
            layer.triangle(4.5,-0.5,4.5,0.5,6,0)
            layer.rect(0,5,3,1)
        break
        case 911:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(180,fade)
            layer.rect(1.2,0,1.8,6.6)
            layer.rect(-1.2,-1.2,1.8,4.2)
            layer.rect(0,2.4,4.2,1.8)
        break
        case 912:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            displayMtgManaSymbol(layer,0,0,5,0,0.4,fade,-1,[])
            layer.fill(180,fade)
            layer.rect(1.2,0,1.8,6.6)
            layer.rect(-1.2,-1.2,1.8,4.2)
            layer.rect(0,2.4,4.2,1.8)
        break
        case 913:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(180,fade)
            layer.rect(1.2,0,1.8,6.6)
            layer.rect(-1.2,-1.2,1.8,4.2)
            layer.rect(0,2.4,4.2,1.8)
        break
        case 914:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
        break
        case 915:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
            displayMtgManaSymbol(layer,0,0,0,0,0.4,fade,-1,[])
        break
        case 916:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
            displayMtgManaSymbol(layer,0,0,3,0,0.4,fade,-1,[])
        break
        case 917:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
        break
        case 918:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 919:
            layer.fill(150,0,200,fade)
            layer.quad(-5,-0.5,5,-0.5,2.5,-2.5*constants.sqrt3,-2.5,-2.5*constants.sqrt3)
            layer.quad(-5,0.5,5,0.5,2.5,2.5*constants.sqrt3,-2.5,2.5*constants.sqrt3)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.rect(-4.5,-0.5,1,1)
            layer.rect(-4.5,0,0.5,2)
            layer.rect(4.5,-0.5,1,1)
            layer.rect(4.5,0,0.5,2)
        break
        case 920:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.rect(-4.5,-0.5,1,1)
            layer.rect(-4.5,0,0.5,2)
            layer.rect(4.5,-0.5,1,1)
            layer.rect(4.5,0,0.5,2)
        break
        case 921:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(200,255,255,fade)
            layer.triangle(-2,-2,2,-2,0,3)
        break
        case 922:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(150,175,200,fade)
			layer.triangle(-3,-1.8,3,-1.8,0,-3.6)
			layer.arc(0,-1.8,6,4.8,0,180)
            layer.fill(200,255,255,fade)
            layer.triangle(-2,-2,2,-2,0,3)
        break
        case 923:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(75,150,75,fade)
            layer.rect(0,2,4,6)
            layer.triangle(-4,-1,4,-1,0,-7)
            layer.fill(200,255,255,fade)
            layer.triangle(-2,-2,2,-2,0,3)
        break
        case 924:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(150,0,200,fade)
            layer.quad(-5,-0.5,5,-0.5,2.5,-2.5*constants.sqrt3,-2.5,-2.5*constants.sqrt3)
            layer.quad(-5,0.5,5,0.5,2.5,2.5*constants.sqrt3,-2.5,2.5*constants.sqrt3)
            layer.fill(200,255,255,fade)
            layer.triangle(-2,-2,2,-2,0,3)
        break
        case 925:
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.fill(100,125,150,fade)
            layer.triangle(0,-6,2,3,-2,3)
        break
        case 926:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.line(-2.2,0,2.2,0)
        break
        case 927:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(125,fade)
            layer.stroke(100,fade)  
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-4,-3,-3,-4,4,3,3,4)
            layer.quad(-4,3,-3,4,4,-3,3,-4)
        break
        case 928:
            layer.fill(160,180,200,fade)
            layer.rect(-2.5,-2.5,4,4)
            layer.rect(2.5,-2.5,4,4)
            layer.rect(-2.5,2.5,4,4)
            layer.rect(2.5,2.5,4,4)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,8)
            layer.line(-2*constants.sqrt2,2*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
        break
        case 929:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(-3.5,0,4.5,6,1)
            layer.rect(3.5,0,4.5,6,1)
            layer.noStroke()
            layer.fill(255,255,150,fade)
            regStar(layer,-3.5,0,10,0.5,0.5,3.5,3.5,0)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(3.5,0,6)
            layer.line(3.5-1.5*constants.sqrt2,1.5*constants.sqrt2,3.5+1.5*constants.sqrt2,-1.5*constants.sqrt2)
        break
        case 930:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.stroke(240,240,160,fade)
            layer.strokeWeight(0.5)
            regTriangle(layer,0,0,4,4,0)
            regTriangle(layer,0,-3,2,2,60)
            regTriangle(layer,-1.5*constants.sqrt3,1.5,2,2,60)
            regTriangle(layer,1.5*constants.sqrt3,1.5,2,2,60)
        break
        case 931:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
            displayMtgManaSymbol(layer,0,0,1,0,0.4,fade,-1,[])
        break
        case 932:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
            displayMtgManaSymbol(layer,0,0,2,0,0.4,fade,-1,[])
        break
        case 933:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
            displayMtgManaSymbol(layer,0,0,4,0,0.4,fade,-1,[])
        break
        case 934:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
            displayMtgManaSymbol(layer,0,0,5,0,0.4,fade,-1,[])
        break
        case 935:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            displayMtgManaSymbol(layer,0,0,0,0,0.4,fade,-1,[])
            layer.fill(180,fade)
            layer.rect(1.2,0,1.8,6.6)
            layer.rect(-1.2,-1.2,1.8,4.2)
            layer.rect(0,2.4,4.2,1.8)
        break
        case 936:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            displayMtgManaSymbol(layer,0,0,1,0,0.4,fade,-1,[])
            layer.fill(180,fade)
            layer.rect(1.2,0,1.8,6.6)
            layer.rect(-1.2,-1.2,1.8,4.2)
            layer.rect(0,2.4,4.2,1.8)
        break
        case 937:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            displayMtgManaSymbol(layer,0,0,2,0,0.4,fade,-1,[])
            layer.fill(180,fade)
            layer.rect(1.2,0,1.8,6.6)
            layer.rect(-1.2,-1.2,1.8,4.2)
            layer.rect(0,2.4,4.2,1.8)
        break
        case 938:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            displayMtgManaSymbol(layer,0,0,3,0,0.4,fade,-1,[])
            layer.fill(180,fade)
            layer.rect(1.2,0,1.8,6.6)
            layer.rect(-1.2,-1.2,1.8,4.2)
            layer.rect(0,2.4,4.2,1.8)
        break
        case 939:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            displayMtgManaSymbol(layer,0,0,4,0,0.4,fade,-1,[])
            layer.fill(180,fade)
            layer.rect(1.2,0,1.8,6.6)
            layer.rect(-1.2,-1.2,1.8,4.2)
            layer.rect(0,2.4,4.2,1.8)
        break
        case 940:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
            layer.fill(180,fade)
            layer.rect(1.2,0,1.8,6.6)
            layer.rect(-1.2,-1.2,1.8,4.2)
            layer.rect(0,2.4,4.2,1.8)
        break
        case 941:
            layer.fill(200,255,255,fade)
            layer.quad(-5,0,0,-6.25,5,0,0,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(40,fade)
            layer.ellipse(-1,-4,1.2)
            layer.ellipse(-1,-2,1.2)
            layer.ellipse(-1,0,1.2)
            layer.ellipse(-1,2,1.2)
            layer.ellipse(-1,4,1.2)
            layer.ellipse(1,-4,1.2)
            layer.ellipse(1,-2,1.2)
            layer.ellipse(1,0,1.2)
            layer.ellipse(1,2,1.2)
            layer.ellipse(1,4,1.2)
        break
        case 942:
            displayMtgManaSymbol(layer,0,0,-1,0,0.4,fade,2,[1])
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(40,fade)
            layer.ellipse(-1,-4,1.2)
            layer.ellipse(-1,-2,1.2)
            layer.ellipse(-1,0,1.2)
            layer.ellipse(-1,2,1.2)
            layer.ellipse(-1,4,1.2)
            layer.ellipse(1,-4,1.2)
            layer.ellipse(1,-2,1.2)
            layer.ellipse(1,0,1.2)
            layer.ellipse(1,2,1.2)
            layer.ellipse(1,4,1.2)
        break
        case 943:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            layer.fill(255,50,50,fade)
            layer.triangle(4,-6,1,3,7,3)
        break
        case 944:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            layer.fill(255,50,50,fade)
            layer.triangle(4,-6,1,3,7,3)
        break
        case 945:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            layer.fill(150,175,200,fade)
            layer.triangle(4,-6,1,3,7,3)
        break
        case 946:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            layer.fill(150,175,200,fade)
            layer.triangle(4,-6,1,3,7,3)
        break
        case 947:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            layer.fill(255,50,50,fade)
            layer.triangle(4,-6,1,3,7,3)
        break
        case 948:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            layer.fill(255,50,50,fade)
            layer.triangle(4,-6,1,3,7,3)
        break
        case 949:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            layer.fill(200,255,255,fade)
            layer.quad(-1,0,4,-6.25,9,0,4,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(0,0,4,-5,8,0,4,5)
        break
        case 950:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            layer.fill(200,255,255,fade)
            layer.quad(-1,0,4,-6.25,9,0,4,6.25)
            layer.fill(225,255,255,fade)
            layer.quad(0,0,4,-5,8,0,4,5)
        break
        case 951:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            displayMtgManaSymbol(layer,4,0,0,0,0.4,fade,-1,[])
        break
        case 952:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            displayMtgManaSymbol(layer,4,0,0,0,0.4,fade,-1,[])
        break
        case 953:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            displayMtgManaSymbol(layer,4,0,1,0,0.4,fade,-1,[])
        break
        case 954:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            displayMtgManaSymbol(layer,4,0,1,0,0.4,fade,-1,[])
        break
        case 955:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            displayMtgManaSymbol(layer,4,0,2,0,0.4,fade,-1,[])
        break
        case 956:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            displayMtgManaSymbol(layer,4,0,2,0,0.4,fade,-1,[])
        break
        case 957:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            displayMtgManaSymbol(layer,4,0,3,0,0.4,fade,-1,[])
        break
        case 958:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            displayMtgManaSymbol(layer,4,0,3,0,0.4,fade,-1,[])
        break
        case 959:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            displayMtgManaSymbol(layer,4,0,4,0,0.4,fade,-1,[])
        break
        case 960:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            displayMtgManaSymbol(layer,4,0,4,0,0.4,fade,-1,[])
        break
        case 961:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            displayMtgManaSymbol(layer,4,0,5,0,0.4,fade,-1,[])
        break
        case 962:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            displayMtgManaSymbol(layer,4,0,5,0,0.4,fade,-1,[])
        break
        case 963:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            displayMtgManaSymbol(layer,4,0,6,0,0.4,fade,-1,[])
        break
        case 964:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            displayMtgManaSymbol(layer,4,0,6,0,0.4,fade,-1,[])
        break
        case 965:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,3,3)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            layer.fill(150,175,200,fade)
			layer.triangle(1,-1.8,7,-1.8,4,-3.6)
			layer.arc(4,-1.8,6,9.6,0,180)
        break
        case 966:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            layer.fill(150,175,200,fade)
			layer.triangle(1,-1.8,7,-1.8,4,-3.6)
			layer.arc(4,-1.8,6,9.6,0,180)
        break
        case 967:
            layer.fill(100,fade)
            layer.rect(-3.5,0,6,11)
            layer.rect(3.5,0,6,11)
            layer.fill(200,fade)
            layer.rect(-3.5,-0.8,4,1)
            layer.rect(-3.5,2.4,4,1)
            layer.rect(3.5,-4,4,1)
            layer.rect(3.5,0.8,4,1)
            layer.rect(3.5,2.4,4,1)
        break
        case 968:
            layer.fill(225,fade)
            layer.rect(0,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,2)
            layer.ellipse(-3,-3,2)
            layer.ellipse(-3,3,2)
            layer.ellipse(3,0,2)
            layer.ellipse(3,-3,2)
            layer.ellipse(3,3,2)
            layer.fill(120,0,0,fade)
            layer.ellipse(0,0,2)
        break
        case 969:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.noStroke()
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
        break
        case 970:
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.noStroke()
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
        break
        case 971:
            layer.scale(0.75)
            layer.stroke(0,fade)
            layer.strokeWeight(0.4)
            layer.fill(240,240,220,fade)
            layer.ellipse(0,0,16)
            layer.noStroke()
            layer.fill(220,220,200,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,255,100,fade)
            layer.ellipse(0,0,4)
            layer.triangle(-1,-3,1,-3,0,-7)
            layer.triangle(-1,3,1,3,0,7)
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
        break
        case 972:
            layer.scale(0.5)
            layer.stroke(0,fade)
            layer.strokeWeight(0.4)
            layer.fill(240,240,220,fade)
            layer.ellipse(-6,0,16)
            layer.noStroke()
            layer.fill(220,220,200,fade)
            layer.ellipse(-6,0,10)
            layer.fill(255,255,100,fade)
            layer.ellipse(-6,0,4)
            layer.triangle(-7,-3,-5,-3,-6,-7)
            layer.triangle(-7,3,-5,3,-6,7)
            layer.stroke(0,fade)
            layer.strokeWeight(0.4)
            layer.fill(240,240,220,fade)
            layer.ellipse(6,0,16)
            layer.noStroke()
            layer.fill(220,220,200,fade)
            layer.ellipse(6,0,10)
            layer.fill(255,255,100,fade)
            layer.ellipse(6,0,4)
            layer.triangle(5,-3,7,-3,6,-7)
            layer.triangle(5,3,7,3,6,7)
        break
        case 973:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)
            /*layer.fill(255,fade/5)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,12)*/
            layer.noStroke()
            layer.fill(60,fade)
            layer.rect(0,1,10,1)
            layer.rect(-4.5,-0.5,1,2)
            layer.rect(4.5,-0.5,1,2)
            layer.fill(120,240,120,fade)
            layer.triangle(-2,0,2,0,0,-3.5)
        break
        case 974:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.fill(200,fade*0.5)
            layer.ellipse(0,0,7.2)
            layer.stroke(255,fade*0.5)
            layer.strokeWeight(1.2)
            layer.noFill()
            layer.arc(0,0,4.8,4.8,-150,-120)
        break
        case 975:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.rect(0,4,10,1)
            layer.fill(60,fade)
            layer.rect(0,0,6,2)
            layer.rect(0,-2.5,4,2)
            layer.rect(0,2.5,4,2)
        break
        case 976:
            layer.fill(150,175,200,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.rect(0,4,10,1)
            layer.fill(60,fade)
            layer.rect(0,0,6,2)
            layer.rect(0,-2.5,4,2)
            layer.rect(0,2.5,4,2)
        break
        case 977:
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.fill(150,0,200,fade)
            layer.quad(-5,-0.5,5,-0.5,2.5,-2.5*constants.sqrt3,-2.5,-2.5*constants.sqrt3)
            layer.quad(-5,0.5,5,0.5,2.5,2.5*constants.sqrt3,-2.5,2.5*constants.sqrt3)
        break
        case 978:
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.noFill()
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,4,5,5,2,2,0)
        break
        case 979:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.triangle(3,-1.5,3,1.5,5.5,0)
            layer.fill(225,0,225,fade)
            layer.quad(-2,0,0,-2,-2,-4,-4,-2)
            layer.quad(2,0,0,2,2,4,4,2)
        break
        case 980:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.triangle(3,-1.5,3,1.5,5.5,0)
            layer.fill(225,0,225,fade)
            layer.quad(-2,0,0,-2,-2,-4,-4,-2)
            layer.quad(2,0,0,2,2,4,4,2)
        break
        case 981:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(-2,0,0,0,0,-6)
            layer.triangle(2,0,0,0,0,6)
            layer.fill(0,150,255,fade)
            layer.triangle(2,0,0,0,0,-6)
            layer.triangle(-2,0,0,0,0,6)
        break
        case 982:
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.triangle(6.5,-1.5,6.5,1.5,8.5,0)
        break
        case 983:
            layer.fill(255,225,75,fade)
            layer.triangle(-2,-4,2,-4,0,8)
            layer.rect(-4,0,3,3)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.triangle(6.5,-1.5,6.5,1.5,8.5,0)
        break
        case 984:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,5,5,5,1.6,1.6,0)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,5,5,5,1.6,1.6,0)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,5,5,5,1.6,1.6,36)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,5,5,5,1.6,1.6,36)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,2,3,0,3)
            layer.rect(-3.75,0,1.5,3)
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,2,3,4,3)
            layer.rect(-2.25,0,1.5,3)
        break
        case 985:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,2,3,0,3)
            layer.rect(-3.75,0,1.5,3)
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,2,3,4,3)
            layer.rect(-2.25,0,1.5,3)
        break
        case 986:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,4)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,4)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            layer.arc(-4,0,8,8,-120,0)
            layer.arc(4,0,8,8,60,180)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.arc(-4,0,8,8,-120,0)
            layer.arc(4,0,8,8,60,180)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
        break
        case 987:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10,10)
            layer.line(-4.5,-2.25,4.5,-2.25)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,10,10)
            layer.line(-4.5,-2.25,4.5,-2.25)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            layer.line(0,-4,0,4)
            layer.line(0,-1,-3,-3)
            layer.line(0,-1,3,-3)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.line(0,-4,0,4)
            layer.line(0,-1,-3,-3)
            layer.line(0,-1,3,-3)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
        break
        case 988:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,4)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,4)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            layer.arc(-4,0,8,8,-120,0)
            layer.arc(4,0,8,8,60,180)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.arc(-4,0,8,8,-120,0)
            layer.arc(4,0,8,8,60,180)
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
        break
        case 989:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10,10)
            layer.line(-4.5,-2.25,4.5,-2.25)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,10,10)
            layer.line(-4.5,-2.25,4.5,-2.25)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            layer.line(0,-4,0,4)
            layer.line(0,-1,-3,-3)
            layer.line(0,-1,3,-3)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.line(0,-4,0,4)
            layer.line(0,-1,-3,-3)
            layer.line(0,-1,3,-3)
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
        break
        case 990:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,4)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,4)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            layer.arc(-4,0,8,8,-120,0)
            layer.arc(4,0,8,8,60,180)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.arc(-4,0,8,8,-120,0)
            layer.arc(4,0,8,8,60,180)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 991:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10,10)
            layer.line(-4.5,-2.25,4.5,-2.25)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,10,10)
            layer.line(-4.5,-2.25,4.5,-2.25)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            layer.line(0,-4,0,4)
            layer.line(0,-1,-3,-3)
            layer.line(0,-1,3,-3)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.line(0,-4,0,4)
            layer.line(0,-1,-3,-3)
            layer.line(0,-1,3,-3)
            layer.noStroke()
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 992:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,5,5,5,1.6,1.6,0)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,5,5,5,1.6,1.6,0)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,5,5,5,1.6,1.6,36)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,5,5,5,1.6,1.6,36)
            layer.noStroke()
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 993:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-3,0,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            layer.fill(100,255,100,fade)
            layer.triangle(4,-6,2,3,6,3)
        break
        case 994:
            layer.fill(225,fade)
            layer.rect(-3,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(-6,0,2)
            layer.ellipse(-6,-3,2)
            layer.ellipse(-6,3,2)
            layer.ellipse(0,0,2)
            layer.ellipse(0,-3,2)
            layer.ellipse(0,3,2)
            layer.ellipse(-5,6,1.2)
            layer.ellipse(-3,6,1.2)
            layer.ellipse(-1,6,1.2)
            layer.fill(100,255,100,fade)
            layer.triangle(4,-6,2,3,6,3)
        break
        case 995:
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-2,3,2,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(-90)
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,5,5,5,1.6,1.6,0)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,5,5,5,1.6,1.6,0)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,5,5,5,1.6,1.6,36)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,5,5,5,1.6,1.6,36)
        break
        case 996:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(150,255,100,fade)
            layer.arc(0,0,6,6,-30,210)
            layer.quad(0,0,constants.sqrt3*1.5,-1.5,0,-1.5/(2-constants.sqrt3),-constants.sqrt3*1.5,-1.5)
            layer.ellipse(0,8.5,4,4)
        break
        case 997:
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,3,3,0,0)
            layer.line(-3/2,-3/2,3/2,3/2)
            layer.line(-3/2,3/2,3/2,-3/2)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,-0.5,4.5,6,1)
            layer.fill(40,fade)
            layer.rect(-1.4,0,5.2,1.6)
            layer.triangle(0.8,-2.4,0.8,2.4,4,0)
        break
        case 998:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(120,210,240,fade)
            layer.triangle(-1.5,1.5,2.5,1.5,-1.5,-2.5)
        break
        case 999:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,255,50,fade)
            layer.stroke(225,225,50,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,5,3,3,1,1,36)
        break
        case 1000:
            layer.stroke(255,75,75,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 1001:
            layer.stroke(150,75,0,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.noStroke()
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 1002:
            layer.fill(0,100,255,fade)
            layer.rect(1,0,12,2)
            layer.fill(100,fade)
            layer.ellipse(-5,0,4,4)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
        break
        case 1003:
            layer.fill(0,100,255,fade)
            layer.rect(1,0,12,2)
            layer.fill(100,fade)
            layer.ellipse(-5,0,4,4)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
            layer.triangle(-1,4.5,1,4.5,0,6)
        break
        case 1004:
            layer.noFill()
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,2,2,0)
            layer.noStroke()
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
        break
        case 1005:
            layer.fill(255,50,50,fade)
            layer.triangle(-2,0,-4,-6,0,-6)
            layer.triangle(2,6,4,0,0,0)
            layer.fill(150,175,200,fade)
            layer.triangle(-2,6,-4,0,0,0)
            layer.triangle(2,0,4,-6,0,-6)
        break
        case 1006:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 1007:
            layer.fill(125,255,255,fade)
            layer.rect(0,0,9,9)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,6,6)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,3,3)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
        break
        case 1008:
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
        break
        case 1009:
            layer.fill(150,175,200,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.fill(240,fade)
            layer.quad(0,-4.5,-1.5,-6,0,-7.5,1.5,-6)
        break
        case 1010:
            layer.fill(150,175,200,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.fill(240,fade)
            layer.rect(0,0,1,8)
            layer.quad(0,-4.5,-1.5,-6,0,-7.5,1.5,-6)
        break
        case 1011:
            layer.fill(150,175,200,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.fill(240,fade)
            layer.rect(-0.75,0,1,8)
            layer.rect(0.75,0,1,8)
            layer.quad(0,-4.5,-1.5,-6,0,-7.5,1.5,-6)
        break
        case 1012:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
            layer.fill(60,fade)
            layer.rect(0,0,6,2)
            layer.rect(0,-2.5,4,2)
            layer.rect(0,2.5,4,2)
        break
        case 1013:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
            layer.fill(60,fade)
            layer.rect(0,0,6,2)
            layer.rect(0,-2.5,4,2)
            layer.rect(0,2.5,4,2)
        break
        case 1014:
            layer.fill(75,150,75,fade)
            layer.rect(0,2,4,6)
            layer.triangle(-4,-1,4,-1,0,-7)
            layer.noStroke()
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
            layer.fill(60,fade)
            layer.rect(0,0,6,2)
            layer.rect(0,-2.5,4,2)
            layer.rect(0,2.5,4,2)
        break
        case 1015:
            layer.fill(140,120,160,fade)
            layer.stroke(120,100,140,fade)
            layer.strokeWeight(1)
            regPoly(layer,0,0,8,3.5,3.5,0)
        break
        case 1016:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            /*layer.stroke(0,fade)
            layer.strokeWeight(0.6)
            layer.noFill()
            layer.ellipse(0,0,8)
            layer.line(-3,-1,-1,1)
            layer.line(-3,1,-1,-1)
            layer.line(3,-1,1,1)
            layer.line(3,1,1,-1)*/
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
        break
        case 1017:
            layer.fill(125,fade)
            layer.stroke(255,0,0,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 1018:
            layer.stroke(150,75,0,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.fill(150,75,0,fade)
            layer.noStroke()
            layer.triangle(0,6.5,-1,9.5,1,9.5)
        break
        case 1019:
            layer.stroke(150,75,0,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.fill(255,50,50,fade)
            layer.noStroke()
            layer.ellipse(-2.25,0,3)
            layer.ellipse(2.25,0,3)
        break
        case 1020:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.fill(255,255,50,fade)
            layer.quad(-3,-1,-1,-3,3,1,1,3)
        break
        case 1021:
            layer.fill(255,125,0,fade)
            layer.rect(-1.5,-1.5,7,7)
            layer.triangle(-5.5,0,-5.5,-3,-8,-1.5)
            layer.fill(255,255,0,fade)
            layer.rect(0,0,7,7)
            layer.fill(125,255,0,fade)
            layer.rect(1.5,1.5,7,7)
            /*layer.stroke(0,fade)
            layer.strokeWeight(0.6)
            layer.noFill()
            layer.ellipse(0,0,8)
            layer.line(-3,-1,-1,1)
            layer.line(-3,1,-1,-1)
            layer.line(3,-1,1,1)
            layer.line(3,1,1,-1)*/
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
        break
        case 1022:
            layer.stroke(150,90,0,fade)
            layer.strokeWeight(1.6)
            regPoly(layer,-2.4,0,6,3.2,3.2,0)
            regPoly(layer,2.8,0,5,3.2,3.2,90)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
        break
        case 1023:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,5,5,3,3,0)
            layer.fill(60,fade)
            layer.rect(0,0,4,1.2)
            layer.rect(0,-2,7,1.2)
            layer.rect(0,2,7,1.2)
            layer.rect(0,-4,4,1.2)
            layer.rect(0,4,4,1.2)
        break
        case 1024:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,2,2,0)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
        break
        case 1025:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(1)
            layer.line(-4.5,-3,0,-5.5)
            layer.line(4.5,-3,0,-5.5)
			layer.arc(0,-3,9,15,0,180)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
        break
        case 1026:
            layer.stroke(150,75,0,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.fill(200,0,0,fade)
            layer.noStroke()
            layer.ellipse(0,0,3)
            layer.ellipse(-4.5,0,3)
            layer.ellipse(4.5,0,3)
        break
        case 1027:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(1)
            layer.line(-4.5,-3,0,-5.5)
            layer.line(4.5,-3,0,-5.5)
			layer.arc(0,-3,9,15,0,180)
        break
        case 1028:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.fill(255,255,50,fade)
            layer.quad(-3,-1,-1,-3,3,1,1,3)
        break
        case 1029:
            layer.fill(225,25,25,fade)
            regStar(layer,0,0,5,6,6,2.5,2.5,180)
            layer.fill(25,175,25,fade)
            regTriangle(layer,-3,0,4.5,4.5,30)
            regTriangle(layer,3,0,4.5,4.5,30)
        break
        case 1030:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
        break
        case 1031:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.noFill()
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,2,2,0)
        break
        case 1032:
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(1)
            layer.quad(0,-3,-3,0,0,3,3,0)
        break
        case 1033:
            for(let a=0,la=4;a<la;a++){
                layer.fill(a*50,0,a*50,fade)
                regStar(layer,0,0,8,7.5-a*1.25,7.5-a*1.25,4.5-a*0.75,4.5-a*0.75,0)
            }
            layer.stroke(225,75,25,fade)
            layer.strokeWeight(1.5)
            layer.point(0,0)
            layer.ellipse(0,0,6,6)
            layer.line(0,-3,0,-5)
            layer.line(-3,0,-5,0)
            layer.line(0,3,0,5)
            layer.line(3,0,5,0)
        break
        case 1034:
            layer.stroke(255,200,255,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.fill(255,200,255,fade)
            layer.quad(-2,0,0,-2,2,0,0,2)
        break
        case 1035:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,8)
            layer.line(-2*constants.sqrt2,2*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
        break
        case 1036:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(180,0,0,fade)
            layer.quad(0,5,-0.8,0,0,-5,0.8,0)
            layer.quad(-1,5,-2,0.4,-4,-4,-3,0.6)
            layer.quad(1,5,2,0.4,4,-4,3,0.6)
        break
        case 1037:
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.triangle(0,3.5,-1,6.5,1,6.5)
            layer.triangle(0,7,-1,10,1,10)
        break
        case 1038:
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.triangle(0,3.5,-1,6.5,1,6.5)
            layer.triangle(0,7,-1,10,1,10)
            layer.triangle(0,10.5,-1,13.5,1,13.5)
        break
        case 1039:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(255,150,255,fade)
            layer.rect(0,0,2,8)
            layer.rect(0,0,8,2)
        break
        case 1040:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,4)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,4)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            layer.arc(-4,0,8,8,-120,0)
            layer.arc(4,0,8,8,60,180)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.arc(-4,0,8,8,-120,0)
            layer.arc(4,0,8,8,60,180)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(100,fade)
            layer.ellipse(0,0,4)
        break
        case 1041:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10,10)
            layer.line(-4.5,-2.25,4.5,-2.25)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,10,10)
            layer.line(-4.5,-2.25,4.5,-2.25)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            layer.line(0,-4,0,4)
            layer.line(0,-1,-3,-3)
            layer.line(0,-1,3,-3)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.line(0,-4,0,4)
            layer.line(0,-1,-3,-3)
            layer.line(0,-1,3,-3)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(100,fade)
            layer.ellipse(0,0,4)
        break
        case 1042:
            layer.fill(255,50,50,fade)
            layer.triangle(0,8,-3,-1,3,-1)
            layer.triangle(0,-1.5,-1,-4.5,1,-4.5)
            layer.triangle(0,-5,-1,-8.5,1,-8.5)
        break
        case 1043:
            layer.fill(255,50,50,fade)
            layer.triangle(0,8,-3,-1,3,-1)
            layer.triangle(0,-1.5,-1,-4.5,1,-4.5)
            layer.triangle(0,-5,-1,-8.5,1,-8.5)
        break
        case 1044:
            layer.fill(0,150,255,fade)
            layer.triangle(0,8,-3,-1,3,-1)
            layer.triangle(0,-1.5,-1,-4.5,1,-4.5)
            layer.triangle(0,-5,-1,-8.5,1,-8.5)
        break
        case 1045:
            layer.fill(0,150,255,fade)
            layer.triangle(0,8,-3,-1,3,-1)
            layer.triangle(0,-1.5,-1,-4.5,1,-4.5)
            layer.triangle(0,-5,-1,-8.5,1,-8.5)
        break
        case 1046:
            layer.fill(150,175,200,fade)
            layer.triangle(0,8,-3,-1,3,-1)
            layer.triangle(0,-1.5,-1,-4.5,1,-4.5)
            layer.triangle(0,-5,-1,-8.5,1,-8.5)
        break
        case 1047:
            layer.fill(150,175,200,fade)
            layer.triangle(0,8,-3,-1,3,-1)
            layer.triangle(0,-1.5,-1,-4.5,1,-4.5)
            layer.triangle(0,-5,-1,-8.5,1,-8.5)
        break
        case 1048:
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,1,8)
            layer.rect(0,0,1,8)
            layer.rect(1.5,0,1,8)
            layer.triangle(-2.5,-4,-7.5,0,-2.5,4)
            layer.triangle(2.5,-4,7.5,0,2.5,4)
        break
        case 1049:
            layer.fill(150,0,0,fade)
            layer.beginShape()
            for(let a=0,la=16;a<la;a++){
                layer.vertex(sin(a/la*360)*(6-a%2*3.6),cos(a/la*360)*(6-a%2*3.6))
            }
            layer.endShape()
            layer.triangle(0,6.5,-1,9.5,1,9.5)
            layer.rect(0,10.5,2,0.5)
            layer.rect(0,11.75,2,0.5)
            layer.rect(0,13,2,0.5)
        break
        case 1050:
            layer.rotate(45)
            layer.stroke(200,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,4,10)
            layer.stroke(50,225,100,fade)
            layer.line(-4,1,4,-1)
            layer.rotate(-45)
            layer.noStroke()
            layer.fill(0,150,255,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 1051:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,5,5,3,3,0)
            layer.stroke(225,75,25,fade)
            layer.strokeWeight(1.5)
            layer.point(0,0)
            layer.ellipse(0,0,6,6)
            layer.line(0,-3,0,-5)
            layer.line(-3,0,-5,0)
            layer.line(0,3,0,5)
            layer.line(3,0,5,0)
        break
        case 1052:
            layer.fill(100,255,100,fade)
            layer.triangle(-3,-4,-1,-4,-1,-5.35)
            layer.triangle(-3,4,-1,4,-1,5.35)
            layer.triangle(3,-4,1,-4,1,-5.35)
            layer.triangle(3,4,1,4,1,5.35)
            layer.triangle(-4,-3,-4,3,-6,0)
            layer.triangle(4,-3,4,3,6,0)
        break
        case 1053:
            layer.fill(225,25,25,fade)
            regStar(layer,0,0,5,6,6,2.5,2.5,180)
            layer.stroke(75,150,75,fade)
            layer.strokeWeight(1)
            layer.line(-5,-2,1,-2)
            layer.line(-5,2,1,2)
            layer.line(-5,-2,-5,2)
            layer.line(1,-5,7,0)
            layer.line(1,5,7,0)
            layer.line(1,-5,1,-2)
            layer.line(1,5,1,2)
        break
        case 1054:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,4)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,4)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            layer.arc(-4,0,8,8,-120,0)
            layer.arc(4,0,8,8,60,180)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.arc(-4,0,8,8,-120,0)
            layer.arc(4,0,8,8,60,180)
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10,10)
            layer.line(-4.5,-2.25,4.5,-2.25)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,10,10)
            layer.line(-4.5,-2.25,4.5,-2.25)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            layer.line(0,-4,0,4)
            layer.line(0,-1,-3,-3)
            layer.line(0,-1,3,-3)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.line(0,-4,0,4)
            layer.line(0,-1,-3,-3)
            layer.line(0,-1,3,-3)
        break
        case 1055:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.stroke(120,40,30,fade)
            layer.strokeWeight(1.2)
            layer.ellipse(0,0,4.8)
            layer.strokeWeight(1.8)
            layer.line(-4.2,0,0,-4.2)
            layer.line(4.2,0,0,4.2)
            layer.point(0,0)
            layer.fill(100,fade)
            layer.noStroke()
            layer.triangle(-2,4,2,4,0,-6)
        break
        case 1056:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.noStroke()
            layer.fill(200,fade*0.5)
            layer.ellipse(0,0,7.2)
            layer.stroke(255,fade*0.5)
            layer.strokeWeight(1.2)
            layer.noFill()
            layer.arc(0,0,4.8,4.8,-150,-120)
            layer.fill(100,fade)
            layer.noStroke()
            layer.triangle(-2,4,2,4,0,-6)
        break
        case 1057:
            layer.stroke(255,fade)
            layer.strokeWeight(0.6)
            layer.strokeJoin(ROUND)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,12,12,0,60)
                layer.triangle(6,0,5.4,1.2,5.7,1.2)
                layer.rotate(120)
            }
            layer.strokeJoin(MITER)
            /*layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,12)*/
            layer.stroke(255,255,100,fade)
            layer.noFill()
            layer.strokeWeight(1.8)
            layer.ellipse(0,0,6,6)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 1058:
            layer.fill(180,0,0,fade)
            layer.quad(0,5,-0.8,0,0,-5,0.8,0)
            layer.quad(-1,5,-2,0.4,-4,-4,-3,0.6)
            layer.quad(1,5,2,0.4,4,-4,3,0.6)
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 1059:
            layer.fill(255,50,50,fade)
            layer.triangle(-2,0,-4,6,0,6)
            layer.triangle(2,-6,4,0,0,0)
            layer.fill(150,175,200,fade)
            layer.triangle(-2,-6,-4,0,0,0)
            layer.triangle(2,0,4,6,0,6)
        break
        case 1060:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10,10)
            layer.line(-4.5,-2.25,4.5,-2.25)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(0,0,10,10)
            layer.line(-4.5,-2.25,4.5,-2.25)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            layer.line(0,-4,0,4)
            layer.line(0,-1,-3,-3)
            layer.line(0,-1,3,-3)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.line(0,-4,0,4)
            layer.line(0,-1,-3,-3)
            layer.line(0,-1,3,-3)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 1061:
            layer.fill(75,fade)
            layer.triangle(-6,0,-2,0,-4,2)
            layer.triangle(6,0,2,0,4,-2)
            layer.stroke(75,fade)
            layer.noFill()
            layer.strokeWeight(2)
            layer.strokeCap(SQUARE)
            layer.arc(0,0,8,8,-180,-45)
            layer.arc(0,0,8,8,0,135)
            layer.strokeCap(ROUND)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(40,fade)
            layer.rect(1.75,0,6.5,2)
            layer.triangle(-1,-3,-1,3,-5,0)
        break
        case 1062:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(225,75,75,fade)
            regTriangle(layer,0,-3,2,2,0)
            layer.fill(225,75,225,fade)
            regTriangle(layer,0,-1,2,2,0)
            layer.fill(225,150,75,fade)
            regTriangle(layer,0,1,2,2,0)
            layer.fill(225,225,75,fade)
            regTriangle(layer,0,3,2,2,0)
        break
        case 1063:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.triangle(0,6.5,-1,9.5,1,9.5)
            layer.fill(225,0,225,fade)
            layer.quad(-2,0,0,-2,-2,-4,-4,-2)
            layer.quad(2,0,0,2,2,4,4,2)
        break
        case 1064:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.triangle(0,6.5,-1,9.5,1,9.5)
            layer.triangle(0,10,-1,13,1,13)
            layer.fill(225,0,225,fade)
            layer.quad(-2,0,0,-2,-2,-4,-4,-2)
            layer.quad(2,0,0,2,2,4,4,2)
        break
        case 1065:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,8,5,5,2.5,2.5,0)
            layer.endShape()
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,8,2.5,2.5,1.25,1.25,0)
        break
        case 1066:
            layer.fill(150,0,0,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.ellipse(-8,0,3,3)
        break
        case 1067:
            layer.fill(75,150,75,fade)
            layer.rect(0,2,4,6)
            layer.triangle(-4,-1,4,-1,0,-7)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 1068:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.stroke(150,175,200,fade)
            layer.strokeWeight(1)
            layer.noFill()
			layer.line(-3,-1.8,0,-3.6)
            layer.line(3,-1.8,0,-3.6)
			layer.arc(0,-1.8,6,9.6,0,180)
        break
        case 1069:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.scale(0.8)
            layer.fill(255,100,150,fade)
            layer.stroke(255,125,175,fade)
            layer.strokeWeight(1.2)
            layer.strokeJoin(ROUND)
            regStarGear(layer,0,0,6,2,5.6,5.6,7.2,7.2,30)  
            layer.strokeJoin(MITER)
            layer.noStroke()
            layer.fill(255,150,200,fade)
            layer.ellipse(0,0,4.8)
            for(let a=0,la=3;a<la;a++){
                layer.quad(-1.2,-3.4,1.2,-3.4,0.4,-4.8,-0.4,-4.8)
                layer.rotate(120)
            }
            layer.scale(1.25)
        break
        case 1070:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.fill(255,255,50,fade)
            layer.quad(-3,-1,-1,-3,3,1,1,3)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
        break
        case 1071:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.fill(255,255,50,fade)
            layer.quad(-3,-1,-1,-3,3,1,1,3)
            displayMtgManaSymbol(layer,4,0,0,0,0.4,fade,-1,[])
        break
        case 1072:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.fill(255,255,50,fade)
            layer.quad(-3,-1,-1,-3,3,1,1,3)
            displayMtgManaSymbol(layer,4,0,1,0,0.4,fade,-1,[])
        break
        case 1073:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.fill(255,255,50,fade)
            layer.quad(-3,-1,-1,-3,3,1,1,3)
            displayMtgManaSymbol(layer,4,0,2,0,0.4,fade,-1,[])
        break
        case 1074:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.fill(255,255,50,fade)
            layer.quad(-3,-1,-1,-3,3,1,1,3)
            displayMtgManaSymbol(layer,4,0,3,0,0.4,fade,-1,[])
        break
        case 1075:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.fill(255,255,50,fade)
            layer.quad(-3,-1,-1,-3,3,1,1,3)
            displayMtgManaSymbol(layer,4,0,4,0,0.4,fade,-1,[])
        break
        case 1076:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.fill(255,255,50,fade)
            layer.quad(-3,-1,-1,-3,3,1,1,3)
            displayMtgManaSymbol(layer,4,0,5,0,0.4,fade,-1,[])
        break
        case 1077:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.fill(255,255,50,fade)
            layer.quad(-3,-1,-1,-3,3,1,1,3)
            displayMtgManaSymbol(layer,4,0,6,0,0.4,fade,-1,[])
        break
        case 1078:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,4)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,4)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            layer.arc(-4,0,8,8,-120,0)
            layer.arc(4,0,8,8,60,180)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            layer.arc(-4,0,8,8,-120,0)
            layer.arc(4,0,8,8,60,180)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 1079:
            layer.fill(255,200,0,fade)
            layer.arc(0,0,10,10,-180,-120)
            layer.arc(0,0,10,10,-60,0)
            layer.arc(0,0,10,10,60,120)
            layer.fill(40,fade)
            layer.arc(0,0,10,10,0,60)
            layer.arc(0,0,10,10,-120,-60)
            layer.arc(0,0,10,10,120,180)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 1080:
            layer.stroke(60,fade)
            layer.strokeWeight(0.5)
            layer.rect(-2,-2,3,3)
            layer.rect(2,-2,3,3)
            layer.rect(-2,2,3,3)
            layer.rect(2,2,3,3)
            layer.rect(0,0,9,9)
            layer.stroke(220,240,240,fade)
            layer.strokeJoin(ROUND)
            //layer.strokeWeight(1)
            layer.strokeWeight(0.75)
            for(let a=0,la=9;a<la;a++){
                layer.rotate(360/la)
                pentagon(layer,0,0,-1.5,-4.5,-0.5,-6,0.5,-6,1.5,-4.5)
            }
            layer.strokeJoin(MITER)
            layer.noStroke()
            layer.fill(180,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 1081:
            layer.fill(75,fade)
            regStar(layer,0,0,6,2,2,6,6,0)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.triangle(-2,4,2,4,0,7)
        break
        case 1082:
            layer.fill(225,25,25,fade)
            regStar(layer,0,0,5,6,6,2.5,2.5,180)
            layer.fill(25,175,25,fade)
            regTriangle(layer,0,0,4.5,4.5,30)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(225,25,25,fade)
            regStar(layer,0,0,5,3,3,1.25,1.25,180)
        break
        case 1083:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(60,fade)
            layer.rect(0,0,3,1)
            layer.rect(0,-1.5,5,1)
            layer.rect(0,1.5,5,1)
            layer.rect(0,-3,3,1)
            layer.rect(0,3,3,1)
        break
        case 1084:
            layer.fill(75,fade)
            regStar(layer,0,0,6,2.4,2.4,7.2,7.2,0)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,-1,-5,-1,-4.5,1)
            layer.triangle(4,-1,5,-1,4.5,1)
        break
        case 1085:
            layer.fill(75,fade)
            regStar(layer,0,0,6,2.4,2.4,7.2,7.2,0)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,1,-5,1,-4.5,-1)
            layer.triangle(4,1,5,1,4.5,-1)
        break
        case 1086:
            layer.fill(255,50,50,fade)
            layer.quad(-1,0,-3,-2,-1,-8,1,-2)
            layer.quad(1,0,3,2,1,8,-1,2)
            layer.fill(60,fade)
            layer.rect(0,0,6,2)
            layer.rect(0,-2.5,4,2)
            layer.rect(0,2.5,4,2)
            layer.rect(-5,0,3,3)
        break
        case 1087:
            layer.fill(150,175,200,fade)
            layer.quad(-1,0,-3,-2,-1,-8,1,-2)
            layer.quad(1,0,3,2,1,8,-1,2)
            layer.fill(60,fade)
            layer.rect(0,0,6,2)
            layer.rect(0,-2.5,4,2)
            layer.rect(0,2.5,4,2)
            layer.rect(-5,0,3,3)
        break
        case 1088:
            layer.fill(255,50,50,fade)
            layer.triangle(-2,0,2,0,0,-6)
            layer.triangle(-4.5,-4.5,1.5,-1.5,-1.5,1.5)
            layer.triangle(4.5,-4.5,-1.5,-1.5,1.5,1.5)
            layer.triangle(-2,0,2,0,0,6)
            layer.triangle(4.5,4.5,1.5,-1.5,-1.5,1.5)
            layer.triangle(-4.5,4.5,-1.5,-1.5,1.5,1.5)
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            //layer.rect(0,8,3,2)
            layer.rect(0,8,2,2)
        break
        case 1089:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,5,5,5,1.6,1.6,0)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,5,5,5,1.6,1.6,0)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,5,5,5,1.6,1.6,36)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,5,5,5,1.6,1.6,36)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 1090:
            layer.noFill()
            layer.stroke(255,125,125,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,5,5,5,1.6,1.6,0)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,5,5,5,1.6,1.6,0)
            layer.stroke(125,125,255,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,5,5,5,1.6,1.6,36)
            layer.stroke(255,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,5,5,5,1.6,1.6,36)
            layer.stroke(240,240,160,fade)
            layer.strokeWeight(0.5)
            regTriangle(layer,0,0,4,4,0)
            regTriangle(layer,0,-3,2,2,60)
            regTriangle(layer,-1.5*constants.sqrt3,1.5,2,2,60)
            regTriangle(layer,1.5*constants.sqrt3,1.5,2,2,60)
        break
        case 1091:
            layer.fill(75,255,75,fade)
            layer.rect(0,0,8,8)
            layer.fill(225,fade)
            layer.rect(0,0,6,6)
            layer.fill(75,255,75,fade)
            layer.rect(-1.5,0,1,4)
            layer.rect(1.5,0,1,4)
            layer.rect(0,-1,2,1)
            layer.rect(0,1,2,1)
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 1092:
            layer.fill(225,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-22.5)
            for(let a=0,la=8;a<la;a++){
                layer.triangle(-1,3,1,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(22.5)
            layer.fill(200,fade)
            layer.quad(0,-1.5,-6,0,0,1.5,6,0)
        break
        case 1093:
            layer.stroke(200,255,100,fade)
            layer.strokeWeight(1)
            layer.bezier(0,1.6,-1.2,-4,-3.2,-5.2,-5.2,-6)
            layer.bezier(-2.4,1.6,-5.6,1.6,-6,-4.8,-5.2,-6)
            layer.bezier(0,1.6,1.2,-4,3.2,-5.2,5.2,-6)
            layer.bezier(2.4,1.6,5.6,1.6,6,-4.8,5.2,-6)
            layer.line(-2.4,1.6,2.4,1.6)
            layer.bezier(0,1.6,-1.2,4.8,-2,6,-4,6.4)
            layer.bezier(-1.6,1.6,-4.4,1.6,-4.8,4.8,-4,6.4)
            layer.bezier(0,1.6,1.2,4.8,2,6,4,6.4)
            layer.bezier(1.6,1.6,4.4,1.6,4.8,4.8,4,6.4)
            layer.noStroke()
            layer.fill(200,255,255,fade)
            layer.quad(0,-2,-1,0,0,2,1,0)
            layer.quad(-2.5,-2,-3.5,0,-2.5,2,-1.5,0)
            layer.quad(2.5,-2,3.5,0,2.5,2,1.5,0)
        break
        case 1094:
            layer.fill(150,0,0,fade)
            hexagon(layer,0,0,-7,-4,-2.5,-0.5,-8,0,-2.5,0.5,-7,4)
            hexagon(layer,0,0,7,-4,2.5,-0.5,8,0,2.5,0.5,7,4)
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
        break
        case 1095:
            layer.fill(255,50,255,fade)
            layer.quad(-3,-6,-1.2,0.6,3,6,1.2,-0.6)
            layer.fill(50,255,50,fade)
            layer.quad(3,-6,1.2,0.6,-3,6,-1.2,-0.6)
            layer.fill(75,fade)
            regStar(layer,0,0,6,2,2,6,6,0)
        break
        case 1096:
            layer.fill(255,50,50,fade)
            layer.rect(0,-3,10,2)
            layer.triangle(-3,-1,-5,4,-1,4)
            layer.triangle(3,-1,5,4,1,4)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
            layer.fill(200,fade)
            layer.quad(0,-1,-1.5,0.5,0,2,1.5,0.5)
        break
        case 1097:
            layer.fill(255,50,50,fade)
            layer.rect(0,-3,10,2)
            layer.triangle(-3,-1,-5,4,-1,4)
            layer.triangle(3,-1,5,4,1,4)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
            layer.triangle(-1,4.5,1,4.5,0,6)
            layer.fill(200,fade)
            layer.quad(0,-1,-1.5,0.5,0,2,1.5,0.5)
        break
        case 1098:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.stroke(0,50,150,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.beginShape()
            layer.vertex(-3,-5)
            layer.vertex(3,-5)
            layer.vertex(5,-3)
            layer.vertex(5,3)
            layer.vertex(3,5)
            layer.vertex(-3,5)
            layer.vertex(-5,3)
            layer.vertex(-5,-3)
            layer.endShape(CLOSE)
            layer.line(-5,-2,-3,-1)
            layer.line(-5,2,-3,1)
            layer.line(-3,-1,-3,1)
            layer.line(5,-2,3,-1)
            layer.line(5,2,3,1)
            layer.line(3,-1,3,1)
            layer.line(-2,-5,-1,-3)
            layer.line(2,-5,1,-3)
            layer.line(-1,-3,1,-3)
            layer.line(-2,5,-1,3)
            layer.line(2,5,1,3)
            layer.line(-1,3,1,3)
        break
        case 1099:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.scale(0.8)
            layer.stroke(0,50,150,fade)
            layer.strokeWeight(1.25)
            layer.noFill()
            layer.beginShape()
            layer.vertex(-3,-5)
            layer.vertex(3,-5)
            layer.vertex(5,-3)
            layer.vertex(5,3)
            layer.vertex(3,5)
            layer.vertex(-3,5)
            layer.vertex(-5,3)
            layer.vertex(-5,-3)
            layer.endShape(CLOSE)
            layer.line(-5,-2,-3,-1)
            layer.line(-5,2,-3,1)
            layer.line(-3,-1,-3,1)
            layer.line(5,-2,3,-1)
            layer.line(5,2,3,1)
            layer.line(3,-1,3,1)
            layer.line(-2,-5,-1,-3)
            layer.line(2,-5,1,-3)
            layer.line(-1,-3,1,-3)
            layer.line(-2,5,-1,3)
            layer.line(2,5,1,3)
            layer.line(-1,3,1,3)
        break
        case 1100:
            layer.fill(0,150,255,fade)
            layer.triangle(-3,6,-5,-3,-1,-3)
            layer.triangle(3,6,5,-3,1,-3)
            layer.rect(0,-4,10,1)
            layer.fill(255,200,255,fade)
            layer.quad(-1,-7.5,0,-5,0,5,-1,5)
            layer.fill(255,150,255,fade)
            layer.quad(1,-2.5,0,-5,0,5,1,5)
            layer.fill(255,255,255,fade)
            layer.rect(0,6,5,2)
            layer.rect(0,8,2,2)
        break
        case 1101:
            layer.fill(255,200,50)
            layer.rect(-3,4,2)
            layer.triangle(-2,3,-2,5,5,4)
            layer.triangle(-4,3,-2,5,5,-4)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 1102:
            layer.fill(0,150,255,fade)
            layer.quad(-8,0,0,-2,8,0,0,2)
            layer.quad(-2,0,0,-8,2,0,0,8)
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
        break
        case 1103:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=9;a<la;a++){
                layer.vertex(lsin(180*a/(la-1))*(5-a%2*2.5)+0.25,lcos(180*a/(la-1))*(5-a%2*2.5))
            }
            layer.endShape(CLOSE)
            layer.stroke(100,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=9;a<la;a++){
                layer.vertex(lsin(-180+180*a/(la-1))*(5-a%2*2.5)-0.25,lcos(-180+180*a/(la-1))*(5-a%2*2.5))
            }
            layer.endShape(CLOSE)
            layer.fill(150,0,0,fade)
            layer.noStroke()
            layer.triangle(0,6.5,0,9.5,1,9.5)
            layer.fill(100,fade)
            layer.triangle(0,6.5,-1,9.5,0,9.5)
        break
        case 1104:
            layer.fill(120,80,160,fade)
            pentagon(layer,-3,-6,3,-6,3,2,0,4,-3,2)
            layer.fill(240,fade)
            pentagon(layer,-1,-6,1,-6,1,2,0,4,-1,2)
            layer.fill(240,160,0,fade)
            layer.ellipse(0,4,5)
            layer.fill(240,200,40,fade)
            layer.ellipse(0,4,3)
        break
        case 1105:
            layer.fill(120,80,160,fade)
            pentagon(layer,-3,-6,3,-6,3,2,0,4,-3,2)
            layer.fill(240,fade)
            pentagon(layer,-1,-6,1,-6,1,2,0,4,-1,2)
            layer.fill(240,160,0,fade)
            layer.ellipse(0,4,5)
            layer.fill(240,200,40,fade)
            layer.ellipse(0,4,3)
            layer.fill(80,fade)
            layer.triangle(0,-1.5,0,1.5,6,0)
        break
        case 1106:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(225,25,25,fade)
            regStar(layer,0,0,5,6,6,2.5,2.5,180)
            layer.fill(150,0,0,fade)
            layer.triangle(4.5,0,0,-1,0,1)
            layer.triangle(1.5,-3,-3,-4,-3,-2)
            layer.triangle(1.5,3,-3,2,-3,4)
        break
        case 1107:
            layer.fill(242,204,252,fade)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(255,244,255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,1.6)
                layer.rotate(72)
            }
            layer.fill(115,9,135,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,244,255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(115,9,135,fade)
            layer.ellipse(-2,0,1.2)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
        break
        case 1108:
            layer.fill(40,fade)
            layer.ellipse(0,0,10)
            layer.stroke(240,fade)
            layer.strokeWeight(1)
            layer.line(2.25,-3,-2.25,3)
            layer.line(-2.25,-3,2.25,3)
            layer.line(-2.25,-3,-3,-2.5)
            layer.line(2.25,3,3,2.5)
            layer.noStroke()
            layer.fill(255,100,100,fade)
            layer.triangle(0,-4,-2,-7,2,-7)
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,5,5,3,3,0)
        break
        case 1109:
            layer.fill(75,fade)
            regStar(layer,0,0,6,2,2,6,6,0)
            layer.fill(100,60,100,fade)
            layer.ellipse(0,2,7)
            layer.fill(255,100,100,fade)
            layer.triangle(0,-2,-2,-5,2,-5)
        break
        case 1110:
            layer.fill(255,255,150,fade)
            layer.quad(-6,-6,1,-1,6,6,-1,1)
            layer.quad(-1,-1,2,-2,1,1,-2,2)
            layer.fill(175,100,0,fade)
            for(let a=0,la=8;a<la;a++){
                layer.ellipse(4*lsin(a*45),4*lcos(a*45),2.5)
            }
            layer.fill(80,fade)
            layer.triangle(-2,-1.5,-2,1.5,4,0)
        break
        case 1111:
            layer.fill(225,215,205,fade)
            layer.beginShape()
            layer.vertex(-3,1)
            layer.bezierVertex(0,0,3,-3,6,-7)
            layer.bezierVertex(3,-2,0,2,-3,4)
            layer.bezierVertex(-0.5,3,2,0.5,4.5,-3)
            layer.bezierVertex(2,1.5,-0.5,5,-3,6)
            layer.endShape()
        break
        case 1112:
            layer.fill(225,215,205,fade)
            layer.beginShape()
            layer.vertex(3,1)
            layer.bezierVertex(0,0,-3,-3,-6,-7)
            layer.bezierVertex(-3,-2,0,2,3,4)
            layer.bezierVertex(0.5,3,-2,0.5,-4.5,-3)
            layer.bezierVertex(-2,1.5,0.5,5,3,6)
            layer.endShape()
        break
        case 1113:
            layer.fill(225,215,205,fade)
            layer.beginShape()
            layer.vertex(0,-1)
            layer.bezierVertex(-3,-2,-6,-5,-9,-9)
            layer.bezierVertex(-6,-3,-3,1,0,1)
            layer.bezierVertex(3,1,6,-3,9,-9)
            layer.bezierVertex(6,-5,3,-2,0,-1)
            layer.endShape()
            layer.beginShape()
            layer.vertex(0,4)
            layer.bezierVertex(-3,1,-6,-2,-9,-6)
            layer.bezierVertex(-6,0,-3,4,0,4)
            layer.bezierVertex(3,4,6,0,9,-6)
            layer.bezierVertex(6,-2,3,1,0,2)
            layer.endShape()
            layer.fill(245,fade)
            layer.ellipse(0,0,8)
            layer.fill(235,fade)
            layer.ellipse(0,0,7)
            layer.fill(175,fade)
            layer.ellipse(-1.5,-0.5,3)
            layer.ellipse(2,1,2)
        break
        case 1114:
            layer.fill(255,200,0,fade)
            layer.arc(0,0,10,10,-180,-120)
            layer.arc(0,0,10,10,-60,0)
            layer.arc(0,0,10,10,60,120)
            layer.fill(40,fade)
            layer.arc(0,0,10,10,0,60)
            layer.arc(0,0,10,10,-120,-60)
            layer.arc(0,0,10,10,120,180)
            layer.triangle(0,6,1,8,-1,8)
        break
        case 1115:
            layer.fill(150,fade)
            layer.rect(0,0,7.5,10,2)
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
            layer.noStroke()
            layer.triangle(0,5,1,7,-1,7)
        break
        case 1116:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.fill(40,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 1117:
            layer.fill(200,255,255,fade)
            layer.quad(-4,0,0,-5,4,0,0,5)
            layer.fill(225,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.noFill()
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
        break
        case 1118:
            displayMtgManaSymbol(layer,0,0,0,0,0.4,fade,-1,[])
            layer.noFill()
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
        break
        case 1119:
            displayMtgManaSymbol(layer,0,0,1,0,0.4,fade,-1,[])
            layer.noFill()
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
        break
        case 1120:
            displayMtgManaSymbol(layer,0,0,2,0,0.4,fade,-1,[])
            layer.noFill()
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
        break
        case 1121:
            displayMtgManaSymbol(layer,0,0,3,0,0.4,fade,-1,[])
            layer.noFill()
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
        break
        case 1122:
            displayMtgManaSymbol(layer,0,0,4,0,0.4,fade,-1,[])
            layer.noFill()
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
        break
        case 1123:
            displayMtgManaSymbol(layer,0,0,5,0,0.4,fade,-1,[])
            layer.noFill()
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
        break
        case 1124:
            displayMtgManaSymbol(layer,0,0,6,0,0.4,fade,-1,[])
            layer.noFill()
            layer.stroke(40,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(0,0,0,-3.25)
            layer.line(0,0,2,2)
        break
        case 1125:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 1126:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 1127:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(75,fade)
            layer.rect(-5,0,2)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-0.6,-4.8,0.6,-4.8,0,-6)
            layer.triangle(-0.6,4.8,0.6,4.8,0,6)
        break
        case 1128:
            layer.fill(40,fade)
            layer.ellipse(0,0,10)
            layer.stroke(240,fade)
            layer.strokeWeight(1)
            layer.line(2.25,-3,-2.25,3)
            layer.line(-2.25,-3,2.25,3)
            layer.line(-2.25,-3,-3,-2.5)
            layer.line(2.25,3,3,2.5)
        break
        case 1129:
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-2,3,2,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(-90)
            layer.triangle(-4.5,-2,-7,0,-4.5,2)
            layer.triangle(4.5,-2,7,0,4.5,2)
        break
        case 1130:
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-2,3,2,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(-90)
            layer.rect(0,-5,8,1)
            layer.triangle(-4.5,-2,-7,0,-4.5,2)
            layer.triangle(4.5,-2,7,0,4.5,2)
        break
        case 1131:
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-2,3,2,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(-90)
            layer.rect(0,-5,8,1)
            layer.rect(0,-6.5,8,1)
            layer.triangle(-4.5,-2,-7,0,-4.5,2)
            layer.triangle(4.5,-2,7,0,4.5,2)
        break
        case 1132:
            layer.fill(50,200,255,fade)
            layer.ellipse(0,0,9)
            layer.triangle(-1,-5,1,-5,0,-6.5)
            layer.triangle(-1,5,1,5,0,6.5)
            layer.fill(255,50,50,fade)
            layer.quad(0,0,-1,-4,0,-8,1,-4)
            layer.fill(50,255,50,fade)
            layer.rotate(120)
            layer.quad(0,0,-1,-4,0,-8,1,-4)
            layer.fill(50,50,255,fade)
            layer.rotate(120)
            layer.quad(0,0,-1,-4,0,-8,1,-4)
            layer.fill(200,255,255,fade)
            layer.rotate(-240)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,1,-5,1,-4.5,-1)
            layer.triangle(4,1,5,1,4.5,-1)
            layer.ellipse(-4,4,2)
        break
        case 1133:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
        break
        case 1134:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
        break
        case 1135:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-2,-7,0,-8,2)
            layer.triangle(-1,4.5,1,4.5,0,6)
        break
        case 1136:
            layer.fill(150,175,200,fade)
            layer.rect(0,0,8,8)
            layer.triangle(-1,-4,1,-4,0,-7)
            layer.triangle(-4,-1,-4,1,-7,0)
            layer.triangle(-1,4,1,4,0,7)
            layer.triangle(4,-1,4,1,7,0)
            layer.triangle(0,7,-1,10,1,10)
        break
        case 1137:
            layer.fill(150,175,200,fade)
            layer.rect(0,0,8,8)
            layer.triangle(-1,-4,1,-4,0,-7)
            layer.triangle(-4,-1,-4,1,-7,0)
            layer.triangle(-1,4,1,4,0,7)
            layer.triangle(4,-1,4,1,7,0)
            layer.triangle(0,7,-1,10,1,10)
            layer.triangle(0,10.5,-1,13.5,1,13.5)
        break
        case 1138:
            layer.fill(150,175,200,fade)
            layer.rect(0,0,8,8)
            layer.triangle(-1,-4,1,-4,0,-7)
            layer.triangle(-4,-1,-4,1,-7,0)
            layer.triangle(-1,4,1,4,0,7)
            layer.triangle(4,-1,4,1,7,0)
            layer.triangle(0,7,-1,10,1,10)
            layer.triangle(0,10.5,-1,13.5,1,13.5)
            layer.triangle(0,14,-1,17,1,17)
        break
        case 1139:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.fill(255,255,50,fade)
            layer.quad(-3,-1,-1,-3,3,1,1,3)
            layer.fill(150,0,200,fade)
            layer.quad(-5,-0.5,5,-0.5,2.5,-2.5*constants.sqrt3,-2.5,-2.5*constants.sqrt3)
            layer.quad(-5,0.5,5,0.5,2.5,2.5*constants.sqrt3,-2.5,2.5*constants.sqrt3)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,-1,-5,-1,-4.5,1)
            layer.triangle(4,-1,5,-1,4.5,1)
        break
        case 1140:
            layer.fill(200,0,0,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.fill(255,255,50,fade)
            layer.quad(-3,-1,-1,-3,3,1,1,3)
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
        break
        case 1141:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
        break
        case 1142:
            layer.fill(140,120,160,fade)
            layer.stroke(120,100,140,fade)
            layer.strokeWeight(1)
            regPoly(layer,0,0,8,3.5,3.5,0)
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,3.75,5,1)
        break
        case 1143:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(75,fade)
            layer.rect(-5,0,2)
            layer.rect(-8,0,2)
            layer.rect(-11,0,2)
            layer.rect(-14,0,2)
        break
        case 1144:
            layer.stroke(255,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.fill(255,fade)
            layer.noStroke()
            layer.triangle(0,6.5,-1,9.5,1,9.5)
        break
        case 1145:
            layer.stroke(255,200,255,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.fill(255,200,255,fade)
            layer.noStroke()
            layer.triangle(0,6.5,-1,9.5,1,9.5)
        break
        case 1146:
            layer.fill(150,0,200,fade)
            layer.quad(-5,-0.5,5,-0.5,2.5,-2.5*constants.sqrt3,-2.5,-2.5*constants.sqrt3)
            layer.quad(-5,0.5,5,0.5,2.5,2.5*constants.sqrt3,-2.5,2.5*constants.sqrt3)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,-0.5,-4,0.5,-5,0)
            layer.triangle(4,-0.5,4,0.5,5,0)
        break
        case 1147:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(-2,4,-4,-2,0,-2)
            layer.triangle(1,-2,1,2,5,0)
        break
        case 1148:
            layer.fill(150,175,200,fade)
			layer.triangle(-3.6,-3.6,2.4,-3.6,2.4,-7.2)
			layer.arc(2.4,-3.6,12,19.2,90,180)
            layer.fill(255,125,0,fade)
            layer.rect(-1.25,-1.25,6,6)
            layer.triangle(-4.75,0,-4.75,-2.5,-7,-1.25)
            layer.fill(255,255,0,fade)
            layer.rect(0,0,6,6)
            layer.fill(125,255,0,fade)
            layer.rect(1.25,1.25,6,6)
            layer.triangle(4.75,0,4.75,2.5,7,1.25)
        break
        case 1149:
            layer.fill(140,120,160,fade)
            layer.stroke(120,100,140,fade)
            layer.strokeWeight(1)
            regPoly(layer,0,0,8,3.5,3.5,0)
            layer.noStroke()
            layer.fill(200,fade)
            layer.triangle(-4,2,0,2,-2,-4)
            layer.triangle(4,2,0,2,2,-4)
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.75)
            layer.noFill()
            layer.ellipse(0,0,12,12)
            layer.line(-3*constants.sqrt2,3*constants.sqrt2,3*constants.sqrt2,-3*constants.sqrt2)
        break
        case 1150:
            layer.fill(200,fade)
            layer.triangle(-4,2,0,2,-2,-4)
            layer.triangle(4,2,0,2,2,-4)
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.75)
            layer.noFill()
            layer.ellipse(0,0,12,12)
            layer.line(-3*constants.sqrt2,3*constants.sqrt2,3*constants.sqrt2,-3*constants.sqrt2)
        break
        case 1151:
            layer.fill(150,fade)
            layer.rect(0,0,7.5,10,2)
            layer.rect(-6,0,3,3)
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
        break
        case 1152:
            layer.fill(150,175,200,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.triangle(0,3.5,-1,6,1,6)
        break
        case 1153:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(40,fade)
            layer.ellipse(0,-4,1.2)
            layer.ellipse(0,-2,1.2)
            layer.ellipse(0,0,1.2)
            layer.ellipse(0,2,1.2)
            layer.ellipse(0,4,1.2)
            layer.fill(200,100,200,fade)
            layer.rect(0,0,3)
        break
        case 1154:
            layer.fill(150,175,200,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.rect(0,4,10,1)
        break

    }
    //mark s
    layer.pop()
}
function displayMtgManaIcon(layer,x,y,type,direction,size,fade){
    layer.push()
    layer.translate(x,y)
    layer.rotate(direction)
    layer.scale(size)
    layer.strokeJoin(ROUND)
    layer.noFill()
    layer.strokeWeight(2)
    switch(type){
        case -1:
            layer.stroke(160,150,130,fade)
            layer.quad(-5,0,0,-5,5,0,0,5)
        break
        case 0:
            layer.stroke(120,fade)
            layer.rect(-1.5,1.5,7)
            layer.quad(-5,-2,-2,-5,5,-5,2,-2)
            layer.quad(2,5,5,2,5,-5,2,-2)
        break
        case 1:
            layer.stroke(160,160,80,fade)
            layer.line(0,-6,0,6)
            layer.line(-3*constants.sqrt3,-3,+3*constants.sqrt3,3)
            layer.line(-3*constants.sqrt3,3,+3*constants.sqrt3,-3)
        break
        case 2:
            layer.stroke(40,100,160,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.beginShape()
            layer.vertex(-2*constants.sqrt2,-2*constants.sqrt2)
            layer.vertex(0,-4*constants.sqrt2)
            layer.vertex(2*constants.sqrt2,-2*constants.sqrt2)
            layer.endShape()
        break
        case 3:
            layer.stroke(80,20,80,fade)
            layer.arc(0,0,10,10,-270,45)
            layer.line(0,0,0,5.8)
        break
        case 4:
            layer.stroke(40,160,40,fade)
            regPoly(layer,0,0,6,5,5,30)
            layer.line(2.5,-2.5*constants.sqrt3,-2.5,2.5*constants.sqrt3)
        break
        case 5:
            layer.stroke(160,40,40,fade)
            layer.quad(-3,0,0,-6,3,0,0,6)
        break
        case 6:
            layer.stroke(250,fade)
            regStar(layer,0,0,5,2.5,2.5,6,6,0)
        break
    }
    layer.strokeJoin(MITER)
    layer.strokeCap(ROUND)
    layer.pop()
}
function displayMtgManaSymbol(layer,x,y,type,direction,size,fade,variant=-1,args=[]){
    layer.push()
    layer.translate(x,y)
    layer.rotate(direction)
    layer.scale(size)
    layer.strokeCap(SQUARE)
    switch(variant){
        case 0:
            layer.noStroke()
            if(args[1]>0){
                layer.fill(100,255,255,args[1]*fade*0.5)
                layer.arc(0,0,20,25,45,135)
                layer.arc(0,0,20,25,55,125)
                layer.arc(0,0,20,25,65,115)
            }
            if(args[2]>0){
                layer.fill(100,255,255,args[2]*fade*0.5)
                layer.arc(0,0,20,25,-135,-45)
                layer.arc(0,0,20,25,-125,-55)
                layer.arc(0,0,20,25,-115,-65)
            }
        break
        case 1:
            layer.noStroke()
            if(args[1]>0){
                layer.fill(100,255,255,args[1]*fade*0.5)
                layer.arc(0,0,17,22,45,135)
                layer.arc(0,0,17,22,55,125)
                layer.arc(0,0,17,22,65,115)
            }
            if(args[2]>0){
                layer.fill(100,255,255,args[2]*fade*0.5)
                layer.arc(0,0,17,22,-135,-45)
                layer.arc(0,0,17,22,-125,-55)
                layer.arc(0,0,17,22,-115,-65)
            }
        break
        case 2:
            layer.noStroke()
            if(args[0]>0){
                layer.fill(40,args[0]*fade)
                layer.ellipse(0,0,23.6)
            }
        break
    }
    let fill=[0,0,0]
    let stroke=[0,0,0]
    let map=[]
    switch(type){
        case 0: case -2: case -3:
            fill=[180,180,180]
            stroke=[140,140,140]
        break
        case -1:
            fill=[220,210,190]
            stroke=[180,170,150]
        break
        case 1:
            fill=[240,240,120]
            stroke=[200,200,100]
        break
        case 2:
            fill=[60,150,240]
            stroke=[50,125,200]
        break
        case 3:
            fill=[120,30,120]
            stroke=[100,25,100]
        break
        case 4:
            fill=[60,240,60]
            stroke=[50,200,50]
        break
        case 5:
            fill=[240,60,60]
            stroke=[200,50,50]
        break
        case 6:
            let gradient=[new p5.ConicGradient(0,0,0),new p5.ConicGradient(0,0,0),new p5.ConicGradient(0,0,0)]
            layer.colorMode(HSB,360,1,1,1)
            gradient[0].colors(0.0,
                layer.color(0,1,0.9,fade),1/6,
                layer.color(60,1,0.9,fade),1/3,
                layer.color(120,1,0.9,fade),1/2,
                layer.color(180,1,0.9,fade),2/3,
                layer.color(240,1,0.9,fade),5/6,
                layer.color(300,1,0.9,fade),1.0,
                layer.color(360,1,0.9,fade))
            gradient[1].colors(0.0,
                layer.color(0,1,1,fade),1/6,
                layer.color(60,1,1,fade),1/3,
                layer.color(120,1,1,fade),1/2,
                layer.color(180,1,1,fade),2/3,
                layer.color(240,1,1,fade),5/6,
                layer.color(300,1,1,fade),1.0,
                layer.color(360,1,1,fade))
            gradient[2].colors(0.0,
                layer.color(0,1,0.8,fade),1/6,
                layer.color(60,1,0.8,fade),1/3,
                layer.color(120,1,0.8,fade),1/2,
                layer.color(180,1,0.8,fade),2/3,
                layer.color(240,1,0.8,fade),5/6,
                layer.color(300,1,0.8,fade),1.0,
                layer.color(360,1,0.8,fade))
            layer.noStroke()
            layer.fill(0,fade)
            layer.fillGradient(gradient[0])
            layer.ellipse(0,0,21.5)
            layer.fillGradient(gradient[1])
            layer.ellipse(0,0,18.5)
            layer.fillGradient(gradient[2])
            for(let c=0,lc=5;c<lc;c++){
                layer.quad(lsin(c*72)*5.5,lcos(c*72)*5.5,lsin(c*72-18)*8,lcos(c*72-18)*8,lsin(c*72)*8.5,lcos(c*72)*8.5,lsin(c*72+18)*8,lcos(c*72+18)*8)
            }
            layer.colorMode(RGB,255,255,255,1)
        break
        case 7: case 8: case 9: case 10: case 11: case 12: case 13: case 14: case 15: case 16:
            map=mtgSplitColor(type)
        break
    }
    if(map.length>0){
        fill=[]
        stroke=[]
        for(let a=0,la=map.length;a<la;a++){
            fill.push([[180,180,180],[240,240,120],[60,150,240],[120,30,120],[60,240,60],[240,60,60]][map[a]])
            stroke.push([[140,140,140],[200,200,100],[50,125,200],[100,25,100],[50,200,50],[200,50,50]][map[a]])
        }
    }
    layer.strokeWeight(1.5)
    switch(type){
        case -2: case -3:
            layer.fill(...fill,fade)
            layer.stroke(...stroke,fade)
            switch(variant){
                case 1:
                    layer.rect(-4.5,-4.5,9)
                    layer.arc(0,0,18,18,-90,180)
                    layer.noStroke()
                    layer.ellipse(0,0,16)
                break
                default:
                    layer.ellipse(0,0,20)
                break
            }
            layer.fill(0,fade)
            layer.noStroke()
            layer.textSize(args[3]>=10?12:15)
            layer.text(type==-3?'X':args[3],0,1)
        break
        case -1: case 0: case 1: case 2: case 3: case 4: case 5:
            layer.fill(...fill,fade)
            layer.stroke(...stroke,fade)
            switch(variant){
                case 1:
                    layer.rect(-4.5,-4.5,9)
                    layer.arc(0,0,18,18,-90,180)
                    layer.noStroke()
                    layer.ellipse(0,0,16)
                break
                default:
                    layer.ellipse(0,0,20)
                break
            }
            displayMtgManaIcon(layer,0,0,type,0,1,fade)
            if(variant==1){
                layer.fill(0,fade)
                layer.noStroke()
                layer.textSize(args[3]>=10?12:15)
                layer.text(type==-3?'X':args[3],0,1)
            }
        break
        case 6:
            displayMtgManaIcon(layer,0,0,type,0,1,fade)
        break
        case 7: case 8: case 9: case 10: case 11: case 12: case 13: case 14: case 15: case 16:
            layer.fill(...fill[0],fade)
            layer.stroke(...stroke[0],fade)
            switch(variant){
                case 1:
                    //layer.arc(0,0,18,18,-225,-45)
                    layer.arc(0,0,18,18,45,225)
                    layer.noStroke()
                    //layer.arc(0,0,16,16,-225,-45)
                    layer.arc(0,0,16,16,45,225)
                break
                default:
                    //layer.arc(0,0,20,20,-225,-45)
                    layer.arc(0,0,20,20,45,225)
                break
            }
            layer.fill(...fill[1],fade)
            layer.stroke(...stroke[1],fade)
            switch(variant){
                case 1:
                    layer.rect(-4.5,-4.5,9)
                    //layer.arc(0,0,18,18,-90,45)
                    layer.arc(0,0,18,18,-225,-90)
                    //layer.arc(0,0,18,18,135,180)
                    layer.arc(0,0,18,18,0,45)
                    layer.noStroke()
                    //layer.arc(0,0,16,16,-45,135)
                    layer.arc(0,0,16,16,-135,45)
                break
                default:
                    //layer.arc(0,0,20,20,-45,135)
                    layer.arc(0,0,20,20,-135,45)
                break
            }
            /*displayMtgManaIcon(layer,-3.2,-3.2,map[0],0,0.5,1)
            displayMtgManaIcon(layer,3.2,3.2,map[1],0,0.5,1)*/
            displayMtgManaIcon(layer,-3.2,3.2,map[0],0,0.5,1)
            displayMtgManaIcon(layer,3.2,-3.2,map[1],0,0.5,1)
        break
    }
    layer.strokeCap(ROUND)
    switch(variant){
        case 0: case 1:
            if(args[0]<1){
                layer.stroke(0,(1-args[0])*fade)
                layer.strokeWeight(1.2)
                layer.noFill()
                switch(variant){
                    case 1:
                        layer.line(0,-9,-9,-9)
                        layer.line(-9,0,-9,-9)
                        layer.arc(0,0,18.3,18.3,-90,180)
                        layer.line(-6,-6,-9,-9)
                    break
                    default:
                        layer.ellipse(0,0,20.3)
                        layer.line(7,7,-7,-7)
                    break
                }
            }
        break
        case 3:
            if(args[0]>0){
                layer.stroke(200,255,200,args[0]*fade)
                layer.strokeWeight(1)
                layer.noFill()
                layer.ellipse(0,0,20.5)
            }
        break
    }
    layer.pop()
}
function displayOrb(layer,x,y,typeFades,detail,direction,size,fade,id,time=0){
    layer.push()
    layer.translate(x,y)
    layer.rotate(direction)
    layer.scale(size)
    /*layer.fill(255,fade/5)
    layer.noStroke()
    layer.ellipse(0,0,20)*/
    layer.stroke(255,fade)
    layer.strokeWeight(1)
    layer.strokeJoin(ROUND)
    layer.noFill()
    layer.rotate(time)
    for(let a=0,la=3;a<la;a++){
        layer.arc(0,0,20,20,0,60)
        layer.triangle(10,0,9,2,9.5,2)
        layer.rotate(120)
    }
    layer.rotate(-time-360)
    layer.strokeJoin(MITER)
    layer.noStroke()
    layer.fill(255,fade)
    layer.textSize(10)
    layer.text(id+1,0,20)
    for(let a=0,la=constants.orbNumber;a<la;a++){
        if(typeFades[a]>0){
            switch(a){
                case 0:
                    layer.stroke(100,255,100,fade*typeFades[a])
                    layer.strokeWeight(3)
                    layer.line(-6,0,6,0)
                    layer.line(-3,-3*constants.sqrt3,3,3*constants.sqrt3)
                    layer.line(-3,3*constants.sqrt3,3,-3*constants.sqrt3)
                break
                case 1:
                    layer.noFill()
                    layer.stroke(100,255,255,fade*typeFades[a])
                    layer.strokeWeight(2)
                    layer.quad(-4,0,0,-4,4,0,0,4)
                    layer.strokeWeight(1)
                    layer.quad(-7,0,0,-7,7,0,0,7)
                break
                case 2:
                    layer.stroke(255,100,100,fade*typeFades[a])
                    layer.strokeWeight(3)
                    layer.line(-6,0,6,0)
                    layer.line(-2,-3,-2,3)
                    layer.line(2,-3,2,3)
                break
                case 3:
                    layer.noFill()
                    layer.stroke(255,255,100,fade*typeFades[a])
                    layer.strokeWeight(3)
                    layer.ellipse(0,0,10)
                break
                case 4:
                    layer.noFill()
                    layer.stroke(100,0,100,fade*typeFades[a])
                    layer.strokeWeight(1.5)
                    layer.beginShape()
                    layer.vertex(0,-2.5)
                    layer.vertex(-4.25,-4.25)
                    layer.vertex(-2,1)
                    layer.vertex(-3.5,4.5)
                    layer.vertex(0,3)
                    layer.vertex(3.5,4.5)
                    layer.vertex(2,1)
                    layer.vertex(4.25,-4.25)
                    layer.endShape(CLOSE)
                    layer.line(0,-2.5,-1.25,-5.5)
                    layer.line(0,-2.5,1.25,-5.5)
                break
                case 5:
                    layer.stroke(255,175,100,fade*typeFades[a])
                    layer.strokeWeight(2.5)
                    layer.line(-3,0,3,0)
                    layer.line(-3,0,0,-7)
                    layer.line(3,0,0,7)
                break
                case 6:
                    layer.noFill()
                    layer.stroke(255,255,100,fade*typeFades[a])
                    layer.strokeWeight(2)
                    regTriangle(layer,0,0,6,6,60)
                    layer.line(0,0,0,6)
                    layer.line(0,0,-3*constants.sqrt3,-3)
                    layer.line(0,0,3*constants.sqrt3,-3)
                break
                case 7:
                    layer.stroke(150,0,0,fade*typeFades[a])
                    layer.strokeWeight(2)
                    layer.line(0,6,-6,2)
                    layer.line(0,6,6,2)
                    layer.line(-6,2,-3,-6)
                    layer.line(0,0,-3,-6)
                    layer.line(6,2,3,-6)
                    layer.line(0,0,3,-6)
                break
                case 8:
                    layer.noFill()
                    layer.stroke(200,255,255,fade*typeFades[a])
                    layer.strokeWeight(3)
                    regPoly(layer,0,0,5,6,6,36)
                    layer.strokeWeight(2)
                    layer.line(0,4,0,-6)
                break
                case 9:
                    layer.noFill()
                    layer.stroke(255,50,50,fade*typeFades[a])
                    layer.strokeWeight(3)
                    layer.triangle(0,-5,-4,4,4,4)
                break
                case 10:
                    layer.noFill()
                    layer.stroke(255,50,50,fade*typeFades[a])
                    layer.strokeWeight(3)
                    layer.triangle(0,5,-4,-4,4,-4)
                break
                case 11:
                    layer.stroke(150,175,50,fade*typeFades[a])
                    layer.strokeWeight(3)
                    layer.line(-3,-5,0,6)
                    layer.line(3,-5,0,6)
                    layer.line(-5,-2,0,6)
                    layer.line(5,-2,0,6)
                break
                case 12:
                    layer.noStroke()
                    layer.fill(200,fade*typeFades[a]*0.5)
                    layer.ellipse(0,0,12)
                    layer.stroke(255,fade*typeFades[a]*0.5)
                    layer.strokeWeight(2)
                    layer.noFill()
                    layer.arc(0,0,8,8,-150,-120)
                    layer.fill(255,fade*typeFades[a])
                    layer.noStroke()
                    layer.textSize(10)
                    layer.text(detail,0,0)
                break
                case 13:
                    layer.translate(-15,0)
                    layer.noFill()
                    let gradient=new p5.LinearGradient(-15,30)
                    gradient.colors(0.0,color(255,50,50,fade*typeFades[a]),1.0,color(50,50,255,fade*typeFades[a]))
                    layer.stroke(0)
                    layer.strokeGradient(gradient)
                    layer.strokeWeight(2)
                    layer.line(15,0,15,8)
                    layer.line(15,0,15-4*constants.sqrt3,-4)
                    layer.line(15,0,15+4*constants.sqrt3,-4)
                    layer.quad(9,0,15,-6,21,0,15,6)
                    layer.translate(15,0)
                break
                case 14:
                    layer.noFill()
                    layer.stroke(240,220,200,fade*typeFades[a])
                    layer.strokeWeight(2)
                    layer.quad(0,-6,-6,0,0,6,6,0)
                    layer.line(-2,-4,-2,4)
                    layer.line(2,-4,2,4)
                break
                case 15:
                    layer.noFill()
                    layer.stroke(180,150,180,fade*typeFades[a])
                    layer.strokeWeight(2)
                    layer.arc(0,-3,6,6,-180,0)
                    layer.arc(3,0,6,6,-90,90)
                    layer.arc(0,3,6,6,0,180)
                    layer.arc(-3,0,6,6,90,270)
                    layer.point(0,0)
                break
                case 16:
                    layer.noFill()
                    layer.stroke(120,40,30,fade*typeFades[a])
                    layer.strokeWeight(2)
                    layer.ellipse(0,0,8)
                    layer.strokeWeight(3)
                    /*layer.line(-5,-5,5,-5)
                    layer.line(-5,5,5,5)*/
                    layer.line(-7,0,0,-7)
                    layer.line(7,0,0,7)
                    layer.point(0,0)
                    layer.fill(255,fade*typeFades[a])
                    layer.noStroke()
                    layer.textSize(10)
                    layer.text(detail,0,0)
                break
                case 17:
                    layer.noStroke()
                    layer.fill(240,180,0,fade*typeFades[a]*0.5)
                    layer.quad(-4,-1,-3,-5,3,-5,4,-1)
                    layer.quad(-8.5,3,-7.5,-1,-1.5,-1,-0.5,3)
                    layer.quad(8.5,3,7.5,-1,1.5,-1,0.5,3)
                    layer.fill(240,210,30,fade*typeFades[a]*0.5)
                    layer.quad(-0.5,-3,0,-5,3,-5,3.5,-3)
                    layer.quad(-5,1,-4.5,-1,-1.5,-1,-1,1)
                    layer.quad(8,1,7.5,-1,4.5,-1,4,1)
                break
                case 18:
                    layer.noFill()
                    layer.stroke(200,0,0,fade*typeFades[a])
                    layer.strokeWeight(1.5)
                    layer.arc(0,4.5,6,6,-180,0)
                    layer.arc(0,-1.5,6,6,-30,210)
                    layer.arc(0,0,16,12,-45,225)
                    layer.line(-7,1.5,-5.5,1.5)
                    layer.line(7,1.5,5.5,1.5)
                break
                case 19:
                    layer.noFill()
                    layer.stroke(80,240,0,fade*typeFades[a])
                    layer.strokeWeight(1.5)
                    layer.line(-1.5,-6,-1.5,6)
                    layer.line(1.5,-6,1.5,6)
                    layer.line(-6,-1.5,6,-1.5)
                    layer.line(-6,1.5,6,1.5)
                    layer.point(-4.5,-4.5)
                    layer.point(4.5,-4.5)
                    layer.point(-4.5,4.5)
                    layer.point(4.5,4.5)
                break
            }
        }
    }
    layer.pop()
}
/*
0-Basic
1-Shield
2-Explosive
3-Energy
4-Dark
5-Electric
6-Light
7-Flame
8-Ice
9-Buff
10-Nerf
11-Poison
12-Glass
13-Dual
14-Crystal
15-Dust
16-Iron
17-Gold
18-Bleed
19-Life

CURRENT:
Basic - Shield
Dark - Light
Electric - Dust
Crystal - Iron
Glass - Energy
Dual - Dual
Poison - Bleed
Gold - Life

Flame - Ice
Nerf - Buff

OLD:
Basic - Shield
Dark - Light
Electric - Dust
Crystal - Iron
Explosive - Energy
Glass - Dual
Poison - Gold
*/
function playerSymbolColor(type){
    switch(type){
        case 0:
            return [240,240,240]
        case 1:
            return [0,50,100]
        case 2:
            return [125,200,125]
        case 3:
            return [255,175,175]
        case 4:
            return [100,0,150]
        case 5:
            return [255,200,100]
        case 6:
            return [100,225,255]
        case 7:
            return [200,50,150]
        case 8:
            return [150,255,150]
        case 9:
            return [240,80,60]
        case 10:
            return [180,180,80]
        case 11:
            return [200,200,255]
        case 12:
            return [240,80,100]
        case 13:
            return [240,180,60]
        case 14:
            return [80,0,100]
        case 15:
            return [80,200,160]
        case 16:
            return [240,240,180]
        case 17:
            return [200,100,175]
        case 18:
            return [75,50,125]
        case 19:
            return [75,255,225]
        case 20:
            return [120,160,40]
        case 21:
            return [240,200,180]
        case 22:
            return [135,90,150]
        case 23:
            return [195,205,185]
        case 24:
            return [210,30,15]
        case 25:
            return [240,135,150]
        case 26:
            return [255,219,129]
        case 27:
            return [125,125,125]
        case 28:
            return [75,75,75]
        case 29:
            return [255,150,150]
        case 30:
            return [160,160,140]
        case 31:
            return [125,145,180]
        case 32:
            return [200,180,180]
        case 33:
            return [160,100,140]
        case 34:
            return [140,180,160]
        case 35:
            return [0,0,0]
        case 36:
            return [50,60,70]
        case 37:
            return [180,180,180]
        case 38:
            return [120,60,70]
        case 39:
            return [60,80,100]
        default:
            return [120,120,120]
    }
}
function displayPlayerSymbol(layer,x,y,type,direction,size,fade,center=true){
    layer.push()
    layer.translate(x,y)
    layer.rotate(direction)
    layer.scale(size)
    /*layer.fill(0,fade)
    layer.ellipse(0,0,60)*/
    layer.noStroke()
    layer.fill(...playerSymbolColor(type),fade)
    if(center){
        layer.ellipse(0,0,50)
    }
    layer.fill(255,fade)
    switch(type){
        case 0:
            layer.fill(160,fade)
            /*layer.triangle(0,0,-20,0,0,-20)
            layer.triangle(0,0,20,0,0,20)
            layer.triangle(0,0,-20,0,0,20)
            layer.triangle(0,0,20,0,0,-20)*/
            layer.quad(0,-20,-20,0,0,20,20,0)
            layer.fill(240,fade)
            /*layer.triangle(0,0,-16,0,0,16)
            layer.triangle(0,0,16,0,0,-16)*/
            layer.quad(-16,0,0,16,0,8,-8,0)
            layer.quad(16,0,0,-16,0,-8,8,0)
            layer.triangle(0,0,8,0,0,8)
            layer.triangle(0,0,-8,0,0,-8)
        break
        case 1:
            layer.beginShape()
            layer.vertex(-20,0)
            layer.vertex(0,-20/constants.sqrt3)
            layer.vertex(20,0)
            layer.vertex(10,-10*constants.sqrt3)
            layer.vertex(-10,-10*constants.sqrt3)
            layer.endShape()
            layer.beginShape()
            layer.vertex(-20,0)
            layer.vertex(0,20/constants.sqrt3)
            layer.vertex(20,0)
            layer.vertex(10,10*constants.sqrt3)
            layer.vertex(-10,10*constants.sqrt3)
            layer.endShape()
            layer.ellipse(0,0,10)
            /*layer.beginShape()
            layer.vertex(-20,0)
            layer.vertex(5,-20/constants.sqrt3)
            layer.vertex(20,0)
            layer.vertex(10,-10*constants.sqrt3)
            layer.vertex(-10,-10*constants.sqrt3)
            layer.endShape()
            layer.beginShape()
            layer.vertex(-20,0)
            layer.vertex(5,20/constants.sqrt3)
            layer.vertex(20,0)
            layer.vertex(10,10*constants.sqrt3)
            layer.vertex(-10,10*constants.sqrt3)
            layer.endShape()
            layer.ellipse(5,0,10)*/
        break
        case 2:
            //layer.rotate(45)
            //layer.ellipse(0,0,32,42)
            /*layer.stroke(125,200,125,fade)
            layer.strokeWeight(3)
            layer.line(0,17,0,-8)
            layer.line(0,10,-8,5)
            layer.line(0,10,8,5)
            layer.line(0,0,-6,-3.75)
            layer.line(0,0,6,-3.75)*/
            layer.rotate(36)
            layer.ellipse(0,0,24,42)
            layer.fill(125,200,125,fade)
            layer.triangle(0,-18,-1.5,24,1.5,24)
            for(let a=0,la=4;a<la;a++){
                layer.triangle(0,15-a*8.4+a*a*0.3,0,12-a*7.95+a*a*0.3,-10+a*1.8,4.5-a*6.9+a*a*0.3)
                layer.triangle(0,15-a*8.4+a*a*0.3,0,12-a*7.95+a*a*0.3,10-a*1.8,4.5-a*6.9+a*a*0.3)
            }
            layer.rotate(-45)
        break
        case 3:
            for(let a=0,la=5;a<la;a++){
                layer.beginShape()
                layer.vertex(0,0)
                layer.bezierVertex(-8,-7,-8,-14,-2,-21)
                layer.vertex(0,-18)
                layer.vertex(2,-21)
                layer.bezierVertex(8,-14,8,-7,0,0)
                layer.rotate(72)
                layer.endShape()
            }
            layer.fill(255,175,175,fade)
            layer.rotate(-12)
            for(let a=0;a<5;a++){
                layer.quad(0,-1,-1,-6,0,-10,1,-6)
                layer.rotate(72)
            }
            layer.ellipse(0,0,4,4)
        break
        case 4:
            /*for(let a=0,la=4;a<la;a++){
                layer.rotate(90)
                layer.triangle(-9,0,9,0,0,21)
                layer.triangle(-5,-5,5,5,11,-11)
            }
            layer.fill(100,0,150,fade)
            for(let a=0,la=4;a<la;a++){
                layer.rotate(90)
                layer.triangle(-4,0,4,0,0,8)
            }*/
            layer.ellipse(0,0,30)
            for(let a=0,la=8;a<la;a++){
                if(a%4!=2){
                    layer.triangle(-3.6,-14.5,3.6,-14.5,0,-21)
                }
                layer.rotate(45)
            }
            layer.fill(100,0,150,fade)
            layer.ellipse(0,0,24)
            for(let a=0,la=8;a<la;a++){
                if(a%4!=2){
                    layer.triangle(-2.4,-11.5,2.4,-11.5,0,-16)
                }
                layer.rotate(45)
            }
            /*layer.fill(255,fade)
            for(let a=0,la=8;a<la;a++){
                layer.arc(0,0,24,24,(a-0.2)/la*360,(a+0.2)/la*360)
            }
            layer.fill(100,0,150,fade)
            layer.ellipse(0,0,21)*/
            layer.fill(255,fade)
            layer.ellipse(0,0,18)
            layer.fill(100,0,150,fade)
            layer.ellipse(0,0,12)
            layer.fill(255,fade)
            layer.triangle(-2,0,-8,-4,-8,4)
            layer.triangle(2,0,8,-4,8,4)
            layer.fill(100,0,150,fade)
            layer.triangle(-6.5,0,-10,-2,-10,2)
            layer.triangle(6.5,0,10,-2,10,2)
        break
        case 5:
            for(let a=0,la=3;a<la;a++){
                layer.ellipse(lsin(a*120)*12,-lcos(a*120)*12,16,16)
            }
            layer.stroke(255,200,100,fade)
            layer.strokeWeight(2)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.rotate(120)
                layer.arc(0,-15,8,16,-90,75)
                layer.point(-3,-13)
            }
        break
        case 6:
            layer.rotate(24)
            /*layer.rect(0,0,5,16)
            for(let a=0,la=2;a<la;a++){
                layer.scale(1,-1)
                layer.beginShape()
                layer.vertex(0,-6)
                layer.vertex(-8,-10)
                layer.vertex(-8,-18)
                layer.vertex(-5.8,-19)
                layer.vertex(-3.6,-18)
                layer.vertex(-3.6,-14)
                layer.vertex(0,-12)
                layer.vertex(3.6,-14)
                layer.vertex(3.6,-18)
                layer.vertex(5.8,-19)
                layer.vertex(8,-18)
                layer.vertex(8,-10)
                layer.endShape()
            }
            regPoly(layer,-12,0,6,4,4,0)
            regPoly(layer,12,0,6,4,4,0)*/
            /*layer.scale(0.9)
            layer.beginShape()
            layer.vertex(-2*constants.sqrt3,-6)
            layer.vertex(-6*constants.sqrt3,-10)
            layer.vertex(-6*constants.sqrt3,-18)
            layer.vertex(-4*constants.sqrt3,-20)
            layer.vertex(-2*constants.sqrt3,-18)
            layer.vertex(-2*constants.sqrt3,-14)
            layer.vertex(0,-12)
            layer.vertex(2*constants.sqrt3,-14)
            layer.vertex(2*constants.sqrt3,-18)
            layer.vertex(4*constants.sqrt3,-20)
            layer.vertex(6*constants.sqrt3,-18)
            layer.vertex(6*constants.sqrt3,-10)
            layer.vertex(2*constants.sqrt3,-6)
            layer.vertex(2*constants.sqrt3,6)
            layer.vertex(6*constants.sqrt3,10)
            layer.vertex(6*constants.sqrt3,18)
            layer.vertex(4*constants.sqrt3,20)
            layer.vertex(2*constants.sqrt3,18)
            layer.vertex(2*constants.sqrt3,14)
            layer.vertex(0,12)
            layer.vertex(-2*constants.sqrt3,14)
            layer.vertex(-2*constants.sqrt3,18)
            layer.vertex(-4*constants.sqrt3,20)
            layer.vertex(-6*constants.sqrt3,18)
            layer.vertex(-6*constants.sqrt3,10)
            layer.vertex(-2*constants.sqrt3,6)
            layer.endShape()
            regPoly(layer,-8*constants.sqrt3,0,6,4,4,0)
            regPoly(layer,8*constants.sqrt3,0,6,4,4,0)*/
            /*layer.beginShape()
            layer.vertex(-1.5*constants.sqrt3,-5)
            layer.vertex(-5*constants.sqrt3,-9)
            layer.vertex(-5*constants.sqrt3,-16)
            layer.vertex(-3.5*constants.sqrt3,-18)
            layer.vertex(-2*constants.sqrt3,-16)
            layer.vertex(-2*constants.sqrt3,-12)
            layer.vertex(0,-10)
            layer.vertex(2*constants.sqrt3,-12)
            layer.vertex(2*constants.sqrt3,-16)
            layer.vertex(3.5*constants.sqrt3,-18)
            layer.vertex(5*constants.sqrt3,-16)
            layer.vertex(5*constants.sqrt3,-9)
            layer.vertex(1.5*constants.sqrt3,-5)
            layer.vertex(1.5*constants.sqrt3,5)
            layer.vertex(5*constants.sqrt3,9)
            layer.vertex(5*constants.sqrt3,16)
            layer.vertex(3.5*constants.sqrt3,18)
            layer.vertex(2*constants.sqrt3,16)
            layer.vertex(2*constants.sqrt3,12)
            layer.vertex(0,10)
            layer.vertex(-2*constants.sqrt3,12)
            layer.vertex(-2*constants.sqrt3,16)
            layer.vertex(-3.5*constants.sqrt3,18)
            layer.vertex(-5*constants.sqrt3,16)
            layer.vertex(-5*constants.sqrt3,9)
            layer.vertex(-1.5*constants.sqrt3,5)
            layer.endShape()
            regPoly(layer,-6.5*constants.sqrt3,0,6,4,4,0)
            regPoly(layer,6.5*constants.sqrt3,0,6,4,4,0)*/
            layer.scale(1.1)
            layer.beginShape()
            layer.vertex(-1.5*constants.sqrt3,-4.5)
            layer.vertex(-5*constants.sqrt3,-8)
            layer.vertex(-5*constants.sqrt3,-15)
            layer.vertex(-3.5*constants.sqrt3,-17)
            layer.vertex(-2*constants.sqrt3,-15)
            layer.vertex(-2*constants.sqrt3,-11)
            layer.vertex(0,-9)
            layer.vertex(2*constants.sqrt3,-11)
            layer.vertex(2*constants.sqrt3,-15)
            layer.vertex(3.5*constants.sqrt3,-17)
            layer.vertex(5*constants.sqrt3,-15)
            layer.vertex(5*constants.sqrt3,-8)
            layer.vertex(1.5*constants.sqrt3,-4.5)
            layer.vertex(1.5*constants.sqrt3,4.5)
            layer.vertex(5*constants.sqrt3,8)
            layer.vertex(5*constants.sqrt3,15)
            layer.vertex(3.5*constants.sqrt3,17)
            layer.vertex(2*constants.sqrt3,15)
            layer.vertex(2*constants.sqrt3,11)
            layer.vertex(0,9)
            layer.vertex(-2*constants.sqrt3,11)
            layer.vertex(-2*constants.sqrt3,15)
            layer.vertex(-3.5*constants.sqrt3,17)
            layer.vertex(-5*constants.sqrt3,15)
            layer.vertex(-5*constants.sqrt3,8)
            layer.vertex(-1.5*constants.sqrt3,4.5)
            layer.endShape()
            regPoly(layer,-6*constants.sqrt3,0,6,3,3,0)
            regPoly(layer,6*constants.sqrt3,0,6,3,3,0)
        break
        case 7:
            layer.ellipse(-12,0,5,5)
            layer.ellipse(0,-12,5,5)
            layer.ellipse(12,0,5,5)
            layer.ellipse(0,12,5,5)
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(2)
            layer.arc(-10,0,20,20,-180,0)
            layer.arc(0,-10,20,20,-90,90)
            layer.arc(10,0,20,20,0,180)
            layer.arc(0,10,20,20,90,270)
            layer.strokeCap(SQUARE)
            layer.stroke(200,50,150,fade)
            layer.strokeWeight(5)
            layer.arc(-10,0,20,20,0,180)
            layer.arc(0,-10,20,20,90,270)
            layer.arc(10,0,20,20,-180,0)
            layer.arc(0,10,20,20,-90,90)
            layer.stroke(255,fade)
            layer.strokeWeight(2)
            layer.arc(-10,0,20,20,0,180)
            layer.arc(0,-10,20,20,90,270)
            layer.arc(10,0,20,20,-180,0)
            layer.arc(0,10,20,20,-90,90)
            layer.strokeCap(ROUND)
            /*layer.ellipse(-10,0,20,20)
            layer.ellipse(0,-10,20,20)
            layer.ellipse(10,0,20,20)
            layer.ellipse(0,10,20,20)*/
        break
        case 8:
            //layer.scale(1.2)
            //layer.scale(1.16)
            //layer.scale(1.2,0.8)
            //layer.rotate(-30)
            //layer.scale(1.1)
            layer.stroke(255,fade)
            layer.noFill()
            //layer.strokeWeight(2)
            layer.strokeWeight(3)
            layer.ellipse(0,0,17.5)
            //layer.ellipse(0,0,20,20)
            //layer.arc(0,0,12,12,-75,-15)
            //layer.strokeWeight(3)
            layer.strokeWeight(4)
            layer.arc(0,0,30,30,-135,-45)
            layer.arc(0,0,30,30,45,75)
            layer.arc(0,0,30,30,-255,-225)
            //layer.line(3,-3,-3,3)
            layer.line(15*lcos(75),15*lsin(75),18*lcos(75),18*lsin(75))
            layer.line(-15*lcos(75),15*lsin(75),-18*lcos(75),18*lsin(75))
            /*layer.strokeWeight(1.5)
            layer.ellipse(0,0,6)
            for(let a=0,la=5;a<la;a++){
                layer.rotate(72)
                layer.line(0,3,0,6)
                layer.line(0,6,-2,5.5)
            }*/
            /*layer.ellipse(0,0,4)
            for(let a=0,la=5;a<la;a++){
                layer.rotate(72)
                layer.line(0,2,0,5)
                layer.line(0,5,-2,4.5)
            }*/
            layer.fill(255,fade)
            layer.noStroke()
            /*for(let a=0,la=5;a<la;a++){
                layer.ellipse(-14*lcos(-27+a*13.5),-14*lsin(-27+a*13.5),2.5,2.5)
                layer.ellipse(14*lcos(-27+a*13.5),14*lsin(-27+a*13.5),2.5,2.5)
            }
            for(let a=0,la=4;a<la;a++){
                layer.ellipse(-16.5*lcos(-20.25+a*13.5),-16.5*lsin(-20.25+a*13.5),2.5,2.5)
                layer.ellipse(16.5*lcos(-20.25+a*13.5),16.5*lsin(-20.25+a*13.5),2.5,2.5)
            }*/
            layer.rotate(-27)
            for(let a=0,la=5;a<la;a++){
                layer.push()
                layer.translate(-14,0)
                layer.rotate(-40)
                layer.ellipse(0,0,3,1.5)
                layer.pop()
                layer.push()
                layer.translate(14,0)
                layer.rotate(40)
                layer.ellipse(0,0,3,1.5)
                layer.pop()
                layer.rotate(2)
                if(a!=4){
                    layer.push()
                    layer.translate(-16.5,0)
                    layer.rotate(-60)
                    layer.ellipse(0,0,3,1.5)
                    layer.pop()
                    layer.rotate(9.5)
                    layer.push()
                    layer.translate(16.5,0)
                    layer.rotate(60)
                    layer.ellipse(0,0,3,1.5)
                    layer.pop()
                    layer.rotate(2)
                }
            }
        break
        case 9:
            layer.rotate(-18)
            layer.quad(0,-22,-8,-14,0,-6,8,-14)
            layer.beginShape()
            layer.vertex(0,-3)
            layer.vertex(3,-6)
            layer.vertex(6,15)
            layer.vertex(0,21)
            layer.vertex(-6,15)
            layer.vertex(-3,-6)
            layer.endShape()
            layer.fill(240,80,60,fade)
            layer.rect(3,0,8,1)
            layer.rect(3,2,8,1)
        break
        case 10:
            /*layer.arc(-12,2,16,16,90,270)
            layer.arc(12,2,16,16,-90,90)
            layer.arc(0,-12,16,16,-180,0)
            layer.quad(-8,-12,0,-20,8,-12,0,6)
            layer.quad(-12,-6,-20,2,-12,10,4,2)
            layer.quad(12,-6,20,2,12,10,-4,2)*/
            layer.arc(-12,2,16,16,60,300)
            layer.arc(12,2,16,16,-120,120)
            layer.arc(0,-12,16,16,-210,30)
            layer.quad(-4*constants.sqrt3,-8,0,-20,4*constants.sqrt3,-8,0,4)
            layer.quad(-8,2-4*constants.sqrt3,-20,2,-8,2+4*constants.sqrt3,2,2)
            layer.quad(8,2-4*constants.sqrt3,20,2,8,2+4*constants.sqrt3,-2,2)
            layer.triangle(0,-4,4,20,-4,20)
            layer.fill(180,180,80,fade)
            layer.quad(-12,-2,-14,2,-12,6,-10,2)
            layer.quad(12,-2,14,2,12,6,10,2)
            layer.quad(0,-16,-2,-12,0,-8,2,-12)
        break
        case 11:
            //layer.ellipse(0,-12,12)
            layer.ellipse(0,-12,15)
            layer.noFill()
            layer.stroke(255,fade)
            //layer.strokeWeight(2)
            layer.strokeWeight(2.5)
            layer.arc(0,20,15,60,-170,-10)
            layer.arc(-4,12,18,51,-165,-90)
            layer.arc(4,12,18,51,-90,-15)
            layer.arc(-6,3,24,42,-150,-75)
            layer.arc(6,3,24,42,-105,-30)
            /*layer.strokeWeight(3)
            layer.arc(0,18,15,60,-180,0)
            layer.arc(-6,3,15,42,-180,-75)
            layer.arc(6,3,15,42,-105,0)*/
            layer.fill(200,200,255,fade)
            layer.noStroke()
            /*layer.ellipse(0,-15,3)
            layer.ellipse(-1.5*constants.sqrt3,-10.5,3)
            layer.ellipse(1.5*constants.sqrt3,-10.5,3)*/
            //layer.ellipse(-2.5,-10.5,3)
            //layer.ellipse(2.5,-10.5,3)
            layer.translate(0,-12)
            for(let a=0,la=6;a<la;a++){
                //layer.quad(0,0,-1,-4,0,-6,1,-4)
                layer.quad(0,0,-1.5,-5,0,-7.5,1.5,-5)
                layer.rotate(360/la)
            }
        break
        case 12:
            /*for(let a=0,la=5;a<la;a++){
                layer.rect(0,20,8,2)
                layer.rotate(72)
            }
            regPoly(layer,0,0,5,20,20,36)
            layer.fill(240,80,100,fade)
            regPoly(layer,0,0,5,18,18,36)
            layer.fill(255,fade)
            layer.ellipse(0,0,9)
            for(let a=0,la=5;a<la;a++){
                regPoly(layer,0,-10,3,5,5,60)
                layer.rotate(72)
            }
            layer.fill(240,80,100,fade)
            layer.ellipse(0,0,6.25)
            for(let a=0,la=5;a<la;a++){
                regPoly(layer,0,-10,3,2.5,2.5,60)
                layer.rotate(72)
            }*/
            /*layer.rect(0,-19,15,2)
            layer.rect(0,19,15,2)
            layer.rect(-19,0,2,15)
            layer.rect(19,0,2,15)*/
            layer.rect(0,-14,30,2)
            layer.rect(0,14,30,2)
            layer.rect(-14,0,2,30)
            layer.rect(14,0,2,30)
            layer.ellipse(-9,-9,4)
            layer.ellipse(9,-9,4)
            layer.ellipse(-9,9,4)
            layer.ellipse(9,9,4)
            layer.ellipse(-9.5,-4,3)
            layer.ellipse(4,-9.5,3)
            layer.ellipse(-4,9.5,3)
            layer.ellipse(9.5,4,3)
            layer.ellipse(-10,0,2)
            layer.ellipse(0,-10,2)
            layer.ellipse(0,10,2)
            layer.ellipse(10,0,2)
            layer.rotate(12)
            layer.rect(0,0,6)
        break
        case 13:
            /*regPoly(layer,0,0,16,20,20,0)
            layer.fill(240,180,60,fade)*/
            //layer.ellipse(0,0,25)
            /*regPoly(layer,0,0,16,12,12,0)
            for(let a=0,la=16;a<la;a++){
                layer.rotate(360/la)
                //layer.triangle(-1.5,-12,1.5,-12,0,-16)
                layer.triangle(-1.5,-11,1.5,-11,0,-16)
            }*/
            /*for(let a=0,la=16;a<la;a++){
                layer.rotate(360/la)
                layer.rect(0,-15.75,2,4,1)
            }*/
            /*layer.fill(255,fade)
            layer.ellipse(0,0,4)
            layer.stroke(255,fade)
            layer.strokeWeight(2)
            layer.line(0,0,6,-2)0
            layer.strokeWeight(1.5)
            layer.line(0,0,-4.5,7.5)*/
            //layer.ellipse(0,0,40)
            //layer.fill(240,180,6)
            /*regPoly(layer,0,0,16,14,14,0)
            for(let a=0,la=16;a<la;a++){
                layer.rotate(360/la)
                layer.triangle(-2,-12,2,-12,0,-17)
            }*/
            regStarGear(layer,0,0,16,2,15,15,18,18,360/16)
            //regStar(layer,0,0,16,20,20,14,14,0)
            //layer.fill(255,fade)
            layer.fill(240,180,6,fade)
            layer.ellipse(0,0,6)
            //layer.stroke(255,fade)
            layer.stroke(240,180,6,fade)
            layer.strokeWeight(2.5)
            layer.line(0,0,7,-3)
            layer.strokeWeight(2)
            //layer.line(0,0,-5,9)
            layer.line(0,0,-6,10)
        break
        case 14:
            /*layer.quad(-18,0,0,-6,18,0,0,6)
            layer.quad(0,-9,-3,-8,0,-21,3,-8)
            layer.quad(0,9,-3,8,0,21,3,8)
            layer.triangle(-9,-6,-15,-4,-9,-18)
            layer.triangle(-9,6,-15,4,-9,18)
            layer.triangle(9,-6,15,-4,9,-18)
            layer.triangle(9,6,15,4,9,18)
            layer.fill(80,0,100,fade)
            layer.beginShape()
            layer.vertex(0,-3)
            layer.vertex(3,-2)
            layer.vertex(3,2)
            layer.vertex(0,3)
            layer.vertex(-3,2)
            layer.vertex(-3,-2)
            layer.endShape()
            layer.triangle(-4.5,-1.5,-4.5,1.5,-9,0)
            layer.triangle(4.5,-1.5,4.5,1.5,9,0)
            layer.fill(255,fade)
            layer.ellipse(0,0,2)*/
            layer.scale(0.9)
            layer.translate(-4,-4)
            layer.stroke(255,fade)
            layer.strokeWeight(2)
            layer.noFill()
            layer.line(0,0,5*constants.sqrt3,-5)
            layer.line(10*constants.sqrt3,0,5*constants.sqrt3,-5)
            layer.line(10*constants.sqrt3,0,15*constants.sqrt3,-5)
            //layer.line(10*constants.sqrt3,0,10*constants.sqrt3,10)
            for(let a=0,la=3;a<la;a++){
                layer.line((9.6-a*0.4)*constants.sqrt3,(a+1)*10/3,(10.4+a*0.4)*constants.sqrt3,(a+1)*10/3)
            }
            layer.line(0*constants.sqrt3,0,-5*constants.sqrt3,-5)
            layer.line(0,0,0,10)
            layer.line(-5*constants.sqrt3,15,0,10)
            layer.line(-5*constants.sqrt3,15,-10*constants.sqrt3,10)
            layer.line(-10*constants.sqrt3,0,-10*constants.sqrt3,10)
            layer.line(-5*constants.sqrt3,-5,-10*constants.sqrt3,0)
            layer.line(-8*constants.sqrt3,2,-8*constants.sqrt3,8)
            layer.line(-5*constants.sqrt3,11,-2*constants.sqrt3,8)
            layer.line(-5*constants.sqrt3,-1,-2*constants.sqrt3,2)
        break
        case 15:
            /*layer.rotate(45)
            for(let a=0,la=4;a<la;a++){
                layer.fill(255,fade)
                layer.arc(0,-10,20,10,90,270)
                layer.triangle(-15,-4,-15,4,-22.5,0)
                layer.fill(80,200,160,fade)
                layer.arc(-10,0,15,25,-220,25)
                layer.fill(255,fade)
                layer.arc(-10,0,10,20,-225,30)
                layer.rotate(90)
            }
            layer.fill(80,200,160,fade)
            for(let a=0,la=4;a<la;a++){
                layer.ellipse(-10,-2,4)
                layer.ellipse(-10,2,4)
                layer.beginShape()
                layer.vertex(-8,-2)
                layer.bezierVertex(-9,0,-9,0,-8,2)
                layer.vertex(-12,2)
                layer.bezierVertex(-11,0,-11,0,-12,-2)
                layer.endShape()
                layer.rotate(90)
            }*/
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(2)
            layer.bezier(0,4,-3,-10,-8,-13,-13,-15)
            layer.bezier(-6,4,-14,4,-15,-12,-13,-15)
            layer.bezier(0,4,3,-10,8,-13,13,-15)
            layer.bezier(6,4,14,4,15,-12,13,-15)
            layer.line(-6,4,6,4)
            layer.bezier(0,4,-3,12,-5,15,-10,16)
            layer.bezier(-4,4,-11,4,-12,12,-10,16)
            layer.bezier(0,4,3,12,5,15,10,16)
            layer.bezier(4,4,11,4,12,12,10,16)
            layer.strokeWeight(1)
            layer.line(0,4,-6,9)
            layer.line(-10,11,-6,9)
            layer.line(-7,15,-6,9)
            layer.line(0,4,6,9)
            layer.line(10,11,6,9)
            layer.line(7,15,6,9)
            layer.line(0,4,-6,-1)
            layer.line(-13,-2,-6,-1)
            layer.line(-4,-7,-6,-1)
            layer.line(-6,-1,-8,-5)
            layer.line(-14,-10,-8,-5)
            layer.line(-9,-13,-8,-5)
            layer.line(0,4,6,-1)
            layer.line(13,-2,6,-1)
            layer.line(4,-7,6,-1)
            layer.line(6,-1,8,-5)
            layer.line(14,-10,8,-5)
            layer.line(9,-13,8,-5)
        break
        case 16:
            for(let a=0,la=6;a<la;a++){
                //layer.quad(-3,-12,-17.75,-12,-21,-6,0.25,-6)
                layer.quad(-3,-12,-17.25,-12,-20.5,-6,0.25,-6)
                layer.rotate(60)
            }
        break
        case 17:
            /*for(let a=0,la=3;a<la;a++){
                layer.triangle(-22,0,-10,0,-16,8)
                layer.triangle(22,0,10,0,16,-8)
                layer.rotate(120)
            }*/
            /*regStar(layer,0,0,6,10,10,4,4,0)
            for(let a=0,la=6;a<la;a++){
                layer.triangle(-21,0,-11,0,-16,7)
                layer.rotate(60)
            }
            layer.stroke(255,fade)
            layer.noFill()
            //layer.strokeWeight(4)
            layer.strokeWeight(3)
            layer.strokeCap(SQUARE)
            for(let a=0,la=6;a<la;a++){
                layer.arc(0,0,32,32,-185+a*60,-156+a*60)
            }
            layer.strokeCap(ROUND)*/
            /*layer.beginShape()
            layer.vertex(-5,4)
            layer.vertex(-10,6)
            layer.vertex(-14,1)
            layer.vertex(-20,2)
            layer.vertex(-18,-4)
            layer.vertex(-6,-5)
            layer.vertex(6,-5)
            layer.vertex(18,-4)
            layer.vertex(20,2)
            layer.vertex(14,1)
            layer.vertex(10,6)
            layer.vertex(5,4)
            layer.vertex(0,8)
            layer.endShape()
            for(let a=0,la=6;a<la;a++){
                if(a%3!=0){
                    layer.triangle(-21,0,-11,0,-16,7)
                }
                layer.rotate(60)
            }
            layer.stroke(255,fade)
            layer.noFill()
            layer.strokeWeight(3)
            layer.strokeCap(SQUARE)
            for(let a=0,la=6;a<la;a++){
                if(a%3!=0){
                    layer.arc(0,0,32,32,-185+a*60,-156+a*60)
                }
            }
            layer.strokeCap(ROUND)*/
            /*regTriangle(layer,0,0,18,18,60)
            layer.stroke(200,100,175,fade)
            layer.strokeWeight(3)
            layer.line(-8,-8.5,8,-8.5)
            layer.line(-14,1,14,1)
            layer.noStroke()
            layer.fill(255,fade)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(0,22,0,12,7,17)
                layer.rotate(120)
            }
            layer.stroke(255,fade)
            layer.noFill()
            layer.strokeWeight(3)
            layer.strokeCap(SQUARE)
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,34,34,85+a*120,114+a*120)
            }
            layer.strokeCap(ROUND)*/
            regTriangle(layer,0,0,18,18,60)
            layer.fill(200,100,175,fade)
            regTriangle(layer,0,0,22.5,22.5,80)
            layer.fill(255,fade)
            regTriangle(layer,0,0,18,18,80)
            layer.rotate(-20)
            layer.stroke(200,100,175,fade)
            layer.strokeWeight(2.5)
            layer.line(-5.5,-8.5,5.5,-8.5)
            layer.line(-11,1,11,1)
            layer.rotate(20)
            layer.noStroke()
            layer.fill(255,fade)
            for(let a=0,la=3;a<la;a++){
                layer.rotate(110)
                layer.triangle(0,22.25,0,12.25,7,17.25)
                layer.rotate(10)
            }
            layer.stroke(255,fade)
            layer.noFill()
            layer.strokeWeight(3)
            layer.strokeCap(SQUARE)
            for(let a=0,la=3;a<la;a++){
                layer.arc(0,0,34.5,34.5,75+a*120,104+a*120)
            }
            layer.strokeCap(ROUND)
        break
        case 18:
            layer.ellipse(-10,12,10,8)
            layer.ellipse(8,9,10,8)
            layer.rect(-6.5,0,3,24)
            layer.rect(11.5,-3,3,24)
            layer.quad(-8,-10,-8,-13,13,-17,13,-14)
            layer.quad(-8,-5,-8,-8,13,-12,13,-9)
        break
        case 19:
            /*layer.push()
            layer.translate(-6,-6)
            for(let a=0,la=3;a<la;a++){
                layer.rect(17,0,3,9)
                layer.rect(22,0,3,12)
                layer.rotate(45)
            }
            layer.pop()*/
            /*layer.ellipse(-6,-6,20)
            layer.fill(75,255,225,fade)
            layer.ellipse(-10,-10,5)
            layer.ellipse(-8,-1,4)
            layer.ellipse(-1,-5,6)*/
            /*layer.rotate(-45)
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(3)
            layer.arc(0,0,36,10,-180,0)
            layer.noStroke()
            layer.fill(75,255,225,fade)
            layer.ellipse(0,0,24)
            layer.fill(255,fade)
            layer.ellipse(0,0,20)
            layer.fill(75,255,225,fade)
            layer.rotate(45)
            layer.ellipse(-4,-4,5)
            layer.ellipse(-2,5,4)
            layer.ellipse(5,1,6)
            layer.rotate(-45)
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(3)
            layer.arc(0,0,36,10,0,180)*/
            layer.rotate(10)
            layer.fill(255,fade)
            layer.ellipse(0,0,36)
            layer.fill(75,255,225,fade)
            layer.ellipse(0,0,32)
            layer.quad(-5.5,0,5.5,0,2,22,-2,22)
            layer.quad(0,-5,0,5,-18,2,-18,-2)
            layer.quad(0,-5,0,5,18,2,18,-2)
            layer.quad(-5.5,0,5.5,0,2,-22,-2,-22)
            layer.fill(255,fade)
            layer.triangle(-3.5,0,3.5,0,0,22)
            layer.triangle(0,-3,0,3,-18,0)
            layer.triangle(0,-3,0,3,18,0)
            layer.triangle(-3.5,0,3.5,0,0,-22)
            layer.rotate(-10)
            layer.fill(75,255,225,fade)
            layer.ellipse(0,0,18)
            layer.fill(255,fade)
            layer.ellipse(0,0,15)
            layer.fill(75,255,225,fade)
            layer.ellipse(-3,-3,3.75)
            layer.ellipse(-1.5,3.75,3)
            layer.ellipse(3.75,0.75,4.5)
        break
        case 20:
            layer.arc(0,0,30,30,60,120)
            layer.arc(0,0,30,30,180,240)
            for(let a=0,la=4;a<la;a++){
                layer.arc(0,0,42,42,-80+a*30,-70+a*30)
                /*layer.rotate(15)
                layer.triangle(0,0,-2,-22,2,-22)
                layer.rotate(15)*/
            }
            /*layer.noFill()
            layer.stroke(120,160,40,fade)
            layer.strokeWeight(4)
            layer.ellipse(0,0,46)
            layer.noStroke()*/
            layer.fill(120,160,40,fade)
            layer.ellipse(0,0,16)
            layer.fill(255,fade)
            //layer.rotate(-60)
            layer.rotate(60)
            layer.arc(0,0,10,10,0,180)
            layer.ellipse(0,0,10,4)
            /*layer.triangle(-5,0,-3,0,-4,-3)
            layer.triangle(-4,0,-1,0,-2.5,-5)
            layer.triangle(-2,0,1,0,-0.5,-4)
            layer.triangle(0,0,2,0,1,-6)
            layer.triangle(1,0,4,0,2.5,-4.5)
            layer.triangle(3,0,5,0,4,-3.5)*/
            layer.triangle(-5,0,-3,0,-4,-3)
            layer.triangle(-4,0,-1.5,0,-2.75,-5)
            layer.triangle(-2,0,1,0,-0.5,-4)
            layer.triangle(0.5,0,3,0,1.75,-6)
            layer.triangle(3,0,5,0,4,-4.5)
        break
        case 21:
            let nodes=[
				[-17.5,-5],
				[-32.5,-12.5],
				[-42.5,-25],
				[-45,-42.5]
			]
            layer.translate(12,5)
            //layer.scale(0.45)
            layer.scale(0.4)
            layer.stroke(255,fade)
            layer.strokeWeight(5)
            for(let a=0,la=nodes.length-1;a<la;a++){
                layer.line(nodes[a][0],nodes[a][1],nodes[a+1][0],nodes[a+1][1])
            }
            layer.noStroke()
            layer.fill(255,fade)
            let ticker=0
            for(let a=0,la=nodes.length-1;a<la;a++){
                for(let b=0,lb=3;b<lb;b++){
                    layer.push()
                    layer.translate(map((b+0.8)/lb,0,1,nodes[a][0],nodes[a+1][0]),map((b+0.8)/lb,0,1,nodes[a][1],nodes[a+1][1]))
                    //layer.rotate(atan2(nodes[a][1]-nodes[a+1][1],nodes[a][0]-nodes[a+1][0])+(b-1)*5)
                    layer.rotate(atan2(nodes[a][1]-nodes[a+1][1],nodes[a][0]-nodes[a+1][0])+(b-1)*(6+a*2))
                    //layer.scale(1+(a*0.3+b*0.225+0.1)%0.4+a*0.1)
                    //layer.scale(1+(a*0.3+b*0.225+0.1)%0.4+a*0.05)
                    //let ls=[0.9,0.8,1,1.05,0.95,1.15,1.4,1.8,2.2][ticker]
                    let ls=[0.9,0.8,1,0.95,0.85,1.05,1.4,1.8,2.2][ticker]
                    layer.scale(ls*0.5+0.5,ls)
                    ticker++
                    layer.beginShape()
                    /*layer.vertex(-0.5,0)
                    layer.bezierVertex(
                        -3,10,
                        -1.5,12.5,
                        0,15,
                    )
                    layer.bezierVertex(
                        1.5,12.5,
                        3,10,
                        1.5,0,
                    )*/
                    layer.vertex(-0.8,0)
                    layer.bezierVertex(
                        -4,10,
                        -1.6,12.5,
                        0,15,
                    )
                    layer.bezierVertex(
                        1.6,12.5,
                        4,10,
                        0.8,0,
                    )
                    layer.endShape()
                    layer.pop()
                }
            }
            layer.fill(240,200,180,fade)
            layer.ellipse(0,0,42)
            layer.fill(255)
            layer.ellipse(0,0,36)
            layer.fill(240,200,180,fade)
            layer.arc(0,-9.75,22.5,22.5,90,270)
            layer.arc(0,9.75,22.5,22.5,-90,90)
            layer.ellipse(0,0,3)
            layer.fill(255,fade)
            layer.ellipse(0,-9.75,16.5,16.5)
            layer.ellipse(0,9.75,16.5,16.5)
            /*layer.stroke(240,200,180,fade)
            layer.strokeWeight(3)
            layer.noFill()
            //layer.arc(0,-9.5,19,19,90,270)
            //layer.arc(0,9.5,19,19,-90,90)
            layer.arc(0,-9.75,19.5,19.5,90,270)
            layer.arc(0,9.75,19.5,19.5,-90,90)
            layer.noStroke()*/
            layer.fill(240,200,180,fade)
            layer.rect(0,-9.2,6,6)
            layer.quad(0,-9.2-3*constants.sqrt2,-3*constants.sqrt2,-9.5,0,-9.5+3*constants.sqrt2,3*constants.sqrt2,-9.5)
            layer.rect(0,9.2,6,6)
            layer.quad(0,9.2-3*constants.sqrt2,-3*constants.sqrt2,9.5,0,9.5+3*constants.sqrt2,3*constants.sqrt2,9.5)
        break
        case 22:
            layer.arc(0,5,10,10,-180,0)
            layer.arc(-10,0,7.5,7.5,-45,135)
            layer.arc(10,0,7.5,7.5,45,225)
            /*layer.arc(0,8,10,10,-180,0)
            layer.arc(-4*constants.sqrt3,-4,10,10,-60,120)
            layer.arc(4*constants.sqrt3,-4,10,10,60,240)*/
            for(let a=0,la=12;a<la;a++){
                layer.quad(-3.5,-19.5,3.5,-19.5,3,-17,-3,-17)
                layer.rotate(360/la)
            }
        break
        case 23:
            regPoly(layer,0,0,10,20,20,0)
            layer.stroke(195,205,185,fade)
            layer.strokeWeight(2)
            for(let a=0,la=5;a<la;a++){
                layer.line(0,0,lsin(a/la*360)*20,lcos(a/la*360)*20)
                layer.line(lsin(a/la*360)*20,lcos(a/la*360)*20,lsin((a+1)/la*360)*20,lcos((a+1)/la*360)*20)
            }
            layer.noStroke()
            layer.fill(195,205,185,fade)
            //layer.ellipse(0,0,18)
            regPoly(layer,0,0,5,9,9,0)
            layer.fill(255,fade)
            //regPoly(layer,0,0,6,6,6,0)
            //regPoly(layer,0,0,5,6,6,72)
        break
        case 24:
            //layer.rect(10,-2,27,2)
            //layer.rect(10,2,27,2)
            /*layer.rect(10,0,27,4)
            layer.noFill()
            layer.stroke(210,30,15,fade)
            layer.strokeWeight(4)
            layer.ellipse(0,0,46)
            layer.noStroke()
            layer.fill(210,30,15,fade)
            layer.ellipse(-8,0,30)
            layer.fill(255,fade)
            layer.ellipse(-8,0,14)
            for(let a=0,la=24;a<la;a++){
                layer.arc(-8,0,24,24,(a+0.25)/la*360,(a+0.75)/la*360)
            }
            layer.fill(210,30,15,fade)
            regStar(layer,-8,0,5,6,6,2.5,2.5,180)*/
            /*layer.fill(255,fade)
            layer.ellipse(0,0,20)
            for(let a=0,la=24;a<la;a++){
                layer.arc(0,0,36,36,(a+0.25)/la*360,(a+0.75)/la*360)
            }
            layer.fill(210,30,15,fade)
            regStar(layer,0,0,5,6,6,6/(1+constants.phi),6/(1+constants.phi),180)*/
            //layer.rect(0,0,48,8)
            /*layer.noFill()
            layer.stroke(210,30,15,fade)
            layer.strokeWeight(4)
            layer.ellipse(0,0,46)
            layer.noStroke()*/
            layer.rect(0,0,40,8)
            layer.ellipse(-20,0,2,8)
            layer.ellipse(20,0,2,8)
            layer.fill(210,30,15,fade)
            layer.ellipse(0,0,30)
            layer.fill(255,fade)
            layer.ellipse(0,0,16)
            for(let a=0,la=24;a<la;a++){
                layer.arc(0,0,24,24,(a+0.25)/la*360,(a+0.75)/la*360)
            }
            layer.fill(210,30,15,fade)
            regStar(layer,0,0,5,6,6,6/(1+constants.phi),6/(1+constants.phi),180)
        break
        case 25:
            /*for(let a=0,la=5;a<la;a++){
                layer.rotate(72)
                layer.rect(0,8,1.2,16)
                layer.quad(0,12.8,-2,16,0,22.4,2,16)
            }
            layer.fill(240,135,150,fade)
            layer.ellipse(0,0,22)
            layer.fill(255,fade)
            layer.ellipse(0,0,18)
            layer.fill(240,135,150,fade)
            layer.ellipse(0,0,6)
            layer.rect(0,3,2,6,1)*/
            /*layer.stroke(255,fade)
            layer.strokeWeight(4)
            layer.line(0,16,lsin(-48)*20,18-lcos(-48)*20)
            layer.line(0,16,lsin(-16)*20,18-lcos(-16)*20)
            layer.line(0,16,lsin(16)*20,18-lcos(16)*20)
            layer.line(0,16,lsin(48)*20,18-lcos(48)*20)
            layer.line(lsin(-48)*20+lsin(16)*20,18-lcos(-48)*20-lcos(16)*20,lsin(-48)*20,18-lcos(-48)*20)
            layer.line(lsin(-48)*20+lsin(16)*20,18-lcos(-48)*20-lcos(16)*20,lsin(16)*20,18-lcos(16)*20)
            layer.line(lsin(48)*20+lsin(-16)*20,18-lcos(48)*20-lcos(-16)*20,lsin(48)*20,18-lcos(48)*20)
            layer.line(lsin(48)*20+lsin(-16)*20,18-lcos(48)*20-lcos(-16)*20,lsin(-16)*20,18-lcos(-16)*20)*/
            /*layer.stroke(255,fade)
            layer.strokeWeight(3)
            layer.line(0,13,lsin(-48)*18,13-lcos(-48)*18)
            layer.line(0,13,lsin(-16)*18,13-lcos(-16)*18)
            layer.line(0,13,lsin(16)*18,13-lcos(16)*18)
            layer.line(0,13,lsin(48)*18,13-lcos(48)*18)
            layer.line(lsin(-48)*18+lsin(16)*18,13-lcos(-48)*18-lcos(16)*18,lsin(-48)*18,13-lcos(-48)*18)
            layer.line(lsin(-48)*18+lsin(16)*18,13-lcos(-48)*18-lcos(16)*18,lsin(16)*18,13-lcos(16)*18)
            layer.line(lsin(48)*18+lsin(-16)*18,13-lcos(48)*18-lcos(-16)*18,lsin(48)*18,13-lcos(48)*18)
            layer.line(lsin(48)*18+lsin(-16)*18,13-lcos(48)*18-lcos(-16)*18,lsin(-16)*18,13-lcos(-16)*18)
            layer.noStroke()
            layer.fill(240,135,150,fade)
            layer.ellipse(0,13,17.5)
            layer.fill(255,fade)
            layer.ellipse(0,13,13.5)
            layer.fill(240,135,150,fade)
            layer.ellipse(0,13,4.5)
            layer.rect(0,15.25,1.5,4.5,0.75)*/
            layer.stroke(255,fade)
            layer.strokeWeight(3)
            layer.line(0,-10,lsin(-48)*16,-10+lcos(-48)*16)
            layer.line(0,-10,lsin(16)*16,-10+lcos(16)*16)
            layer.line(lsin(-48)*16+lsin(16)*16,-10+lcos(-48)*16+lcos(16)*16,lsin(-48)*16,-10+lcos(-48)*16)
            layer.line(lsin(-48)*16+lsin(16)*16,-10+lcos(-48)*16+lcos(16)*16,lsin(16)*16,-10+lcos(16)*16)
            layer.stroke(240,135,150,fade)
            layer.strokeWeight(7)
            layer.line(0,-10,lsin(-16)*16,-10+lcos(-16)*16)
            layer.line(0,-10,lsin(48)*16,-10+lcos(48)*16)
            layer.line(lsin(48)*16+lsin(-16)*16,-10+lcos(48)*16+lcos(-16)*16,lsin(48)*16,-10+lcos(48)*16)
            layer.line(lsin(48)*16+lsin(-16)*16,-10+lcos(48)*16+lcos(-16)*16,lsin(-16)*16,-10+lcos(-16)*16)
            layer.stroke(255,fade)
            layer.strokeWeight(3)
            layer.line(0,-10,lsin(-16)*16,-10+lcos(-16)*16)
            layer.line(0,-10,lsin(48)*16,-10+lcos(48)*16)
            layer.line(lsin(48)*16+lsin(-16)*16,-10+lcos(48)*16+lcos(-16)*16,lsin(48)*16,-10+lcos(48)*16)
            layer.line(lsin(48)*16+lsin(-16)*16,-10+lcos(48)*16+lcos(-16)*16,lsin(-16)*16,-10+lcos(-16)*16)
            layer.noStroke()
            layer.fill(240,135,150,fade)
            layer.ellipse(0,-10,22)
            //layer.ellipse(0,-10,23)
            layer.fill(255,fade)
            layer.ellipse(0,-10,18)
            layer.fill(240,135,150,fade)
            layer.ellipse(0,-10,6)
            layer.rect(0,-7,2,6,1)
        break
        case 26:
            layer.push()
            layer.beginClip({invert:true})
            //layer.ellipse(-9.1,0,21.06,21.06)
            layer.ellipse(-9.1,0,21,21)
            layer.endClip()
            layer.ellipse(-6.5,0,26,26)
            layer.pop()

            layer.push()
            layer.beginClip({invert:true})
            //layer.ellipse(9.1,0,21.06,21.06)
            layer.ellipse(9.1,0,21,21)
            layer.endClip()
            layer.ellipse(6.5,0,26,26)
            layer.pop()

            layer.fill(255,219,129,fade)
            
            layer.push()
            layer.beginClip({invert:true})
            layer.ellipse(-9.1,0,18,18)
            layer.endClip()
            layer.arc(-6.5,0,29,29,0,180)
            layer.pop()

            layer.push()
            layer.beginClip({invert:true})
            layer.ellipse(9.1,0,18,18)
            layer.endClip()
            layer.arc(6.5,0,29,29,-180,0)
            layer.pop()

            layer.fill(255,fade)

            layer.push()
            layer.beginClip({invert:true})
            layer.ellipse(-9.1,0,21,21)
            layer.endClip()
            layer.arc(-6.5,0,26,26,0,180)
            layer.pop()

            layer.push()
            layer.beginClip({invert:true})
            layer.ellipse(9.1,0,21,21)
            layer.endClip()
            layer.arc(6.5,0,26,26,-180,0)
            layer.pop()

            //layer.fill(255,fade)
            /*layer.quad(-16,0,-15,-4,-14,0,-15,4)
            layer.quad(-19,0,-15,-1,-11,0,-15,1)
            layer.quad(16,0,15,-4,14,0,15,4)
            layer.quad(19,0,15,-1,11,0,15,1)*/
            regStar(layer,-15,0,4,4,4,1,1,0)
            regStar(layer,15,0,4,4,4,1,1,0)
        break
        case 27:
            layer.noFill()
            layer.stroke(255,fade)
            //layer.strokeWeight(2)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,36,18)
            layer.stroke(125,125,125,fade)
            layer.strokeWeight(3)
            layer.strokeJoin(ROUND)
            layer.fill(125,125,125,fade)
            regStar(layer,-4,-9,5,5,5,1.5,1.5,-21)
            regStar(layer,-10,6.5,5,5,5,1.5,1.5,12)
            regStar(layer,17.25,2,5,5,5,1.5,1.5,-6)
            layer.noStroke()
            layer.fill(255,fade)
            regStar(layer,-4,-9,5,5,5,1.5,1.5,-21)
            regStar(layer,-10,6.5,5,5,5,1.5,1.5,12)
            regStar(layer,17.25,2,5,5,5,1.5,1.5,-6)
            layer.strokeJoin(MITER)
        break
        case 28:
            layer.ellipse(0,0,20)
            hexagon(layer,-10.5,-18,-13.5,-18,-16.5,0,-13.5,18,-10.5,18,-7.5,0)
            hexagon(layer,10.5,-18,13.5,-18,16.5,0,13.5,18,10.5,18,7.5,0)
        break
        case 29:
            layer.rect(-9,-4.5,23,5)
            layer.rect(-9,-4.5,5,23)
            layer.rect(9,4.5,23,5)
            layer.rect(9,4.5,5,23)
        break
        case 30:
            layer.ellipse(0,0,11)
            for(let a=0,la=8;a<la;a++){
                layer.rotate(180/la)
                layer.ellipse(0,10.5,3)
                layer.rotate(180/la)
                layer.ellipse(0,5,3)
                layer.ellipse(0,15,3)
            }
            layer.stroke(255,fade)
            layer.noFill()
            layer.strokeWeight(3)
            layer.ellipse(0,0,33)
        break
        case 31:
            layer.beginShape()
            layer.vertex(9,8)
            layer.vertex(6,8)
            layer.vertex(6,12)
            layer.vertex(16.5,12)
            layer.vertex(16.5,8)
            layer.vertex(13.5,8)
            layer.vertex(0,-20)
            layer.vertex(-13.5,8)
            layer.vertex(-16.5,8)
            layer.vertex(-16.5,12)
            layer.vertex(-6,12)
            layer.vertex(-6,8)
            layer.vertex(-9,8)
            layer.vertex(0,-11.5)
            layer.endShape()
        break
        case 32:
            layer.rotate(-5)
            layer.rect(0,0,24,32,4)
            layer.fill(200,180,180)
            layer.rotate(10)
            layer.rect(0,0,16,64/3,8/3)
        break
        case 33:
            /*layer.stroke(255,fade)
            layer.noFill()
            layer.strokeWeight(1)
            layer.rect(0,0,40,6,2)
            layer.rect(0,-10,40,6,2)
            layer.rect(0,10,40,6,2)*/
            /*hexagon(layer,-16,-16,-16,-10,10,16,16,16,16,10,-10,-16)
            layer.quad(-16,0,-16,10,-10,16,0,16)
            layer.quad(16,0,16,-10,10,-16,0,-16)*/
            layer.fill(255)
            layer.quad(-10,-14,-2,-14,10,-2,2,-2)
            layer.quad(-16,-14,-16,-6,-12,-2,-4,-2)
            layer.quad(16,-2,16,-10,12,-14,4,-14)
            layer.quad(-10,2,-2,2,10,14,2,14)
            layer.quad(-16,2,-16,10,-12,14,-4,14)
            layer.quad(16,14,16,6,12,2,4,2)
        break
        case 34:
            layer.noFill()
            layer.stroke(255,fade)
            layer.strokeWeight(2)
            layer.arc(0,0,30,30,-75,15)
            layer.arc(0,0,22,22,95,195)
            layer.noStroke()
            layer.fill(140,180,160,fade)
            regPoly(layer,-8,-2,7,12,12,5)
            regPoly(layer,14,3.5,7,7,7,35)
            layer.fill(255,fade)
            regPoly(layer,-8,-2,7,10,10,5)
            regPoly(layer,14,3.5,7,5,5,35)
        break
        case 35:
            /*layer.stroke(255,fade)
            layer.strokeWeight(4)
            layer.line(-10,-15,-10,15)
            layer.line(-15,10,-10,15)
            layer.line(-15,10,15,10)
            layer.line(2,4,15,10)
            layer.line(2,4,13,-13)
            layer.line(-4,-2,13,-13)
            layer.line(-4,-2,-10,-15)*/
            layer.ellipse(0,0,24)
            layer.fill(0,fade)
            layer.ellipse(0,0,21)
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.strokeJoin(ROUND)
            layer.fill(255,fade)
            layer.beginShape()
            //layer.vertex(-12,-22)
            layer.vertex(-12,-21.6)
            layer.bezierVertex(12,-6,-6,6,12,21.6)
            layer.bezierVertex(-12,6,6,-3,-12,-21.6)
            //layer.bezierVertex(12,-6,-6,6,12,22)
            //layer.bezierVertex(-12,6,6,-3,-12,-22)
            layer.endShape()
            layer.fill(255,fade)
            layer.beginShape()
            //layer.vertex(12,-22)
            layer.vertex(12,-21.6)
            layer.bezierVertex(-12,-6,6,6,-12,21.6)
            layer.bezierVertex(12,6,-6,-3,12,-21.6)
            //layer.bezierVertex(-12,-6,6,6,-12,22)
            //layer.bezierVertex(12,6,-6,-3,12,-22)
            layer.endShape()
            layer.strokeJoin(BEVEL)
            layer.ellipse(0,0,15)
        break
        case 36:
            /*layer.fill(0,fade)
            layer.ellipse(0,0,50)
            layer.fill(255,fade)*/
            //this is disband, so its empty
        break
        case 37:
            layer.rect(0,0,12,4)
            layer.rect(0,-6,24,4)
            layer.rect(0,6,24,4)
            layer.rect(0,-12,12,4)
            layer.rect(0,12,12,4)
        break
        case 38:
            layer.rect(-5,3,12,16,2)
            layer.rect(5,-3,12,16,2)
            layer.rect(-15,-3,12,16,2)
            layer.rect(15,3,12,16,2)
        break
        case 39:
            layer.rect(-10,-10,12,12)
            layer.ellipse(10,-10,14,14)
            regTriangle(layer,-10,10,8,8,60)
            layer.quad(2,10,10,2,18,10,10,18)
        break
        default:
            layer.rect(0,0,26)
            layer.fill(120,fade)
            layer.rect(0,0,20)
            layer.fill(255,fade)
            layer.rect(0,0,4)
            layer.rect(-6,0,4)
            layer.rect(6,0,4)
            layer.rect(0,-6,4)
            layer.rect(0,6,4)
        break
    }
    layer.pop()
}
function displayIntentSymbol(layer,x,y,type,effect,direction,size,fade,info){
    layer.push()
    layer.translate(x,y)
    layer.rotate(direction)
    layer.scale(size)
    layer.noStroke()
    layer.noFill()
    switch(type){
        case 1:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 2:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
        break
        case 3:
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 4:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
        break
        case 5:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 6:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 7:
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,-4,-1,4)
            layer.rect(-6,0,1,6)
        break
        case 8:
            layer.fill(255,200,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 9:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 10:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.ellipse(-7,0,3,3)
        break
        case 11:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-1,0,1)
            layer.triangle(6,-2,-3,-3,-3,-1)
            layer.triangle(6,2,-3,1,-3,3)
            layer.triangle(3,-4,-6,-5,-6,-3)
            layer.triangle(3,4,-6,3,-6,5)
        break
        case 12: case 362:
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 13:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 14:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 15:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 16:
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
        break
        case 17:
            layer.fill(225,fade)
            layer.ellipse(0,3,7.5,7.5)
            layer.ellipse(sin(120)*3,cos(120)*3,7.5,7.5)
            layer.ellipse(-sin(120)*3,cos(120)*3,7.5,7.5)
            /*layer.ellipse(0,2.4,6)
            layer.ellipse(sin(120)*2.4,cos(120)*2.4,6)
            layer.ellipse(-sin(120)*2.4,cos(120)*2.4,6)*/
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
        break
        case 18:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 19:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
            layer.rect(-7,0,1,6)
        break
        case 20:
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.rect(-4.5,0,1,6)
        break
        case 21:
            layer.fill(255,fade)
            layer.quad(0,-5,-5,0,0,5,5,0)
        break
        case 22:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 23:
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
        break
        case 24:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,-2*constants.sqrt2,-2*constants.sqrt2,0,-4*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 25:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
            layer.ellipse(0,9,3,3)
        break
        case 26:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.rect(0,4,6,1)
            layer.ellipse(0,7,3,3)
        break
        case 27:
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 28:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.rect(-5.5,0,1,6)
        break
        case 29:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(225,fade)
            layer.rect(-3,0,9,3)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 30:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 31:
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
        break
        case 32:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 33:
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.rect(0,-4,6,1)
        break
        case 34:
            layer.fill(240,240,40,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
        break
        case 35:
            layer.fill(240,240,40,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 36:
            layer.fill(240,240,40,fade)
            layer.ellipse(0,0,10)
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,7,7)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 37:
            layer.stroke(240,240,40,fade)
            layer.strokeWeight(2)
            layer.ellipse(0,0,10)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 38:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 39:
            layer.stroke(50,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10)
            layer.strokeWeight(2)
            layer.point(-2,0)
            layer.point(2,0)
        break
        case 40:
            layer.fill(60,fade)
            layer.ellipse(0,0,16,6)
            layer.fill(150,50,50,fade)
            layer.ellipse(0,0,8,3)
        break
        case 41:
            layer.fill(190,195,200,fade)
            layer.triangle(0,2,-6,2,-3,-4)
            layer.triangle(0,2,6,2,3,-4)
        break
        case 42:
            layer.fill(40,fade)
            layer.rect(-3.5,0,3,4)
            layer.rect(0,0,3,4)
            layer.rect(3.5,0,3,4)
        break
        case 43:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,6,-5,-3,-1,-3)
            layer.triangle(3,6,5,-3,1,-3)
            layer.ellipse(-8,0,3,3)
        break
        case 44:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,-2*constants.sqrt2,-2*constants.sqrt2,0,-4*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.rect(-5.5,0,1,6)
        break
        case 45:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
            layer.ellipse(-9,-2.25,3,3)
            layer.ellipse(-9,2.25,3,3)
        break
        case 46:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,6,-5,-3,-1,-3)
            layer.triangle(3,6,5,-3,1,-3)
            layer.rect(-8,0,2,5)
        break
        case 47:
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,-3,6,4)
            layer.arc(1.5,-3,9,4,-90,90)
            layer.rect(-1.5,3,6,4)
            layer.arc(1.5,3,9,4,-90,90)
        break
        case 48:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(225,fade)
            layer.rect(-2.25,0,7.5,3)
            layer.rect(-7,0,1,3)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 49:
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.triangle(-4.5,-3,1.5,-3,3,-6)
            layer.triangle(-4.5,3,1.5,3,3,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 50:
            layer.fill(150,175,200,fade)
			layer.triangle(-3,-3,2,-3,2,-6)
			layer.arc(2,-3,10,16,90,180)
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 51:
            layer.fill(120,80,40,fade)
            layer.rect(0,0,12,6,4)
            layer.fill(90,60,30,fade)
            layer.rect(0,0,10,4,2)
            layer.fill(200,fade)
            layer.triangle(-5,1.5,-1,1.5,-3,-6)
            layer.triangle(1,1.5,5,1.5,3,-6)
        break
        case 52:
            layer.fill(120,225,20,fade)
            layer.ellipse(0,0,16,8)
        break
        case 53:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.rect(-5.5,0,1,6)
        break
        case 54:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
        break
        case 55:
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
            layer.rect(-10,0,1,6)
            layer.triangle(10.5,6,7.5,-3,13.5,-3)
        break
        case 56:
            layer.fill(180,20,120,fade)
            layer.ellipse(-5,0,4,4)
            layer.ellipse(5,0,4,4)
            layer.fill(40,fade)
            layer.triangle(-0.5,-1.5,-0.5,1.5,-3,0)
            layer.triangle(0.5,-1.5,0.5,1.5,3,0)
        break
        case 57:
            layer.fill(180,20,120,fade)
            layer.ellipse(-5,0,4,4)
            layer.ellipse(5,0,4,4)
            layer.fill(40,fade)
            layer.triangle(-3,-1.5,-3,1.5,-0.5,0)
            layer.triangle(3,-1.5,3,1.5,0.5,0)
        break
        case 58:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,-2*constants.sqrt2,-2*constants.sqrt2,0,-4*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
        break
        case 59:
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.ellipse(-6.5,-2.25,3,3)
            layer.ellipse(-6.5,2.25,3,3)
        break
        case 60:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 61:
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.rect(0,-4,6,1)
        break
        case 62:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.rect(0,-4,6,1)
        break
        case 63:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.rect(0,4,6,1)
            layer.ellipse(0,7,3,3)
        break
        case 64:
            layer.fill(150,175,200,fade)
			layer.triangle(-3,-3,2,-3,2,-6)
			layer.arc(2,-3,10,16,90,180)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 65:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.ellipse(-7,0,3,3)
            layer.fill(225,fade)
            layer.rect(-3,0,9,3)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 66:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.rect(-4.5,0,1,6)
        break
        case 67:
            layer.scale(0.5)
            layer.stroke(0,fade)
            layer.strokeWeight(0.4)
            layer.fill(240,240,220,fade)
            layer.ellipse(0,0,16)
            layer.noStroke()
            layer.fill(220,220,200,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,255,100,fade)
            layer.ellipse(0,0,4)
            layer.triangle(-1,-3,1,-3,0,-7)
            layer.triangle(-1,3,1,3,0,7)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.scale(2)
        break
        case 68:
            layer.fill(150,255,255,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 69:
            layer.fill(255,50,50,fade)
            layer.triangle(0,0,-6,-1.5,-6,1.5)
            layer.triangle(0,-4,-6,-1.5,-6,1.5)
            layer.triangle(0,4,-6,-1.5,-6,1.5)
            layer.triangle(8,0,2,-1.5,2,1.5)
            layer.triangle(8,-4,2,-1.5,2,1.5)
            layer.triangle(8,4,2,-1.5,2,1.5)
        break
        case 70:
            layer.fill(245,240,205,fade)
			regPoly(layer,0,0,6,6,6,0)
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
        break
        case 71:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.rect(-7,0,1,6)
            layer.triangle(-8,-1,-8,1,-10,0)
        break
        case 72:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 73:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.rect(-7,0,1,6)
            layer.triangle(-8,-1,-8,1,-10,0)
        break
        case 74:
            layer.fill(0,255,100,fade)
            layer.ellipse(-5,0,4,4)
            layer.ellipse(5,0,4,4)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 75:
            layer.scale(0.5)
            layer.stroke(0,fade)
            layer.strokeWeight(0.4)
            layer.fill(240,240,220,fade)
            layer.ellipse(0,0,16)
            layer.noStroke()
            layer.fill(220,220,200,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,255,100,fade)
            layer.ellipse(0,0,4)
            layer.triangle(-1,-3,1,-3,0,-7)
            layer.triangle(-1,3,1,3,0,7)
            layer.scale(2)
        break
        case 76:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
            layer.rect(-7,0,6,1)
        break
        case 77:
            layer.fill(255,50,50,fade)
            layer.triangle(9,-2.5,0,-4.5,0,-0.5)
            layer.triangle(9,2.5,0,0.5,0,4.5)
            layer.triangle(3,-6,-6,-8,-6,-4)
            layer.triangle(3,6,-6,4,-6,8)
            layer.rect(-7.5,0,1,6)
        break
        case 78:
            layer.fill(255,0,0,fade)
            layer.rect(0,0,10,2)
            layer.fill(20,fade)
            layer.ellipse(-5,0,4,4)
            layer.ellipse(5,0,4,4)
        break
        case 79:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.rect(-7,0,1,6)
        break
        case 80:
            layer.fill(255,0,0,fade)
            layer.rect(1,0,12,2)
            layer.fill(20,fade)
            layer.ellipse(-5,0,4,4)
        break
        case 81:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 82:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 83:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 84:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 85:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.triangle(3,-6,-4.5,-2,-4.5,2)
            layer.triangle(3,6,-4.5,-2,-4.5,2)
        break
        case 86:
            layer.fill(255,50,50,fade)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-0.25+a*4.5,0,-4.5+a*4.5,-2,-4.5+a*4.5,2)
                layer.triangle(-0.25+a*4.5,-4,-4.5+a*4.5,-2,-4.5+a*4.5,2)
                layer.triangle(-0.25+a*4.5,4,-4.5+a*4.5,-2,-4.5+a*4.5,2)
                layer.triangle(-1.5+a*4.5,-6,-4.5+a*4.5,-2,-4.5+a*4.5,2)
                layer.triangle(-1.5+a*4.5,6,-4.5+a*4.5,-2,-4.5+a*4.5,2)
            }
        break
        case 87:
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.rect(2.5,0,5,2)
                layer.triangle(8,0,5,-2,5,2)
            }
        break
        case 88:
            layer.stroke(225,fade)
            layer.strokeWeight(1)
            //layer.ellipse(0,8,3,3)
            layer.ellipse(0,6,3,3)
            layer.noStroke()
            layer.fill(225,fade)
            /*layer.ellipse(0,3,7.5,7.5)
            layer.ellipse(sin(120)*3,cos(120)*3,7.5,7.5)
            layer.ellipse(-sin(120)*3,cos(120)*3,7.5,7.5)*/
            layer.ellipse(0,2.4,6)
            layer.ellipse(sin(120)*2.4,cos(120)*2.4,6)
            layer.ellipse(-sin(120)*2.4,cos(120)*2.4,6)
        break
        case 89:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 90:
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,6,6)
            layer.arc(0,0,6,6,-90,90)
            layer.triangle(4.5,-4.5,4.5,4.5,9,0)
        break
        case 91:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,6,6)
            layer.arc(0,0,6,6,-90,90)
            layer.triangle(4.5,-4.5,4.5,4.5,9,0)
        break
        case 92:
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 93:
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.5,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-6,0,0,-7.5,6,0,0,7.5)
                layer.fill(225,255,255,fade)
                layer.quad(-4.8,0,0,-6,4.8,0,0,6)
            }
        break
        case 94:
            layer.stroke(200,180,120,fade)
            layer.strokeWeight(2)
            layer.ellipse(0,0,10)
            layer.noStroke()
            layer.fill(200,180,120,fade)
            layer.rect(0,-3,2,2)
            layer.rect(0,3,2,2)
            layer.rect(-3,0,2,2)
            layer.rect(3,0,2,2)
        break
        case 95:
            layer.fill(255,50,50,fade)
            layer.triangle(-4,0,-7,-1.5,-7,1.5)
            layer.triangle(-4,-4,-7,-1.5,-7,1.5)
            layer.triangle(-4,4,-7,-1.5,-7,1.5)
            layer.triangle(0,0,-3,-1.5,-3,1.5)
            layer.triangle(0,-4,-3,-1.5,-3,1.5)
            layer.triangle(0,4,-3,-1.5,-3,1.5)
            layer.triangle(4,0,1,-1.5,1,1.5)
            layer.triangle(4,-4,1,-1.5,1,1.5)
            layer.triangle(4,4,1,-1.5,1,1.5)
            layer.triangle(8,0,5,-1.5,5,1.5)
            layer.triangle(8,-4,5,-1.5,5,1.5)
            layer.triangle(8,4,5,-1.5,5,1.5)
        break
        case 96:
            layer.fill(255,50,50,fade)
            layer.rect(3,0,4,3)
            layer.triangle(-6,0,1,-4,1,4)
        break
        case 97:
            layer.fill(255,50,50,fade)
            layer.rect(-3,-3,4,1.5)
            layer.rect(-3,3,4,1.5)
            layer.triangle(6,-3,-1,-5,-1,-1)
            layer.triangle(6,3,-1,1,-1,5)
        break
        case 98:
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,-4,-1,4)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 99:
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.rect(-4.5,0,1,6)
            layer.rect(-6,0,1,6)
        break
        case 100:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.rect(-7,0,1,6)
            layer.rect(-8.5,0,1,6)
        break
        case 101:
            layer.fill(255,50,50,fade)
            layer.triangle(9,-2.5,0,-4.5,0,-0.5)
            layer.triangle(9,2.5,0,0.5,0,4.5)
            layer.triangle(3,-6,-6,-8,-6,-4)
            layer.triangle(3,6,-6,4,-6,8)
        break
        case 102:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(225,fade)
            layer.rect(-1.5,0,6,3)
            layer.rect(-5.5,0,1,3)
            layer.rect(-7,0,1,3)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 103:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
        break
        case 104:
            layer.fill(255,50,50,fade)
            layer.triangle(-2,0,-5,-1.5,-5,1.5)
            layer.triangle(-2,-4,-5,-1.5,-5,1.5)
            layer.triangle(-2,4,-5,-1.5,-5,1.5)
            layer.triangle(2,0,-1,-1.5,-1,1.5)
            layer.triangle(2,-4,-1,-1.5,-1,1.5)
            layer.triangle(2,4,-1,-1.5,-1,1.5)
            layer.triangle(6,0,3,-1.5,3,1.5)
            layer.triangle(6,-4,3,-1.5,3,1.5)
            layer.triangle(6,4,3,-1.5,3,1.5)
        break
        case 105:
            layer.fill(255,200,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.rect(-5.5,0,1,6)
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 106:
            layer.fill(255,50,50,fade)
            layer.rect(-6,0,1,3)
            layer.rect(-4.5,0,1,3)
            layer.rect(-3,0,1,3)
            layer.rect(-1.5,0,1,3)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 107:
            layer.fill(200,0,0,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.rect(-4.5,0,1,6)
        break
        case 108:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
        break
        case 109:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
        break
        case 110:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(225,fade)
            layer.rect(-3,0,9,3)
            layer.triangle(1,-3,1,3,5,0)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
        break
        case 111:
            layer.fill(150,175,200,fade)
            layer.quad(0,-3,-3,0,0,3,3,0)
            layer.ellipse(-4,-4,3,3)
            layer.ellipse(-4,4,3,3)
            layer.ellipse(4,-4,3,3)
            layer.ellipse(4,4,3,3)
        break
        case 112:
            layer.fill(200,0,0,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 113:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 114:
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.rect(0,-4,6,1)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 115:
            layer.fill(0,100,255,fade)
            layer.rect(1,0,12,2)
            layer.fill(100,fade)
            layer.ellipse(-5,0,4,4)
        break
        case 116:
            layer.fill(255,50,50,fade)
            layer.triangle(-9,0,3,-3,3,3)
            layer.triangle(7.5,0,4.5,-3,4.5,3)
        break
        case 117:
            layer.fill(255,50,50,fade)
            layer.triangle(1.5,0,-4.5,-3,-4.5,3)
            layer.triangle(6,0,0,-3,0,3)
            layer.triangle(10.5,0,4.5,-3,4.5,3)
        break
        case 118:
            layer.fill(0,100,255,fade)
            layer.rect(1,0,12,1)
            layer.rect(1,-2,12,1)
            layer.rect(1,2,12,1)
            layer.fill(100,fade)
            layer.ellipse(-5,0,4,6)
        break
        case 119:
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
            layer.fill(0,100,255,fade)
            layer.noStroke()
            layer.rect(1,0,12,2)
            layer.fill(100,fade)
            layer.ellipse(-5,0,4,4)
        break
        case 120:
            layer.fill(240,fade)
            layer.rect(0,-4,6,2)
            layer.rect(0,4,6,2)
            layer.quad(3,-3,1.5,-3,-3,3,-1.5,3)
        break
        case 121:
            layer.fill(255,50,50,fade)
            layer.quad(-1,1.5,-1,-1.5,-5,-4.5,-5,-1.5)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 122:
            layer.fill(255,50,50,fade)
            layer.quad(-1,-1.5,-1,1.5,-5,4.5,-5,1.5)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 123:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,-2*constants.sqrt2,-2*constants.sqrt2,0,-4*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
            layer.fill(200,fade)
            layer.quad(-2,0,0,-8,2,0,0,8)
            layer.quad(-8,0,0,-2,8,0,0,2)
        break
        case 124:
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.35,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-4,0,0,-5,4,0,0,5)
                layer.fill(225,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 125:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.triangle(9.5,0,12,-2,12,2)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 126:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.ellipse(-7,0,3,3)
            layer.fill(225,fade)
            layer.rect(-2.25,0,7.5,3)
            layer.rect(-7,0,1,3)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 127:
            layer.fill(60,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,50,50,fade)
            for(let a=0,la=8;a<la;a++){
                layer.rotate(45)
                layer.triangle(6,0,0,-1,0,1)
            }
            layer.rect(-7,0,1,6)
        break
        case 128:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
        break
        case 129:
            layer.fill(255,50,50,fade)
            for(let a=0,la=5;a<la;a++){
                layer.rect(-8.25+a*4,0,1.5,2)
                layer.arc(-7.5+a*4,0,3,2,-90,90)
            }
        break
        case 130:
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 131:
            layer.stroke(150,255,255,fade)
            layer.strokeWeight(2)
            layer.line(-5,0,7,0)
            layer.line(-5,0,6,-4)
            layer.line(-5,0,6,4)
            layer.fill(100,fade)
            layer.noStroke()
            layer.ellipse(-5,0,4,4)
        break
        case 132:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
            layer.fill(255,50,50,fade)
            layer.noStroke()
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-1,0,1)
            }
        break
        case 133:
            layer.translate(-5,0)
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(4.5,0,0,-1,0,1)
            }
            layer.translate(10,0)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(4.5,0,0,-1,0,1)
            }
            layer.translate(-5,0)
        break
        case 134:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-6,0,2,2)
            layer.rect(-8,-1,2,4)
        break
        case 135:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(1.5,0,-4.5,-3,-4.5,3)
            layer.triangle(6,0,0,-3,0,3)
            layer.triangle(10.5,0,4.5,-3,4.5,3)
        break
        case 136:
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(2)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
        break
        case 137:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.triangle(-1,-3,1,-3,0,-4.5)
            layer.triangle(-1,3,1,3,0,4.5)
        break
        case 138:
            layer.fill(255,50,50,fade)
            layer.rect(-4.5,-4,3,1)
            layer.quad(-1,1.5,-1,-1.5,-3,-3,-6,-3)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 139:
            layer.fill(255,50,50,fade)
            layer.rect(-4.5,4,3,1)
            layer.quad(-1,-1.5,-1,1.5,-3,3,-6,3)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 140:
            layer.fill(225,fade)
            /*layer.ellipse(0,3,7.5,7.5)
            layer.ellipse(sin(120)*3,cos(120)*3,7.5,7.5)
            layer.ellipse(-sin(120)*3,cos(120)*3,7.5,7.5)*/
            layer.ellipse(0,2.4,6)
            layer.ellipse(sin(120)*2.4,cos(120)*2.4,6)
            layer.ellipse(-sin(120)*2.4,cos(120)*2.4,6)
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 141:
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.35,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-4,0,0,-5,4,0,0,5)
                layer.fill(225,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 142:
            layer.fill(200,0,0,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.rect(2.5,0,5,2)
                layer.triangle(8,0,5,-2,5,2)
            }
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 143:
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(8,0,1,-4,1,4)
            layer.rect(-6,0,1,6)
            layer.rect(-7.5,0,1,6)
            layer.rect(0,0,1,6)
        break
        case 144:
            layer.fill(255,50,50,fade)
            layer.rect(-2,0,2,4)
            layer.rect(0,-3,6,2)
            layer.rect(0,3,6,2)
        break
        case 145:
            layer.fill(255,50,50,fade)
            layer.rect(-2,0,2,4)
            layer.rect(0,-3,6,2)
            layer.rect(0,3,6,2)
            layer.fill(200,255,255,fade)
            layer.ellipse(0,0,4,4)
        break
        case 146:
            layer.fill(255,50,50,fade)
            layer.rect(1,0,1,8)
            layer.triangle(2,-4,2,4,6,0)
            layer.triangle(0,-4,0,4,-6,0)
        break
        case 147:
            layer.fill(255,50,50,fade)
            for(let b=0,lb=3;b<lb;b++){
                layer.translate(sin(b*120)*5,cos(b*120)*5)
                for(let a=0,la=6;a<la;a++){
                    layer.rotate(60)
                    layer.triangle(4.5,0,0,-1,0,1)
                }
                layer.translate(sin(b*120)*-5,cos(b*120)*-5)
            }
        break
        case 148:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 149:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,-2*constants.sqrt2,-2*constants.sqrt2,0,-4*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
            layer.rect(-7,0,1,6)
        break
        case 150:
            layer.fill(200,fade)
            layer.ellipse(0,0,12,12)
            layer.fill(255,50,50,fade)
            for(let a=0,la=8;a<la;a++){
                layer.rotate(45)
                layer.triangle(6,0,0,-1,0,1)
            }
            layer.rect(-7,0,1,6)
        break
        case 151:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 152:
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.ellipse(-2.25,-6,3,3)
            layer.ellipse(2.25,-6,3,3)
        break
        case 153:
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.triangle(-4.5,6,-3,-3,3,-3)
            layer.triangle(4.5,6,-3,-3,3,-3)
        break
        case 154:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
            layer.fill(255,50,50,fade)
            layer.triangle(1.5,0,-4.5,-3,-4.5,3)
            layer.triangle(6,0,0,-3,0,3)
            layer.triangle(10.5,0,4.5,-3,4.5,3)
        break
        case 155:
            layer.fill(50,fade)
            layer.triangle(0,5,2,7,-2,7)
            layer.noFill()
            layer.stroke(50,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10)
            layer.strokeWeight(2)
            layer.point(-2,0)
            layer.point(2,0)
        break
        case 156:
            layer.fill(255,50,50,fade)
            layer.rect(3,-4,4,2)
            layer.rect(3,4,4,2)
            layer.triangle(-6,-4,1,-7,1,-1)
            layer.triangle(-6,4,1,1,1,7)
        break
        case 157:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.rect(2.5,0,5,2)
                layer.triangle(8,0,5,-2,5,2)
            }
        break
        case 158:
            layer.fill(240,fade)
            layer.quad(-5,0,-2,-4,6,0,-2,4)
            layer.fill(160,fade)
            layer.quad(-5,0,0,-1,6,0,0,1)
        break
        case 159:
            layer.fill(255,50,50,fade)
            layer.triangle(-2,-6,-5,3,1,3)
            layer.fill(150,175,200,fade)
            layer.triangle(2,6,-1,-3,5,-3)
        break
        case 160:
            layer.fill(255,50,50,fade)
            layer.rect(2,0,1,4)
            layer.rect(3.5,0,1,4)
            layer.rect(5,0,1,4)
            layer.rect(0.5,0,1,6)
            layer.rect(-1,0,1,6)
            layer.rect(-2.5,0,1,4.5)
            layer.rect(-4,0,1,3)
            layer.rect(-5.5,0,1,1.5)
        break
        case 161:
            layer.fill(240,160,240,fade)
            layer.rect(1,0,12,2)
            layer.fill(100,fade)
            layer.ellipse(-5,0,4,4)
        break
        case 162:
            layer.fill(255,50,50,fade)
            layer.translate(2,0)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
            layer.translate(-2,0)
            layer.rect(-2.5,0,7,3)
        break
        case 163:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
        break
        case 164:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.triangle(-4.5,-3,1.5,-3,3,-6)
            layer.triangle(-4.5,3,1.5,3,3,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 165:
            layer.fill(150,255,255,fade)
            layer.rect(1,0,12,2)
            layer.fill(100,fade)
            layer.ellipse(-5,0,4,4)
        break
        case 166:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.rect(2.5,0,5,2)
                layer.triangle(5,0,8,-2,8,2)
            }
        break
        case 167:
            layer.fill(255,50,50,fade)
            layer.triangle(-1,-6,-2.5,3,0.5,3)
            layer.triangle(3,-6,1.5,3,4.5,3)
            layer.fill(150,175,200,fade)
            layer.triangle(1,6,-0.5,-3,2.5,-3)
            layer.triangle(-3,6,-4.5,-3,-1.5,-3)
        break
        case 168:
            layer.fill(255,50,50,fade)
            layer.triangle(0,0,-6,-1.5,-6,1.5)
            layer.triangle(0,-4,-6,-1.5,-6,1.5)
            layer.triangle(0,4,-6,-1.5,-6,1.5)
            layer.triangle(8,0,2,-1.5,2,1.5)
            layer.triangle(8,-4,2,-1.5,2,1.5)
            layer.triangle(8,4,2,-1.5,2,1.5)
            layer.rect(-7,0,1,6)
            layer.rect(1,0,1,6)
        break
        case 169:
            layer.fill(150,255,150,fade)
            layer.rect(0,0,2.5,10)
            layer.rect(0,0,10,2.5)
            layer.ellipse(-3.75,-3.75,2.4,2.4)
            layer.ellipse(-3.75,3.75,2.4,2.4)
            layer.ellipse(3.75,-3.75,2.4,2.4)
            layer.ellipse(3.75,3.75,2.4,2.4)
            layer.ellipse(0,8,3,3)
        break
        case 170:
            layer.fill(255,125,0,fade)
            layer.rect(-1.5,-1.5,7,7)
            layer.fill(255,255,0,fade)
            layer.rect(0,0,7,7)
            layer.fill(125,255,0,fade)
            layer.rect(1.5,1.5,7,7)
            layer.ellipse(0,8,3,3)
        break
        case 171:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,-2*constants.sqrt2,-2*constants.sqrt2,0,-4*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
            layer.fill(255,50,50,fade)
            layer.triangle(0,0,-6,-1.5,-6,1.5)
            layer.triangle(0,-4,-6,-1.5,-6,1.5)
            layer.triangle(0,4,-6,-1.5,-6,1.5)
            layer.triangle(8,0,2,-1.5,2,1.5)
            layer.triangle(8,-4,2,-1.5,2,1.5)
            layer.triangle(8,4,2,-1.5,2,1.5)
            layer.rect(-7,0,1,6)
            layer.rect(1,0,1,6)
        break
        case 172:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.rect(-7,0,1,6)
            layer.ellipse(-5,-5,3,3)
            layer.ellipse(5,5,3,3)
        break
        case 173:
            layer.fill(255,150,50,fade)
            layer.rect(1,-2,12,2)
            layer.rect(1,2,12,2)
            layer.fill(100,fade)
            layer.ellipse(-5,-2,4,4)
            layer.ellipse(-5,2,4,4)
        break
        case 174:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=9;a<la;a++){
                layer.vertex(lsin(180*a/(la-1))*(5-a%2*2.5)+0.25,lcos(180*a/(la-1))*(5-a%2*2.5))
            }
            layer.endShape(CLOSE)
            layer.stroke(100,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=9;a<la;a++){
                layer.vertex(lsin(-180+180*a/(la-1))*(5-a%2*2.5)-0.25,lcos(-180+180*a/(la-1))*(5-a%2*2.5))
            }
            layer.endShape(CLOSE)
        break
        case 175:
            layer.fill(255,50,50,fade)
            layer.triangle(3.75,0,-2.25,-3,-2.25,3)
            layer.triangle(8.25,0,2.25,-3,2.25,3)
        break
        case 176:
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
            layer.rect(-10,0,1,6)
            layer.triangle(-11,-2,-11,2,-14,0)
        break
        case 177:
            layer.fill(225,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-22.5)
            for(let a=0,la=8;a<la;a++){
                layer.triangle(-1,3,1,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(22.5)
        break
        case 178:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 179:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,-3,6,4)
            layer.arc(1.5,-3,9,4,-90,90)
            layer.rect(-1.5,3,6,4)
            layer.arc(1.5,3,9,4,-90,90)
        break
        case 180:
            layer.fill(255,50,50,fade)
            layer.rect(3,0,4,3)
            layer.triangle(-6,0,1,-4,1,4)
            layer.rect(6,0,1,6)
            layer.rect(7.5,0,1,6)
            layer.rect(9,0,1,6)
        break
        case 181:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,12,12)
            layer.fill(60,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,50,50,fade)
            for(let a=0,la=8;a<la;a++){
                layer.rotate(45)
                layer.triangle(6,0,0,-1,0,1)
            }
            layer.rect(-7,0,1,6)
        break
        case 182:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(225,fade)
            layer.rect(0,0,3,3)
            layer.rect(-2.5,0,1,3)
            layer.rect(-4,0,1,3)
            layer.rect(-5.5,0,1,3)
            layer.rect(-7,0,1,3)
            layer.rect(-8.5,0,1,3)
            layer.rect(-10,0,1,3)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 183:
            layer.fill(0,255,100,fade)
            layer.rect(0,0,8,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 184:
            layer.fill(255,50,50,fade)
            layer.triangle(7.5,0,3,-2,3,2)
            layer.triangle(4.5,-3,0,-5,0,-1)
            layer.triangle(4.5,3,0,1,0,5)
            layer.triangle(1.5,0,-3,-2,-3,2)
            layer.triangle(-1.5,-3,-6,-5,-6,-1)
            layer.triangle(-1.5,3,-6,1,-6,5)
            layer.ellipse(-9,-2.25,3,3)
            layer.ellipse(-9,2.25,3,3)
        break
        case 185:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 186:
            layer.fill(255,fade)
            layer.beginShape()
            for(let a=0,la=24;a<la;a++){
                layer.vertex(lsin(a*15)*(6+a%2*2),lcos(a*15)*(6+a%2*2))
            }
            layer.endShape()
            layer.fill(255,225,0,fade)
            layer.triangle(-4,-1,4,-1,0,-6)
            layer.rect(0,2,3,6)
        break
        case 187:
            layer.fill(255,125,0,fade)
            layer.rect(-1.5,-1.5,7,7)
            layer.fill(255,255,0,fade)
            layer.rect(0,0,7,7)
            layer.fill(125,255,0,fade)
            layer.rect(1.5,1.5,7,7)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 188:
            layer.fill(255,50,50,fade)
            layer.rect(2,0,1,4)
            layer.rect(3.5,0,1,4)
            layer.rect(5,0,1,4)
            layer.rect(0.5,0,1,6)
            layer.rect(-1,0,1,6)
            layer.rect(-2.5,0,1,5)
            layer.rect(-4,0,1,4)
            layer.rect(-5.5,0,1,3)
            layer.triangle(-6.5,-1,-6.5,1,-8,0)
        break
        case 189:
            layer.fill(50,fade)
            layer.triangle(-6,-3,-3,-6,-7,-7)
            layer.triangle(6,-3,3,-6,7,-7)
            layer.triangle(-6,3,-3,6,-7,7)
            layer.triangle(6,3,3,6,7,7)
            layer.noFill()
            layer.stroke(50,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10)
            layer.strokeWeight(2)
            layer.point(-2,0)
            layer.point(2,0)
        break
        case 190:
            layer.fill(100,125,150,fade)
            layer.rect(0,0,8,8)
            layer.triangle(-1,-4,1,-4,0,-7)
            layer.triangle(-4,-1,-4,1,-7,0)
            layer.triangle(-1,4,1,4,0,7)
            layer.triangle(4,-1,4,1,7,0)
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 191:
            layer.fill(255,fade)
            layer.rect(1,-4,12,1)
            layer.rect(1,-2,12,1)
            layer.rect(1,0,12,1)
            layer.rect(1,2,12,1)
            layer.rect(1,4,12,1)
            layer.fill(80,fade)
            layer.ellipse(-5,0,4,10)
        break
        case 192:
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.rect(2,0,4,2)
                layer.rect(5,0,1,2)
                layer.triangle(9,0,6,-2,6,2)
            }
        break
        case 193:
            layer.fill(150,175,200,fade)
			layer.triangle(-3,-3,2,-3,2,-6)
			layer.arc(2,-3,10,16,90,180)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 194:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.ellipse(-6.5,-2.25,3,3)
            layer.ellipse(-6.5,2.25,3,3)
        break
        case 195:
            layer.fill(255,50,50,fade)
            layer.triangle(1.5,0,-4.5,-3,-4.5,3)
            layer.triangle(6,0,0,-3,0,3)
            layer.triangle(10.5,0,4.5,-3,4.5,3)
            layer.triangle(-3,-4,3,-4,0,-10)
            layer.triangle(-3,4,3,4,0,10)
        break
        case 196:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,-4,-1,4)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 197:
            layer.fill(150,175,200,fade)
            layer.rect(0,0,8,8)
            layer.triangle(-1,-4,1,-4,0,-7)
            layer.triangle(-4,-1,-4,1,-7,0)
            layer.triangle(-1,4,1,4,0,7)
            layer.triangle(4,-1,4,1,7,0)
            layer.ellipse(0,9,3,3)
        break
        case 198:
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.35,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-4,0,0,-5,4,0,0,5)
                layer.fill(225,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
        break
        case 199:
            layer.fill(255,100,100,fade*0.6)
            layer.quad(-8,0,-6,-4,-4,0,-6,4)
            layer.quad(-5,0,-3,-5,-1,0,-3,5)
            layer.quad(-2,0,0,-6,2,0,0,6)
            layer.quad(1,0,3,-5,5,0,3,5)
            layer.quad(4,0,6,-4,8,0,6,4)
        break
        case 200:
            layer.fill(255,255,100,fade*0.6)
            layer.quad(-8,0,-6,-4,-4,0,-6,4)
            layer.quad(-5,0,-3,-5,-1,0,-3,5)
            layer.quad(-2,0,0,-6,2,0,0,6)
            layer.quad(1,0,3,-5,5,0,3,5)
            layer.quad(4,0,6,-4,8,0,6,4)
        break
        case 201:
            layer.fill(100,255,255,fade*0.6)
            layer.quad(-8,0,-6,-4,-4,0,-6,4)
            layer.quad(-5,0,-3,-5,-1,0,-3,5)
            layer.quad(-2,0,0,-6,2,0,0,6)
            layer.quad(1,0,3,-5,5,0,3,5)
            layer.quad(4,0,6,-4,8,0,6,4)
        break
        case 202:
            layer.fill(255,100,255,fade*0.6)
            layer.quad(-8,0,-6,-4,-4,0,-6,4)
            layer.quad(-5,0,-3,-5,-1,0,-3,5)
            layer.quad(-2,0,0,-6,2,0,0,6)
            layer.quad(1,0,3,-5,5,0,3,5)
            layer.quad(4,0,6,-4,8,0,6,4)
        break
        case 203:
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,-4,-1,4)
            layer.triangle(-1,0,1,-5,1,5)
            layer.rect(-6,0,1,6)
        break
        case 204:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-3,-4.5,-2,-4.5,2)
            layer.triangle(9,3,-4.5,-2,-4.5,2)
            layer.triangle(9,-6,-4.5,-2,-4.5,2)
            layer.triangle(9,6,-4.5,-2,-4.5,2)
        break
        case 205:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(3,-7.5,-4.5,-2,-4.5,2)
            layer.triangle(3,7.5,-4.5,-2,-4.5,2)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 206:
            layer.fill(255,50,50,fade)
            layer.triangle(9,-3,-4.5,-5,-4.5,-1)
            layer.triangle(9.5,-3,12,-4.5,12,-1.5)
            layer.triangle(9,3,-4.5,5,-4.5,1)
            layer.triangle(9.5,3,12,4.5,12,1.5)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 207:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 208:
            layer.fill(60,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,50,50,fade)
            for(let a=0,la=8;a<la;a++){
                layer.rotate(45)
                layer.triangle(6,0,0,-1,0,1)
            }
            layer.ellipse(-8,-2.25,3,3)
            layer.ellipse(-8,2.25,3,3)
        break
        case 209:
            layer.fill(60,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,50,50,fade)
            for(let a=0,la=8;a<la;a++){
                layer.rotate(45)
                layer.triangle(6,0,0,-1,0,1)
            }
        break
        case 210:
            layer.fill(255,225,75,fade)
            layer.triangle(-2,4,2,4,0,-8)
        break
        case 211:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.triangle(9.5,-0.5,10,-4,13,-1)
            layer.triangle(9.5,0.5,10,4,13,1)
            layer.rect(-5.5,0,1,6)
        break
        case 212:
            layer.fill(255,50,50,fade)
            layer.rect(-2,0,8,3)
            layer.triangle(1,0,-4,-4,-4,4)
            layer.triangle(7,0,2,-4,2,4)
        break
        case 213:
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
                layer.triangle(6,0,8,0,7,-3)
            }
        break
        case 214:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.triangle(-6,-3.5,-4,-3.5,-5,-5)
            layer.triangle(-6,3.5,-4,3.5,-5,5)
        break
        case 215:
            layer.fill(225,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.arc(0,4,8,8,-90,90)
            }
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
        break
        case 216:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,8)
            layer.rect(0,0,12,3)
            layer.triangle(-1.5,-4.5,1.5,-4.5,0,-7.5)
            layer.triangle(-1.5,4.5,1.5,4.5,0,7.5)
        break
        case 217:
            layer.stroke(50,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10)
            layer.strokeWeight(2)
            layer.point(-2,0)
            layer.point(2,0)
            layer.fill(255,50,50,fade)
            layer.noStroke()
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
        break
        case 218:
            layer.fill(255,150,255,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(0,0,10,-1,10,1)
            }
            layer.fill(100,fade)
            layer.ellipse(0,0,3,3)
        break
        case 219:
            layer.fill(255,150,255,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.rect(5,0,10,1)
            }
            layer.fill(100,fade)
            layer.ellipse(0,0,3,3)
        break
        case 220:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=7;a<la;a++){
                layer.vertex(lsin(120*a/(la-1))*(5-a%2*2.5),lcos(120*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
            layer.stroke(100,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=13;a<la;a++){
                layer.vertex(lsin(-240+240*a/(la-1))*(5-a%2*2.5),lcos(-240+240*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
        break
        case 221:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.rect(-7,0,1,6)
            layer.triangle(-6,-3.5,-4,-3.5,-5,-5)
            layer.triangle(-6,3.5,-4,3.5,-5,5)
        break
        case 222:
            layer.fill(255,50,50,fade)
            layer.arc(-3,0,12,12,-30,30)
        break
        case 223:
            layer.fill(255,50,50,fade)
            layer.triangle(-6,-3,-6,6,0,-3)
            layer.triangle(-3,-3,-3,6,3,-3)
            layer.triangle(0,-3,0,6,6,-3)
            layer.triangle(3,-3,3,6,9,-3)
        break
        case 224:
            layer.fill(255,50,50,fade)
            layer.triangle(-6,3,-6,-6,0,3)
            layer.triangle(-3,3,-3,-6,3,3)
            layer.triangle(0,3,0,-6,6,3)
            layer.triangle(3,3,3,-6,9,3)
        break
        case 225:
            layer.fill(120,60,0,fade)
            layer.triangle(-8,-1,8,-1,0,5)
            layer.triangle(-4,-1,4,-1,0,-5)
        break
        case 228:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
        break
        case 229:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.fill(100,fade)
            layer.triangle(4.5,0,-2.25,-1.5,-2.25,1.5)
        break
        case 230:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(100,200,225,fade)
            layer.ellipse(0,0,5,5)
        break
        case 231:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noStroke()
            layer.fill(100,200,225,fade)
            layer.ellipse(0,0,5,5)
        break
        case 232:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.fill(100,200,225,fade)
            layer.ellipse(0,0,5,5)
        break
        case 233:
            layer.fill(255,50,50,fade)
            layer.rect(3.5,0,3,3)
            layer.arc(5,0,4,3,-90,90)
            layer.rect(-3.5,0,3,3)
            layer.arc(-5,0,4,3,-270,-90)
            layer.quad(-1.5,0,0,-1.5,1.5,0,0,1.5)
        break
        case 234:
            layer.fill(40,fade)
            layer.rect(-4,0.5,2,4)
            layer.rect(1,-0.5,8,2)
        break
        case 235:
            layer.fill(255,50,50,fade)
            layer.rect(-4.5,-1,4,1)
            layer.rect(-4.5,1,4,1)
            layer.rect(-1.5,0,1,3)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 236:
            layer.fill(255,50,50,fade)
            layer.rect(-3,-3,4.5,3)
            layer.arc(-0.75,-3,9,3,-90,90)
            layer.rect(-3,3,4.5,3)
            layer.arc(-0.75,3,9,3,-90,90)
            layer.rect(3,0,4.5,3)
            layer.arc(5.25,0,6.75,3,-90,90)
        break
        case 237:
            layer.fill(140,120,160,fade)
            layer.stroke(120,100,140,fade)
            layer.strokeWeight(2)
            regPoly(layer,0,0,8,8,8,0)
            layer.fill(200,fade)
            layer.noStroke()
            layer.rect(0,0,12,3)
            layer.rect(0,0,3,12)
        break
        case 238:
            layer.fill(200,fade)
            layer.stroke(200,225,255,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 239:
            layer.fill(200,fade)
            layer.stroke(255,255,150,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 240:
            layer.fill(200,fade)
            layer.stroke(255,100,255,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 241:
            layer.fill(200,fade)
            layer.stroke(100,255,255,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 242:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
        break
        case 243:
            layer.fill(255,50,50,fade)
            layer.triangle(6,0,-4.5,-3,-4.5,3)
            layer.triangle(6,0,9,-4.5,9,4.5)
        break
        case 244:
            layer.fill(150,75,0,fade)
            layer.triangle(0,0,-6,-4,-4,-6)
            layer.triangle(0,0,-6,4,-4,6)
            layer.triangle(0,0,6,-4,4,-6)
            layer.triangle(0,0,6,4,4,6)
            layer.fill(200,50,50,fade)
            layer.ellipse(0,0,3)
        break
        case 245:
            layer.fill(255,fade)
            layer.rect(1,0,12,1)
            layer.fill(80,fade)
            layer.ellipse(-5,0,4,6)
        break
        case 246:
            layer.fill(125,255,255,fade)
            layer.rect(0,0,9,9)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,6,6)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,3,3)
        break
        case 247:
            layer.fill(125,255,255,fade)
            layer.arc(0,0,10,10,-120,-60)
            layer.fill(150,0,0,fade)
            layer.arc(0,0,10,10,0,60)
            layer.fill(255,255,50,fade)
            layer.arc(0,0,10,10,120,180)
        break
        case 248:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.triangle(0,-1.5,3,-1.5,1.5,-3)
        break
        case 249:
            layer.fill(255,50,50,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.rect(-5,0,3,3)
            layer.rect(5,0,3,3)
        break
        case 250:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(125,fade)
            layer.triangle(0,6,-1,-3,1,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 251:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.arc(-5,-1.5,2,2,90,270)
            layer.arc(-5,1.5,2,2,90,270)
        break
        case 252:
            layer.fill(225,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.arc(0,4,8,8,-90,90)
            }
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 253:
            layer.fill(100,0,150,fade)
            layer.ellipse(0,0,9)
            layer.triangle(-2,-4,2,-4,0,-6)
            layer.triangle(-2,4,2,4,0,6)
            layer.fill(150,125,175,fade)
            layer.ellipse(0,0,4.5)
            layer.triangle(-2,-1,-2,1,-3,0)
            layer.triangle(2,-1,2,1,3,0)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 254:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.rect(0,4,6,1)
            layer.ellipse(0,7,3,3)
        break
        case 255:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
        break
        case 256:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
        break
        case 257:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.ellipse(-7,0,3,3)
            layer.fill(100,125,150,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 258:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.rect(-4.5,0,1,6)
        break
        case 259:
            layer.fill(255,50,50,fade)
            layer.quad(7,1,7,-1,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.rect(-5.5,0,1,6)
        break
        case 260:
            layer.fill(255,225,75,fade)
            layer.triangle(-2,4,2,4,0,-8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 261:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,225,75,fade)
            layer.triangle(-2,4,2,4,0,-8)
        break
        case 262:
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 263:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 264:
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 265:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 266:
            layer.stroke(100,0,150,fade)
            layer.strokeWeight(1.5)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.line(0,0,0,6)
                layer.line(0,3,3,5)
            }
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 267:
            layer.stroke(100,0,150,fade)
            layer.strokeWeight(1.5)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.line(0,0,0,6)
                layer.line(0,3,3,5)
            }
            layer.noStroke()
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
        break
        case 268:
            layer.fill(255,225,75,fade)
            layer.triangle(-2,4,2,4,0,-8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 269:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(255,225,75,fade)
            layer.triangle(-2,4,2,4,0,-8)
        break
        case 270:
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 271:
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.5,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-6,0,0,-7.5,6,0,0,7.5)
                layer.fill(225,255,255,fade)
                layer.quad(-4.8,0,0,-6,4.8,0,0,6)
            }
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 272:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.triangle(-6.5,-1,-6.5,1,-8.5,0)
        break
        case 273:
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.rect(-4.5,0,1,6)
            layer.triangle(-5.5,-1,-5.5,1,-7.5,0)
        break
        case 274:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.fill(200,fade)
            layer.stroke(255,0,0,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
            layer.fill(255,50,50,fade)
        break
        case 275: case 543:
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,-3,6,8,1)
            layer.noStroke()
            layer.fill(255,255,50,fade)
            layer.quad(0,-6,-1,-3,0,0,1,-3)
            layer.quad(0,-4,-3,-3,0,-2,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,3,-4.5,0,-4.5,6)
            layer.rect(-5.5,3,1,6)
        break
        case 276: case 544:
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,-3,6,8,1)
            layer.noStroke()
            layer.fill(255,255,50,fade)
            layer.triangle(4,-3,-2,-4.5,-2,-1.5)
            layer.fill(255,50,50,fade)
            layer.triangle(9,3,-4.5,0,-4.5,6)
            layer.rect(-5.5,3,1,6)
        break
        case 277: case 545:
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,-3,6,8,1)
            layer.noStroke()
            layer.fill(255,255,50,fade)
            layer.triangle(-3,-5,3,-5,0,-7)
			layer.arc(0,-5,6,10,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(9,3,-4.5,0,-4.5,6)
            layer.rect(-5.5,3,1,6)
        break
        case 278:
            layer.fill(150,175,200,fade)
            layer.ellipse(0,0,8)
            layer.triangle(-1,-5,1,-5,0,-7)
            layer.triangle(-5,-1,-5,1,-7,0)
            layer.triangle(-1,5,1,5,0,7)
            layer.triangle(5,-1,5,1,7,0)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 279:
            layer.fill(150,175,200,fade)
            layer.ellipse(0,0,8)
            layer.triangle(-1,-5,1,-5,0,-7)
            layer.triangle(-5,-1,-5,1,-7,0)
            layer.triangle(-1,5,1,5,0,7)
            layer.triangle(5,-1,5,1,7,0)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 280:
            layer.fill(100,125,150,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(150,175,200,fade)
            layer.ellipse(0,0,8)
            layer.triangle(-1,-5,1,-5,0,-7)
            layer.triangle(-5,-1,-5,1,-7,0)
            layer.triangle(-1,5,1,5,0,7)
            layer.triangle(5,-1,5,1,7,0)
        break
        case 281:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
            layer.ellipse(-3,9,3,3)
            layer.fill(255,225,75,fade)
            layer.triangle(-2,4,2,4,0,-8)
            layer.ellipse(3,9,3,3)
        break
        case 282:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 283:
            layer.fill(255,150,255,fade)
            layer.rect(2,0,14,1)
            layer.fill(100,fade)
            layer.ellipse(-5,0,3,3)
        break
        case 284:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,6,-5,-3,-1,-3)
            layer.fill(150,175,200,fade)
            layer.triangle(3,6,1,-3,5,-3)
            layer.fill(255,150,255,fade)
            layer.rect(2,0,14,1)
            layer.fill(100,fade)
            layer.ellipse(-5,0,3,3)
        break
        case 285:
            layer.fill(255,50,50,fade)
            layer.triangle(-1,6,-5,-3,-1,-3)
            layer.triangle(-1,-4,-5,-3,-1,-3)
            layer.fill(150,175,200,fade)
            layer.triangle(1,6,1,-3,5,-3)
            layer.triangle(1,-4,1,-3,5,-3)
            layer.fill(255,150,255,fade)
            layer.rect(2,0,14,1)
            layer.fill(100,fade)
            layer.ellipse(-5,0,3,3)
        break
        case 286:
            layer.fill(255,150,255,fade)
            for(let a=0,la=4;a<la;a++){
                layer.rotate(90)
                if(a%2==0){
                    layer.triangle(0,0,10,-1,10,1)
                }else{
                    layer.rect(5,0,10,1)
                }
            }
            layer.fill(100,fade)
            layer.ellipse(0,0,3,3)
        break
        case 287:
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-2,3,2,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(-90)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 288:
            layer.fill(240,fade)
            layer.triangle(0,-2,-6,2,6,2)
            layer.triangle(1,2,-1,2,0,4)
            layer.triangle(-5,2,-3,2,-4,-4)
            layer.triangle(5,2,3,2,4,-4)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.rect(-5.5,0,1,6)
        break
        case 289:
            layer.fill(255,125,0,fade)
            layer.rect(-1.5,-1.5,7,7)
            layer.fill(255,255,0,fade)
            layer.rect(0,0,7,7)
            layer.fill(125,255,0,fade)
            layer.rect(1.5,1.5,7,7)
        break
        case 290:
            layer.fill(150,255,150,fade)
            layer.rect(0,0,2.5,10)
            layer.rect(0,0,10,2.5)
            layer.ellipse(-3.75,-3.75,2.4,2.4)
            layer.ellipse(-3.75,3.75,2.4,2.4)
            layer.ellipse(3.75,-3.75,2.4,2.4)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 291:
            layer.fill(255,50,50,fade)
            layer.quad(9,0,0,2,-9,0,0,-2)
            layer.quad(2,0,0,6,-2,0,0,-6)
        break
        case 292:
            layer.fill(255,50,50,fade)
            layer.quad(-1,0,-5,1,-9,0,-5,-1)
            layer.quad(-4,0,-5,6,-6,0,-5,-6)
            layer.quad(1,0,5,1,9,0,5,-1)
            layer.quad(4,0,5,6,6,0,5,-6)
        break
        case 293:
            layer.fill(150,175,200,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,4,5,5,2,2,0)
            layer.fill(150,0,0,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
        break
        case 294:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-7.5,-2,-1.5,2,-1.5)
            layer.fill(150,175,200,fade)
            layer.triangle(0,0,-2,6,2,6)
        break
        case 295:
            layer.fill(125,255,255,fade)
            layer.rect(-3,-3,6,6)
            layer.fill(150,0,0,fade)
            layer.rect(3,-3,6,6)
            layer.fill(255,255,50,fade)
            layer.rect(-3,3,6,6)
            layer.fill(150,255,100,fade)
            layer.rect(3,3,6,6)
        break
        case 296:
            layer.stroke(255,50,50,fade)
            layer.strokeWeight(1)
            layer.ellipse(9,0,3,3)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 297:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
            layer.rect(-7,0,1,6)
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
        break
        case 298:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
            layer.rect(-7,0,1,6)
            layer.fill(125,255,255,fade)
            layer.rect(0,0,9,9)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,6,6)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,3,3)
        break
        case 299:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
            layer.rect(-7,0,1,6)
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
        break
        case 300:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=7;a<la;a++){
                layer.vertex(lsin(120*a/(la-1))*(5-a%2*2.5),lcos(120*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
            layer.stroke(100,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=13;a<la;a++){
                layer.vertex(lsin(-240+240*a/(la-1))*(5-a%2*2.5),lcos(-240+240*a/(la-1))*(5-a%2*2.5))
            }
            layer.vertex(0,0)
            layer.endShape(CLOSE)
        break
        case 301:
            layer.fill(150,75,0,fade)
            layer.triangle(0,0,-6,-4,-4,-6)
            layer.triangle(0,0,-6,4,-4,6)
            layer.triangle(0,0,6,-4,4,-6)
            layer.triangle(0,0,6,4,4,6)
            layer.fill(100,25,100,fade)
            layer.ellipse(0,0,3)
        break
        case 302:
            layer.fill(150,75,0,fade)
            layer.triangle(0,0,-6,-4,-4,-6)
            layer.triangle(0,0,-6,4,-4,6)
            layer.triangle(0,0,6,-4,4,-6)
            layer.triangle(0,0,6,4,4,6)
            layer.fill(200,200,50,fade)
            layer.ellipse(0,0,3)
        break
        case 303:
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
            layer.triangle(0,-3.5,-3,-3.5,-3,-6.5)
            layer.triangle(0,3.5,-3,3.5,-3,6.5)
        break
        case 304:
            layer.fill(240,240,40,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 305:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
        break
        case 306:
            layer.fill(75,fade)
            regStar(layer,0,0,6,2.4,2.4,7.2,7.2,0)
            /*layer.beginShape()
            for(let a=0,la=12;a<la;a++){
                layer.vertex(lsin(a*30)*(2+a%2*4),lcos(a*30)*(2+a%2*4))
            }
            layer.endShape()*/
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 307:
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,10,10,-165,-105)
            layer.arc(0,0,10,10,-75,-15)
            layer.arc(0,0,10,10,15,75)
            layer.arc(0,0,10,10,105,165)
            layer.fill(255,fade)
            layer.noStroke()
            layer.ellipse(0,8,3,3)
        break
        case 308:
            layer.fill(200,0,0,fade)
            layer.quad(-2,0,0,-6,2,0,0,6)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 309:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-1,0,1)
            layer.triangle(7,-2,-2,-3,-2,-1)
            layer.triangle(7,2,-2,1,-2,3)
            layer.triangle(5,-4,-4,-5,-4,-3)
            layer.triangle(5,4,-4,3,-4,5)
            layer.triangle(3,-6,-6,-7,-6,-5)
            layer.triangle(3,6,-6,5,-6,7)
        break
        case 310:
            layer.fill(240,240,40,fade)
            layer.rect(-2,-2,4)
            layer.fill(240,40,240,fade)
            layer.rect(2,-2,4)
            layer.fill(40,240,240,fade)
            layer.rect(-2,2,4)
            layer.fill(240,240,240,fade)
            layer.rect(2,2,4)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 311:
            layer.fill(255,fade/5)
            layer.noStroke()
            layer.ellipse(0,0,10)
            layer.stroke(100,255,100,fade)
            layer.strokeWeight(1.5)
            layer.line(-3,0,3,0)
            layer.line(-1.5,-1.5*constants.sqrt3,1.5,1.5*constants.sqrt3)
            layer.line(-1.5,1.5*constants.sqrt3,1.5,-1.5*constants.sqrt3)
        break
        case 312:
            layer.fill(100,0,100,fade)
            layer.rect(-2.5,-2.5,5)
            layer.ellipse(0,0,10)
            layer.fill(150,0,150,fade)
            layer.rect(-2,-2,4)
            layer.ellipse(0,0,8)
            layer.fill(255,fade)
            layer.quad(-1,0,0,-4,1,0,0,4)
            layer.quad(0,-1,-4,0,0,1,4,0)
        break
        case 313:
            layer.fill(255,255,100,fade)
            layer.ellipse(0,0,3)
            layer.fill(100,255,100,fade)
            layer.triangle(-2,-0.5,-5,-0.5,-5,-3)
            layer.triangle(-2,0.5,-5,0.5,-5,3)
            layer.fill(255,100,100,fade)
            layer.triangle(2,-0.5,5,-0.5,5,-3)
            layer.triangle(2,0.5,5,0.5,5,3)
        break
        case 314:
            layer.fill(200,100,0,fade)
            layer.stroke(240,120,0,fade)
            layer.strokeWeight(2)
            layer.rect(0,0,9,9,2)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
        break
        case 315:
            layer.fill(200,0,200,fade)
            layer.stroke(240,0,240,fade)
            layer.strokeWeight(2)
            layer.rect(0,0,9,9,2)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
        break
        case 316:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
            layer.fill(200,fade)
            layer.stroke(255,255,150,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
            layer.noStroke()
            layer.fill(225,25,25,fade)
            layer.ellipse(-2.25,0,1.5)
            layer.fill(25,225,25,fade)
            layer.ellipse(0,0,1.5)
            layer.fill(25,25,225,fade)
            layer.ellipse(2.25,0,1.5)
        break
        case 317:
            layer.fill(255,75,75,fade)
            layer.quad(-0.5,0,-2,-8,-3.5,0,-2,8)
            layer.quad(0.5,0,2,-8,3.5,0,2,8)
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.rect(-4.5,0,1,6)
        break
        case 318:
            layer.fill(150,75,0,fade)
            layer.quad(-0.5,0,-2,-8,-3.5,0,-2,8)
            layer.quad(0.5,0,2,-8,3.5,0,2,8)
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(225,fade)
            layer.rect(-2.25,0,7.5,3)
            layer.rect(-7,0,1,3)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 319:
            layer.fill(240,fade)
            layer.quad(-0.5,0,-2,-8,-3.5,0,-2,8)
            layer.quad(0.5,0,2,-8,3.5,0,2,8)
            layer.fill(255,50,50,fade)
            layer.triangle(3.75,0,-2.25,-3,-2.25,3)
            layer.triangle(8.25,0,2.25,-3,2.25,3)
        break
        case 320:
            layer.fill(150,255,150,fade)
            layer.rect(1,0,12,2)
            layer.fill(100,fade)
            layer.quad(-7.5,0,0,-2.5,-2.5,0,0,2.5)
        break
        case 321:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,150,150,fade)
            layer.rect(1,0,12,2)
            layer.fill(100,fade)
            layer.quad(-7.5,0,0,-2.5,-2.5,0,0,2.5)
        break
        case 322:
            layer.fill(255,100,0,fade)
            layer.ellipse(0,0,6)
            layer.fill(255,100,0,fade*0.5)
            regStar(layer,0,0,24,3,3,9,9,0)
            layer.endShape()
        break
        case 323:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,6,3,3)
            layer.noStroke()
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
        break
        case 324:
            layer.stroke(240,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,6,3,3)
            layer.noStroke()
            layer.fill(240,fade)
            layer.triangle(0,-2,-6,2,6,2)
            layer.triangle(1,2,-1,2,0,4)
            layer.triangle(-5,2,-3,2,-4,-4)
            layer.triangle(5,2,3,2,4,-4)
        break
        case 325:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.ellipse(0,-5,1.5)
            layer.ellipse(-1,5,1.5)
            layer.ellipse(1,5,1.5)
        break
        case 326:
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(-1,-2,-1,2,-4,0)
            layer.fill(150,175,200,fade)
            layer.triangle(1,-2,1,2,4,0)
        break
        case 327:
            layer.fill(200,100,255,fade)
            layer.rect(1,0,12,2)
            layer.fill(100,fade)
            layer.quad(-7.5,0,0,-2.5,-2.5,0,0,2.5)
        break
        case 328:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
            layer.fill(200,fade)
            layer.stroke(255,0,0,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 329:
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.5,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-6,0,0,-7.5,6,0,0,7.5)
                layer.fill(225,255,255,fade)
                layer.quad(-4.8,0,0,-6,4.8,0,0,6)
            }
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 330:
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
            layer.triangle(9,0,4.5,-2,4.5,2)
            layer.triangle(9,-4,4.5,-2,4.5,2)
            layer.triangle(9,4,4.5,-2,4.5,2)
        break
        case 331:
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.5,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-6,0,0,-7.5,6,0,0,7.5)
                layer.fill(225,255,255,fade)
                layer.quad(-4.8,0,0,-6,4.8,0,0,6)
            }
            layer.fill(60,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,50,50,fade)
            for(let a=0,la=8;a<la;a++){
                layer.rotate(45)
                layer.triangle(6,0,0,-1,0,1)
            }
            layer.rect(-7,0,1,6)
        break
        case 332:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,0,-4.5,4)
            layer.triangle(-1.5,-0.5,1.5,-0.5,0,-4)
        break
        case 333:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.rect(1.5,4,3,1)
            layer.arc(0,7,3,3,90,270)
            layer.fill(150,175,200,fade)
            layer.triangle(3,-6,5,3,1,3)
            layer.rect(1.5,4,3,1)
            layer.arc(0,7,3,3,-90,90)
        break
        case 334:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.rect(0,4,6,1)
            layer.ellipse(0,7,3,3)
        break
        case 335:
            layer.stroke(150,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,12)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 336:
            layer.fill(200,100,255,fade)
            layer.rect(1,0,12,2)
            layer.fill(100,fade)
            layer.quad(-7.5,0,0,-2.5,-2.5,0,0,2.5)
            layer.fill(200,fade)
            layer.stroke(200,255,125,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 337:
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
            layer.noStroke()
            layer.fill(200,255,125,fade)
            layer.rect(1,0,12,2)
            layer.fill(100,fade)
            layer.quad(-7.5,0,0,-2.5,-2.5,0,0,2.5)
        break
        case 338:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,8)
            layer.fill(200,255,125,fade)
            layer.rect(1,0,12,2)
            layer.fill(100,fade)
            layer.quad(-7.5,0,0,-2.5,-2.5,0,0,2.5)
        break
        case 339:
            layer.fill(255,fade)
            layer.arc(0,0,10,10,-180,0)
            layer.fill(50,225,50,fade)
            layer.arc(0,0,10,10,0,180)
            layer.ellipse(2.5,0,5)
            layer.fill(255,fade)
            layer.ellipse(-2.5,0,5)
            layer.ellipse(2.5,0,1.5)
            layer.fill(50,225,50,fade)
            layer.ellipse(-2.5,0,1.5)
            layer.triangle(5.5,-1,5.5,1,7,0)
        break
        case 340:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.stroke(150,175,200,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.quad(0,3,-2,5,0,7,2,5)
        break
        case 341:
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-2,3,2,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(-90)
            layer.scale(1,0.8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-1,0,1)
            layer.triangle(7,-2,-2,-3,-2,-1)
            layer.triangle(7,2,-2,1,-2,3)
            layer.triangle(5,-4,-4,-5,-4,-3)
            layer.triangle(5,4,-4,3,-4,5)
            layer.triangle(3,-6,-6,-7,-6,-5)
            layer.triangle(3,6,-6,5,-6,7)
            layer.triangle(1,-8,-8,-9,-8,-7)
            layer.triangle(1,8,-8,7,-8,9)
            layer.scale(1,1.25)
        break
        case 342:
            layer.fill(150,175,200,fade)
			layer.triangle(-3,-3,2,-3,2,-6)
			layer.arc(2,-3,10,16,90,180)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 343:
            layer.noFill()
            layer.stroke(200,180,120,fade)
            layer.strokeWeight(2)
            layer.ellipse(0,0,10)
            layer.noStroke()
            layer.fill(200,180,120,fade)
            layer.rect(0,-3,2,2)
            layer.rect(0,3,2,2)
            layer.rect(-3,0,2,2)
            layer.rect(3,0,2,2)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 344:
            layer.fill(255,50,50,fade)
            layer.triangle(-3.75,0,2.25,-3,2.25,3)
            layer.triangle(-8.25,0,-2.25,-3,-2.25,3)
            layer.rect(3.25,0,1,6)
        break
        case 345:
            layer.fill(255,240,225,fade)
            layer.ellipse(0,0,5,5)
            layer.rect(0,-2.5,1.5,4)
            layer.rect(0,2.5,1.5,4)
            layer.rect(-2.5,0,4,1.5)
            layer.rect(2.5,0,4,1.5)
            layer.noFill()
            layer.stroke(255,240,225,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,12,12)
        break
        case 346:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(225,fade)
            layer.rect(-2.25,0,7.5,3)
            layer.rect(-7,0,1,3)
            layer.triangle(1,-3,1,3,5,0)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 347:
            layer.fill(255,50,50,fade)
            layer.triangle(3.75,0,-2.25,-3,-2.25,3)
            layer.triangle(8.25,0,2.25,-3,2.25,3)
            layer.rect(-3.25,0,1,6)
        break
        case 348:
            layer.fill(150,175,200,fade)
            layer.triangle(-3,6,-6,-3,0,-3)
            layer.fill(0,150,255,fade)
            layer.triangle(3,6,0,-3,6,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.rect(-4.5,0,1,6)
            layer.rect(-6,0,1,6)
        break
        case 349:
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-2,3,2,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(-90)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 350:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
                layer.triangle(6,0,8,0,7,-3)
            }
        break
        case 351:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
                layer.triangle(6,0,8,0,7,3)
            }
        break
        case 352:
            layer.stroke(50,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10)
            layer.strokeWeight(2)
            layer.point(-2,0)
            layer.point(2,0)
            layer.fill(50,fade)
            layer.noStroke()
            layer.rect(-2.5,7,2)
            layer.rect(0,7,2)
            layer.rect(2.5,7,2)
        break
        case 353:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 354:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.rect(-4.5,0,1,6)
        break
        case 355:
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
        break
        case 356:
            layer.fill(100,0,0,fade)
            layer.quad(-2,0,0,-6,2,0,0,6)
            layer.quad(-6,-2,-4.5,-7,-3,-2,-4.5,3)
            layer.quad(6,-2,4.5,-7,3,-2,4.5,3)
        break
        case 357: case 360:
            layer.fill(255,50,50,fade)
            for(let a=0,la=5;a<la;a++){
                layer.triangle(-9+a*6,0,-13+a*6,-1.5,-13+a*6,1.5)
                layer.triangle(-9+a*6,-4,-13+a*6,-1.5,-13+a*6,1.5)
                layer.triangle(-9+a*6,4,-13+a*6,-1.5,-13+a*6,1.5)
                layer.rect(-14+a*6,0,1,6)
            }
        break
        case 358: case 361:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.ellipse(-6.5,-2.25,3,3)
            layer.ellipse(-6.5,2.25,3,3)
        break
        case 359:
            layer.fill(255,240,225,fade)
            layer.ellipse(0,0,5,5)
            layer.rect(0,-2.5,1.5,4)
            layer.rect(0,2.5,1.5,4)
            layer.rect(-2.5,0,4,1.5)
            layer.rect(2.5,0,4,1.5)
            layer.noFill()
            layer.stroke(255,240,225,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,12,12)
            layer.noStroke()
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(225,fade)
            layer.rect(-1.5,0,6,3)
            layer.rect(-5.5,0,1,3)
            layer.rect(-7,0,1,3)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 362:
            layer.fill(255,50,50,fade)
            layer.rect(-1,-2.5,4,4)
            layer.arc(1,-2.5,6,4,-90,90)
            layer.rect(1,2.5,4,4)
            layer.arc(-1,2.5,6,4,90,270)
            layer.ellipse(-8,0,3,3)
        break
        case 363:
            layer.fill(60,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,50,50,fade)
            for(let a=0,la=8;a<la;a++){
                layer.rotate(45)
                layer.triangle(6,0,0,-1,0,1)
            }
            layer.rect(-7,0,1,6)
            layer.fill(200,0,0,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
        break
        case 364:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
            layer.triangle(0,-3.5,-3,-3.5,-3,-6.5)
            layer.triangle(0,3.5,-3,3.5,-3,6.5)
        break
        case 365:
            layer.fill(100,125,150,fade)
            layer.rect(0,0,8,8)
            layer.triangle(-1,-4,1,-4,0,-7)
            layer.triangle(-4,-1,-4,1,-7,0)
            layer.triangle(-1,4,1,4,0,7)
            layer.triangle(4,-1,4,1,7,0)
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.ellipse(-7,0,3,3)
        break
        case 366:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.fill(100,200,225,fade)
            layer.ellipse(0,0,5,5)
        break
        case 367:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
            layer.rect(-7,0,1,6)
            layer.rect(-8.5,0,1,6)
        break
        case 368:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 369:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,-2*constants.sqrt2,-2*constants.sqrt2,0,-4*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 370:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
        break
        case 371:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
        break
        case 372:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
        break
        case 373:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(200,50,0,fade)
            layer.triangle(0,4,-2,-2,2,-2)
        break
        case 374:
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 375:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 376:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 377:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
        break
        case 378:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 379:
            layer.fill(0,150,255,fade)
            layer.triangle(-2,6,-4,-3,0,-3)
            layer.fill(200,0,0,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.triangle(3,-6,-4.5,-2,-4.5,2)
            layer.triangle(3,6,-4.5,-2,-4.5,2)
        break
        case 380:
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.rect(-4.5,0,1,6)
            layer.rect(-6,0,1,6)
            layer.rect(-7.5,0,1,6)
        break
        case 381:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,0,-6,-1.5,-6,1.5)
            layer.triangle(-3,-4,-6,-1.5,-6,1.5)
            layer.triangle(-3,4,-6,-1.5,-6,1.5)
            layer.triangle(2,0,-1,-1.5,-1,1.5)
            layer.triangle(2,-4,-1,-1.5,-1,1.5)
            layer.triangle(2,4,-1,-1.5,-1,1.5)
            layer.triangle(7,0,4,-1.5,4,1.5)
            layer.triangle(7,-4,4,-1.5,4,1.5)
            layer.triangle(7,4,4,-1.5,4,1.5)
            layer.rect(-7,0,1,6)
            layer.rect(-2,0,1,6)
            layer.rect(3,0,1,6)
        break
        case 382:
            layer.fill(255,50,50,fade)
            layer.quad(-1,1.5,-1,-1.5,-5,-4.5,-5,-1.5)
            layer.triangle(6,0,-1,-4,-1,4)
            layer.rect(-6,-3,1,6)
        break
        case 383:
            layer.fill(255,50,50,fade)
            layer.quad(-1,-1.5,-1,1.5,-5,4.5,-5,1.5)
            layer.triangle(6,0,-1,-4,-1,4)
            layer.rect(-6,3,1,6)
        break
        case 384:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.stroke(150,255,255,fade)
            layer.strokeWeight(2)
            layer.line(-5,0,7,0)
            layer.line(-5,0,6,-4)
            layer.line(-5,0,6,4)
            layer.fill(100,fade)
            layer.noStroke()
            layer.ellipse(-5,0,4,4)
        break
        case 385:
            layer.fill(240,120,240,fade)
            layer.rect(-6.5,0,1,6)
            layer.rect(-8,0,1,6)
            layer.fill(125,255,255,fade)
            layer.arc(0,0,10,10,-120,-60)
            layer.fill(150,0,0,fade)
            layer.arc(0,0,10,10,0,60)
            layer.fill(255,255,50,fade)
            layer.arc(0,0,10,10,120,180)
        break
        case 386:
            layer.fill(240,fade)
            layer.triangle(0,-2,-6,2,6,2)
            layer.triangle(1,2,-1,2,0,4)
            layer.triangle(-5,2,-3,2,-4,-4)
            layer.triangle(5,2,3,2,4,-4)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 387:
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
            layer.fill(255,50,50,fade)
            layer.rect(-5.5,0,1,6)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 388:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
            layer.fill(255,50,50,fade)
            layer.rect(-5.5,0,1,6)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 389:
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.rect(-7,0,1,6)
        break
        case 390:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,0,180)
            layer.triangle(-4,0,-3,-4,-2,0)
            layer.triangle(4,0,3,-4,2,0)
            layer.triangle(-2,0,2,0,0,-6)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.rect(-7,0,1,6)
        break
        case 391:
            layer.fill(180,20,120,fade)
            layer.ellipse(-5,0,4,4)
            layer.ellipse(5,0,4,4)
            layer.fill(40,fade)
            layer.triangle(-3,-2.5,-3,-0.5,-0.5,-1.5)
            layer.triangle(3,-2.5,3,-0.5,0.5,-1.5)
            layer.triangle(-3,2.5,-3,0.5,-0.5,1.5)
            layer.triangle(3,2.5,3,0.5,0.5,1.5)
        break
        case 392:
            layer.fill(100,125,150,fade)
            layer.rect(0,0,8,8)
            layer.triangle(-1,-4,1,-4,0,-7)
            layer.triangle(-4,-1,-4,1,-7,0)
            layer.triangle(-1,4,1,4,0,7)
            layer.triangle(4,-1,4,1,7,0)
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.ellipse(-7,0,3,3)
            layer.fill(225,fade)
            layer.rect(-3,0,9,3)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 394:
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
            layer.rect(-7,0,1,6)
        break
        case 395:
            layer.fill(200,0,0,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 396:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
        break
        case 397:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.rect(-7,0,1,6)
        break
        case 398:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 399:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 400:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,6,6)
            layer.arc(0,0,6,6,-90,90)
            layer.triangle(4.5,-4.5,4.5,4.5,9,0)
        break
        case 401:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.ellipse(-7,0,3,3)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 402:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 403:
            layer.fill(255,50,50,fade)
            layer.triangle(6,0,0,-3,0,3)
            layer.rect(-1,0,1,6)
        break
        case 404:
            layer.fill(200,0,0,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(255,50,50,fade)
            layer.rect(-5.5,0,1,6)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 405:
            layer.fill(100,125,150,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(150,175,200,fade)
            layer.rect(0,0,8,8)
            layer.triangle(-1,-4,1,-4,0,-7)
            layer.triangle(-4,-1,-4,1,-7,0)
            layer.triangle(-1,4,1,4,0,7)
            layer.triangle(4,-1,4,1,7,0)
        break
        case 406:
            layer.fill(255,50,50,fade)
            layer.rect(-5,0,4,4)
            layer.triangle(-7,-2,-3,-2,-2,-4)
            layer.triangle(-7,2,-3,2,-2,4)
            layer.arc(-3,0,6,4,-90,90)
            layer.rect(3,0,4,4)
            layer.triangle(1,-2,5,-2,6,-4)
            layer.triangle(1,2,5,2,6,4)
            layer.arc(5,0,6,4,-90,90)
        break
        case 407:
            layer.fill(255,50,50,fade)
            layer.triangle(9,-2.5,0,-4.5,0,-0.5)
            layer.triangle(9,2.5,0,0.5,0,4.5)
            layer.triangle(3,-6,-6,-8,-6,-4)
            layer.triangle(3,6,-6,4,-6,8)
            layer.rect(-7.5,0,1,6)
            layer.rect(-9,0,1,6)
            layer.rect(-10.5,0,1,6)
        break
        case 408:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.rect(2.5,0,5,2)
                layer.triangle(8,0,5,-2,5,2)
            }
        break
        case 409:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.rect(-5.5,0,1,6)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 410:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.ellipse(-6,0,1.5)
            layer.ellipse(6,-1,1.5)
            layer.ellipse(6,1,1.5)
        break
        case 411:
            layer.fill(100,125,150,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,125,0,fade)
            layer.rect(-1.5,-1.5,7,7)
            layer.fill(255,255,0,fade)
            layer.rect(0,0,7,7)
            layer.fill(125,255,0,fade)
            layer.rect(1.5,1.5,7,7)
        break
        case 412:
            layer.stroke(225,75,25,fade)
            layer.strokeWeight(1.5)
            layer.point(0,0)
            layer.ellipse(0,0,6,6)
            layer.line(0,-3,0,-5)
            layer.line(-3,0,-5,0)
            layer.line(0,3,0,5)
            layer.line(3,0,5,0)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 413:
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,10,10,-165,-105)
            layer.arc(0,0,10,10,-75,-15)
            layer.arc(0,0,10,10,15,75)
            layer.arc(0,0,10,10,105,165)
            layer.fill(255,fade)
            layer.noStroke()
            layer.ellipse(0,0,3)
        break
        case 414:
            layer.fill(200,fade)
            layer.rect(0,0,12,8)
            layer.fill(80,fade)
            layer.beginShape()
            layer.vertex(-6,-4)
            layer.vertex(-6,-3)
            layer.vertex(5,4)
            layer.vertex(6,4)
            layer.vertex(6,3)
            layer.vertex(-5,-4)
            layer.endShape()
            layer.beginShape()
            layer.vertex(6,-4)
            layer.vertex(6,-3)
            layer.vertex(-5,4)
            layer.vertex(-6,4)
            layer.vertex(-6,3)
            layer.vertex(5,-4)
            layer.endShape()
        break
        case 415:
            layer.fill(255,50,50,fade)
            for(let b=0,lb=3;b<lb;b++){
                layer.translate(sin(b*120)*5,cos(b*120)*5)
                for(let a=0,la=6;a<la;a++){
                    layer.rotate(60)
                    layer.triangle(4,0,0,-1,0,1)
                }
                layer.rect(0,-4.5,3,1)
                layer.translate(sin(b*120)*-5,cos(b*120)*-5)
            }
        break
        case 417:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.fill(200,0,0,fade)
            layer.ellipse(0,0,3)
            layer.ellipse(-3,0,2)
        break
        case 418:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.fill(200,0,0,fade)
            layer.ellipse(0,0,3)
            layer.ellipse(3,0,2)
        break
        case 419:
            layer.fill(150,0,0,fade)
            layer.arc(0,0,8,8,-45,225)
            layer.quad(0,0,-2*constants.sqrt2,-2*constants.sqrt2,0,-4*constants.sqrt2,2*constants.sqrt2,-2*constants.sqrt2)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 420:
            layer.fill(125,255,255,fade)
            layer.rect(0,0,9,9)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,6,6)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,3,3)
        break
        case 421:
            layer.fill(200,150,75,fade)
            layer.ellipse(0,0,10)
            layer.fill(150,100,50,fade)
            layer.ellipse(-2,-2,2.5)
            layer.ellipse(-1,2.5,2)
            layer.ellipse(2.5,0.5,3)
        break
        case 422:
            layer.fill(150,175,200,fade)
			layer.triangle(-2,-3,2,-3,0,-6)
			layer.arc(0,-3,4,16,0,180)
            layer.triangle(-7,-3,-3,-3,-5,-6)
			layer.arc(-5,-3,4,16,0,180)
            layer.triangle(3,-3,7,-3,5,-6)
			layer.arc(5,-3,4,16,0,180)
        break
        case 423:
            layer.fill(255,200,0,fade)
            layer.arc(0,0,10,10,-180,-120)
            layer.arc(0,0,10,10,-60,0)
            layer.arc(0,0,10,10,60,120)
            layer.fill(40,fade)
            layer.arc(0,0,10,10,0,60)
            layer.arc(0,0,10,10,-120,-60)
            layer.arc(0,0,10,10,120,180)
        break
        case 424:
            layer.fill(150,0,0,fade)
            layer.beginShape()
            for(let a=0,la=16;a<la;a++){
                layer.vertex(sin(a/la*360)*(6-a%2*3.6),cos(a/la*360)*(6-a%2*3.6))
            }
            layer.endShape()
            layer.triangle(0,6.5,-1,9.5,1,9.5)
            layer.rect(0,10.5,2,0.5)
            layer.rect(0,11.75,2,0.5)
        break
        case 425:
            layer.fill(200,100,255,fade*0.6)
            layer.quad(-8,0,-6,-4,-4,0,-6,4)
            layer.quad(-5,0,-3,-5,-1,0,-3,5)
            layer.quad(-2,0,0,-6,2,0,0,6)
            layer.quad(1,0,3,-5,5,0,3,5)
            layer.quad(4,0,6,-4,8,0,6,4)
        break
        case 426:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.scale(0.4)
            layer.fill(150,175,200,fade)
            layer.rect(0,0,8,8)
            layer.triangle(-1,-4,1,-4,0,-7)
            layer.triangle(-4,-1,-4,1,-7,0)
            layer.triangle(-1,4,1,4,0,7)
            layer.triangle(4,-1,4,1,7,0)
            layer.scale(2.5)
        break
        case 427:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 428:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 429:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-1,0,1,7.5)
            layer.rect(1,0,1,7.5)
        break
        case 430:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-1,0,1,7.5)
            layer.rect(1,0,1,7.5)
        break
        case 431:
            layer.fill(150,255,255,fade)
            layer.rect(-2,0,6,2)
            layer.triangle(1,-3,1,3,5,0)
            layer.noFill()
            layer.stroke(50,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10)
            layer.strokeWeight(2)
            layer.point(-2,0)
            layer.point(2,0)
        break
        case 432:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.rect(2,4,6,1)
            layer.ellipse(2,7,3,3)
        break
        case 433:
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
        break
        case 434:
            layer.fill(255,50,50,fade)
            layer.triangle(-1,-3,-3,-3,-1,3)
            layer.fill(0,150,255,fade)
            layer.beginShape()
            layer.vertex(-1,-3)
            layer.vertex(1,-3)
            layer.vertex(1,3)
            layer.vertex(0,6)
            layer.vertex(-1,3)
            layer.endShape()
            layer.fill(150,175,200,fade)
            layer.triangle(1,-3,3,-3,1,3)
        break
        case 435:
            layer.fill(255,50,50,fade)
            layer.triangle(-1,-3,-3,-3,-1,3)
            layer.rect(-2,-4,2,1)
            layer.fill(0,150,255,fade)
            layer.beginShape()
            layer.vertex(-1,-3)
            layer.vertex(1,-3)
            layer.vertex(1,3)
            layer.vertex(0,6)
            layer.vertex(-1,3)
            layer.endShape()
            layer.rect(0,-4,2,1)
            layer.fill(150,175,200,fade)
            layer.triangle(1,-3,3,-3,1,3)
            layer.rect(2,-4,2,1)
        break
        case 436:
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,-3,6,4)
            layer.arc(1.5,-3,9,4,-90,90)
            layer.rect(-1.5,3,6,4)
            layer.arc(1.5,3,9,4,-90,90)
            layer.triangle(0,-5.5,-3,-5.5,-3,-8.5)
            layer.triangle(0,5.5,-3,5.5,-3,8.5)
        break
        case 437:
            layer.fill(240,240,40,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
        break
        case 438:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.rect(-1,-2.5,4,4)
            layer.arc(1,-2.5,6,4,-90,90)
            layer.rect(1,2.5,4,4)
            layer.arc(-1,2.5,6,4,90,270)
            layer.ellipse(-8,0,3,3)
        break
        case 439:
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 440:
            layer.fill(255,50,50,fade)
            layer.triangle(4,0,-2,-3,-2,3)
        break
        case 441:
            layer.stroke(200,180,120,fade)
            layer.strokeWeight(2)
            layer.ellipse(0,0,10)
            layer.noStroke()
            layer.fill(200,180,120,fade)
            layer.rect(0,-3,2,2)
            layer.rect(0,3,2,2)
            layer.rect(-3,0,2,2)
            layer.rect(3,0,2,2)
            layer.fill(255,50,50,fade)
            layer.triangle(0,0,-6,-1.5,-6,1.5)
            layer.triangle(0,-4,-6,-1.5,-6,1.5)
            layer.triangle(0,4,-6,-1.5,-6,1.5)
            layer.triangle(8,0,2,-1.5,2,1.5)
            layer.triangle(8,-4,2,-1.5,2,1.5)
            layer.triangle(8,4,2,-1.5,2,1.5)
        break
        case 442:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.ellipse(-7,0,3,3)
            layer.fill(200,180,120,fade)
            layer.ellipse(0,0,8)
            layer.rect(0,-4,2,4)
            layer.rect(0,4,2,4)
            layer.rect(-4,0,4,2)
            layer.rect(4,0,4,2)
        break
        case 443:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.rect(-3,-3,4.5,3)
            layer.arc(-0.75,-3,9,3,-90,90)
            layer.rect(-3,3,4.5,3)
            layer.arc(-0.75,3,9,3,-90,90)
            layer.rect(3,0,4.5,3)
            layer.arc(5.25,0,6.75,3,-90,90)
        break
        case 444:
            layer.fill(255,50,50,fade)
            for(let a=0,la=5;a<la;a++){
                layer.rect(-8.25+a*4,0,1.5,2)
                layer.arc(-7.5+a*4,0,3,2,-90,90)
            }
            layer.triangle(-4.5,-1.5,1.5,-1.5,3,-4.5)
            layer.triangle(-4.5,1.5,1.5,1.5,3,4.5)
        break
        case 445:
            layer.fill(255,50,50,fade)
            layer.triangle(-2.5,0,-4.5,-2,-4.5,2)
            layer.rect(-0.5,0,4,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 446:
            layer.fill(255,50,50,fade)
            layer.rect(-1,0,4,4)
            layer.arc(1,0,6,4,-90,90)
            layer.triangle(4.5,-1,4.5,1,6,0)
            layer.triangle(-4.5,-1,-4.5,1,-6,0)
            layer.triangle(-1,4.5,1,4.5,0,6)
            layer.triangle(-1,-4.5,1,-4.5,0,-6)
        break
        case 447:
            layer.fill(255,50,50,fade)
            layer.rect(-5.25,0,2.5,3)
            layer.rect(-2.25,0,2.5,3)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 448:
            layer.fill(255,50,50,fade)
            layer.triangle(-1,-3,-3,-3,-1,3)
            layer.arc(-2.25,-6,3,3,-270,-90)
            layer.fill(0,150,255,fade)
            layer.beginShape()
            layer.vertex(-1,-3)
            layer.vertex(1,-3)
            layer.vertex(1,3)
            layer.vertex(0,6)
            layer.vertex(-1,3)
            layer.endShape()
            layer.arc(-2.25,-6,3,3,-90,90)
            layer.arc(2.25,-6,3,3,-270,-90)
            layer.fill(150,175,200,fade)
            layer.triangle(1,-3,3,-3,1,3)
            layer.arc(2.25,-6,3,3,-90,90)
        break
        case 449:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.rect(-5.5,0,1,6)
            layer.rect(-7,0,1,6)
        break
        case 450:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,6,-5,-3,-1,-3)
            layer.triangle(3,6,5,-3,1,-3)
            layer.beginShape()
            layer.vertex(-7.75,-5)
            layer.vertex(-10,0.75)
            layer.vertex(-7.75,0.75)
            layer.vertex(-8.25,5)
            layer.vertex(-6,-0.75)
            layer.vertex(-8.25,-0.75)
            layer.endShape()
        break
        case 451:
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
            layer.triangle(10.5,6,7.5,-3,13.5,-3)
        break
        case 452:
            layer.fill(0,150,255,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
            layer.triangle(10.5,6,7.5,-3,13.5,-3)
        break
        case 453:
            layer.fill(255,fade)
            layer.arc(0,0,10,10,-180,0)
            layer.fill(89,84,89,fade)
            layer.arc(0,0,10,10,0,180)
            layer.ellipse(2.5,0,5)
            layer.fill(255,fade)
            layer.ellipse(-2.5,0,5)
            layer.ellipse(2.5,0,1.5)
            layer.fill(89,84,89,fade)
            layer.ellipse(-2.5,0,1.5)
            layer.triangle(5.5,-1,5.5,1,7,0)
        break
        case 454:
            layer.fill(125,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(200,0,0,fade)
            layer.triangle(0,5,-2.5,-2.5,2.5,-2.5)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 455:
            layer.fill(125,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(0,150,255,fade)
            layer.triangle(0,5,-2.5,-2.5,2.5,-2.5)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 456:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(225,fade)
            layer.ellipse(0,0,10)
            layer.fill(0,fade)
            layer.arc(0,2,6,3,-180,0)
        break
        case 457:
            layer.stroke(240,240,200,fade)
            layer.strokeWeight(0.2)
            layer.rect(0,0,10)
            layer.quad(0,-7,-7,0,0,7,7,0)
        break
        case 458:
            layer.fill(50,200,255,fade)
            layer.ellipse(0,0,9)
            layer.triangle(-1,-5,1,-5,0,-6.5)
            layer.triangle(-1,5,1,5,0,6.5)
            layer.fill(200,255,255,fade)
            layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            layer.triangle(-4,1,-5,1,-4.5,-1)
            layer.triangle(4,1,5,1,4.5,-1)
        break
        case 459:
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.5,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-6,0,0,-7.5,6,0,0,7.5)
                layer.fill(225,255,255,fade)
                layer.quad(-4.8,0,0,-6,4.8,0,0,6)
            }
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 460:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(150,255,150,fade)
            layer.rect(0,0,2.5,10)
            layer.rect(0,0,10,2.5)
            layer.ellipse(-3.75,-3.75,2.4,2.4)
            layer.ellipse(-3.75,3.75,2.4,2.4)
            layer.ellipse(3.75,-3.75,2.4,2.4)
            layer.ellipse(3.75,3.75,2.4,2.4)
        break
        case 461:
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-2,3,2,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(-90)
            layer.fill(200,180,120,fade)
            layer.ellipse(0,0,8)
            layer.rect(0,-4,2,4)
            layer.rect(0,4,2,4)
            layer.rect(-4,0,4,2)
            layer.rect(4,0,4,2)
        break
        case 462:
            /*layer.fill(225,fade)
            layer.rect(0,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(0,0,3,3)
            layer.fill(100,255,100,fade)
            layer.triangle(-7,6,-4,-3,-10,-3)
            layer.triangle(7,6,4,-3,10,-3)
            layer.fill(225,fade)
            layer.ellipse(0,2,5,5)
            layer.ellipse(sin(120)*2,cos(120)*2,5,5)
            layer.ellipse(-sin(120)*2,cos(120)*2,5,5)*/
            layer.fill(225,fade)
            layer.ellipse(0,2,5,5)
            layer.ellipse(sin(120)*2,cos(120)*2,5,5)
            layer.ellipse(-sin(120)*2,cos(120)*2,5,5)
            layer.noFill()
            layer.stroke(255,50,50,fade)
            layer.strokeWeight(1)
            layer.ellipse(9,0,3,3)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 463:
            layer.fill(200,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 464:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(100,200,225,fade)
            layer.rect(0,0,4)
        break
        case 465:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.rect(-7,0,1,6)
        break
        case 466:
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
        break
        case 467:
            layer.fill(150,175,200,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
        break
        case 468:
            layer.fill(0,150,255,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(255,50,50,fade)
            layer.rect(-5.5,0,1,6)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 469:
            layer.fill(150,75,0,fade)
            layer.triangle(0,0,-6,-4,-4,-6)
            layer.triangle(0,0,-6,4,-4,6)
            layer.triangle(0,0,6,-4,4,-6)
            layer.triangle(0,0,6,4,4,6)
            layer.rotate(45)
            layer.fill(75,0,150,fade)
            layer.triangle(0,0,-6,-4,-4,-6)
            layer.triangle(0,0,-6,4,-4,6)
            layer.triangle(0,0,6,-4,4,-6)
            layer.triangle(0,0,6,4,4,6)
            layer.rotate(-45)
            layer.fill(200,50,50,fade)
            layer.ellipse(0,0,3)
        break
        case 470:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.fill(150,175,200,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.quad(-4.5,0,-3,-1.5,-1.5,0,-3,1.5)
        break
        case 471:
            layer.fill(200,0,0,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.rect(2.5,0,5,2)
                layer.triangle(8,0,5,-2,5,2)
            }
            layer.fill(255,50,50,fade)
            layer.triangle(1.5,0,-4.5,-3,-4.5,3)
            layer.triangle(6,0,0,-3,0,3)
            layer.triangle(10.5,0,4.5,-3,4.5,3)
        break
        case 472:
            layer.fill(200,fade)
            layer.stroke(120,135,150,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 473:
            layer.fill(200,fade)
            layer.stroke(255,175,255,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 474:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 475:
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 476:
            layer.fill(150,175,200,fade)
            layer.triangle(-2,6,-4,-3,0,-3)
            layer.fill(200,0,0,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.triangle(3,-6,-4.5,-2,-4.5,2)
            layer.triangle(3,6,-4.5,-2,-4.5,2)
        break
        case 477:
            layer.fill(0,150,255,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.ellipse(-2.25,-6,3,3)
            layer.ellipse(2.25,-6,3,3)
        break
        case 478:
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.5,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-6,0,0,-7.5,6,0,0,7.5)
                layer.fill(225,255,255,fade)
                layer.quad(-4.8,0,0,-6,4.8,0,0,6)
            }
            layer.stroke(255,50,50,fade)
            layer.strokeWeight(1)
            layer.ellipse(9,0,3,3)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
        break
        case 479:
            layer.fill(230,0,0,fade)
            layer.rect(1,0,12,1)
            layer.fill(80,fade)
            layer.ellipse(-5,0,4,6)
        break
        case 480:
            layer.fill(230,30,0,fade)
            layer.rect(1,0,12,1)
            layer.fill(80,fade)
            layer.ellipse(-5,0,4,6)
        break
        case 481:
            layer.fill(230,60,0,fade)
            layer.rect(1,0,12,1)
            layer.fill(80,fade)
            layer.ellipse(-5,0,4,6)
        break
        case 482:
            layer.fill(230,90,0,fade)
            layer.rect(1,0,12,1)
            layer.fill(80,fade)
            layer.ellipse(-5,0,4,6)
        break
        case 483:
            layer.fill(230,120,0,fade)
            layer.rect(1,0,12,1)
            layer.fill(80,fade)
            layer.ellipse(-5,0,4,6)
        break
        case 484:
            layer.fill(230,150,0,fade)
            layer.rect(1,0,12,1)
            layer.fill(80,fade)
            layer.ellipse(-5,0,4,6)
        break
        case 485:
            for(let a=0,la=4;a<la;a++){
                layer.fill(a*50,0,a*50,fade)
                regStar(layer,0,0,8,7.5-a*1.25,7.5-a*1.25,4.5-a*0.75,4.5-a*0.75,0)
            }
            layer.fill(220,fade)
            layer.ellipse(0,0,6)
            layer.fill(0,fade)
            layer.ellipse(-1.5,-0.5,1.5)
            layer.ellipse(1.5,-0.5,1.5)
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 486:
            for(let a=0,la=4;a<la;a++){
                layer.fill(a*50,0,a*50,fade)
                regStar(layer,0,0,8,7.5-a*1.25,7.5-a*1.25,4.5-a*0.75,4.5-a*0.75,0)
            }
            layer.fill(220,fade)
            layer.ellipse(0,0,6)
            layer.fill(0,fade)
            layer.ellipse(-1.5,-0.5,1.5)
            layer.ellipse(1.5,-0.5,1.5)
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,-4,-1,4)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 487:
            for(let a=0,la=4;a<la;a++){
                layer.fill(a*50,0,a*50,fade)
                regStar(layer,0,0,8,7.5-a*1.25,7.5-a*1.25,4.5-a*0.75,4.5-a*0.75,0)
            }
            layer.fill(220,fade)
            layer.ellipse(0,0,6)
            layer.fill(0,fade)
            layer.ellipse(-1.5,-0.5,1.5)
            layer.ellipse(1.5,-0.5,1.5)
            layer.fill(255,50,50,fade)
            for(let a=0,la=6;a<la;a++){
                layer.rotate(60)
                layer.triangle(9,0,0,-2,0,2)
            }
        break
        case 488:
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.rect(-4.5,0,1,6)
        break
        case 489:
            layer.fill(255,50,50,fade)
            layer.triangle(6,0,-4.5,-3,-4.5,3)
            layer.triangle(7.5,-4.5,7.5,4.5,9,0)
        break
        case 490:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 491:
            layer.fill(150,175,200,fade)
            layer.rect(0,0,8,8)
            layer.triangle(-1,-4,1,-4,0,-7)
            layer.triangle(-4,-1,-4,1,-7,0)
            layer.triangle(-1,4,1,4,0,7)
            layer.triangle(4,-1,4,1,7,0)
        break
        case 492:
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-4,3)
            layer.vertex(-7,0.75)
            layer.vertex(-3.5,1)
            layer.vertex(-2.75,-3.5)
            layer.vertex(-1.25,-0.5)
            layer.vertex(-0,-5)
            layer.vertex(1.25,-0.5)
            layer.vertex(2.75,-3.5)
            layer.vertex(3.5,1)
            layer.vertex(7,0.75)
            layer.vertex(4,3)
            layer.endShape()
            layer.fill(150,0,200,fade)
            layer.quad(-5,-0.5,5,-0.5,2.5,-2.5*constants.sqrt3,-2.5,-2.5*constants.sqrt3)
            layer.quad(-5,0.5,5,0.5,2.5,2.5*constants.sqrt3,-2.5,2.5*constants.sqrt3)
        break
        case 493:
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 494:
            layer.rotate(45)
            layer.fill(75,0,150,fade)
            layer.triangle(0,0,-6,-4,-4,-6)
            layer.triangle(0,0,-6,4,-4,6)
            layer.triangle(0,0,6,-4,4,-6)
            layer.triangle(0,0,6,4,4,6)
            layer.rotate(-45)
            layer.fill(100,0,0,fade)
            layer.quad(-2,0,0,-6,2,0,0,6)
            layer.quad(-6,-2,-4.5,-7,-3,-2,-4.5,3)
            layer.quad(6,-2,4.5,-7,3,-2,4.5,3)
            layer.fill(200,50,50,fade)
            layer.ellipse(0,0,3)
        break
        case 495:
            layer.fill(255,50,50,fade)
            layer.rect(-5.5,0,1,6)
            layer.triangle(6,0,-4.5,-3,-4.5,3)
            layer.triangle(7.5,-4.5,7.5,4.5,9,0)
        break
        case 496:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.rect(-1,-2.5,4,4)
            layer.arc(1,-2.5,6,4,-90,90)
            layer.rect(1,2.5,4,4)
            layer.arc(-1,2.5,6,4,90,270)
            layer.ellipse(-8,0,3,3)
        break
        case 497:
            layer.fill(200,255,255,fade)
            layer.ellipse(-5,0,4,4)
            layer.ellipse(5,0,4,4)
            layer.fill(40,fade)
            layer.triangle(-0.5,-1.5,-0.5,1.5,-3,0)
            layer.triangle(0.5,-1.5,0.5,1.5,3,0)
        break
        case 498:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.ellipse(-7,0,3,3)
            layer.fill(200,255,255,fade)
            layer.ellipse(-5,0,4,4)
            layer.ellipse(5,0,4,4)
            layer.fill(40,fade)
            layer.triangle(-0.5,-1.5,-0.5,1.5,-3,0)
            layer.triangle(0.5,-1.5,0.5,1.5,3,0)
        break
        case 499:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-1,0,1)
            layer.triangle(6,-2,-3,-3,-3,-1)
            layer.triangle(6,2,-3,1,-3,3)
            layer.triangle(3,-4,-6,-5,-6,-3)
            layer.triangle(3,4,-6,3,-6,5)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 500:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(255,50,50,fade)
            layer.rect(-5.5,0,1,6)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 501:
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
            layer.fill(100,200,225,fade)
            layer.ellipse(0,0,5,5)
        break
        case 502:
            layer.fill(150,175,200,fade)
            layer.ellipse(0,0,8)
            layer.triangle(-1,-5,1,-5,0,-7)
            layer.triangle(-5,-1,-5,1,-7,0)
            layer.triangle(-1,5,1,5,0,7)
            layer.triangle(5,-1,5,1,7,0)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
        break
        case 503:
            layer.fill(150,175,200,fade)
            layer.ellipse(0,0,8)
            layer.triangle(-1,-5,1,-5,0,-7)
            layer.triangle(-5,-1,-5,1,-7,0)
            layer.triangle(-1,5,1,5,0,7)
            layer.triangle(5,-1,5,1,7,0)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 504:
            layer.fill(40,fade)
            layer.rect(-4,0.5,2,4)
            layer.rect(1,-0.5,8,2)
            layer.fill(200,fade)
            layer.rect(0,0,1.5,6)
            layer.rect(0,0,6,1.5)
        break
        case 505:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.rect(-5.5,0,1,6)
            layer.rect(-7,0,1,6)
        break
        case 506:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
            layer.fill(200,fade)
            layer.stroke(0,255,255,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 507:
            layer.fill(120,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(2)
            layer.rect(0,0,9,9,2)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.fill(180,fade)
            layer.noStroke()
            layer.quad(-3,0,0,-3,3,0,0,3)
            layer.fill(180,0,0,fade)
            layer.quad(-2,0,0,-2,2,0,0,2)
        break
        case 508:
            layer.stroke(255,75,75,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.rect(-4.5,0,1,6)
        break
        case 509:
            layer.stroke(150,75,0,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.noStroke()
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(225,fade)
            layer.rect(-2.25,0,7.5,3)
            layer.rect(-7,0,1,3)
            layer.triangle(1,-3,1,3,5,0)
        break
        case 510:
            layer.stroke(75,255,255,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(3.75,0,-2.25,-3,-2.25,3)
            layer.triangle(8.25,0,2.25,-3,2.25,3)
        break
        case 511:
            layer.stroke(225,50,50,fade)
            layer.strokeWeight(1)
            layer.quad(-4,0,0,-4,4,0,0,4)
            layer.stroke(255,150,150,fade)
            layer.strokeWeight(0.5)
            layer.quad(-4,0,0,-4,4,0,0,4)
            layer.noStroke()
            layer.fill(255,175,175,fade)
            layer.rect(1,0,12,2)
            layer.fill(255,200,200,fade)
            layer.rect(1,0,12,1)
            layer.fill(100,fade)
            layer.quad(-7.5,0,0,-2.5,-2.5,0,0,2.5)
        break
        case 512:
            layer.stroke(60,fade)
            layer.strokeJoin(ROUND)
            layer.strokeWeight(0.75)
            for(let a=0,la=5;a<la;a++){
                layer.rotate(360/la)
                hexagon(layer,-3.5,-5,0,-6,3.5,-5,1.125,-3,0,-3.5,-1.125,-3)
            }
            layer.strokeJoin(MITER)
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.ellipse(-7.5,-2.25,3,3)
            layer.ellipse(-7.5,2.25,3,3)
        break
        case 513:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.stroke(150,175,200,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,4,3)
        break
        case 514:
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.rect(-3,0,3,3)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.rect(0,4,6,1)
            layer.ellipse(0,7,3,3)
        break
        case 515:
            layer.fill(242,204,252,fade)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,2.4)
                layer.rotate(72)
            }
            layer.fill(255,244,255,fade)
            layer.arc(0,0,8,8,-180,0)
            for(let a=0,la=5;a<la;a++){
                layer.ellipse(0,-6,1.6)
                layer.rotate(72)
            }
            layer.fill(115,9,135,fade)
            layer.arc(0,0,8,8,0,180)
            layer.ellipse(2,0,4)
            layer.fill(255,244,255,fade)
            layer.ellipse(-2,0,4)
            layer.ellipse(2,0,1.2)
            layer.fill(115,9,135,fade)
            layer.ellipse(-2,0,1.2)
        break
        case 516:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.4,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-4,0,0,-5,4,0,0,5)
                layer.fill(225,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
        break
        case 517:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-4,-3,4,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-2,-4.5,2)
            layer.triangle(9,-4,-4.5,-2,-4.5,2)
            layer.triangle(9,4,-4.5,-2,-4.5,2)
            layer.triangle(3,-6,-4.5,-2,-4.5,2)
            layer.triangle(3,6,-4.5,-2,-4.5,2)
        break
        case 518:
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.noFill()
            layer.stroke(50,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10)
            layer.strokeWeight(2)
            layer.point(-2,0)
            layer.point(2,0)
        break
        case 519:
            layer.fill(255,50,50,fade)
            layer.triangle(7,-3,-3.5,-5,-3.5,-1)
            layer.triangle(7,3,-3.5,1,-3.5,5)
            layer.rect(-4.5,0,1,6)
            layer.noFill()
            layer.stroke(50,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10)
            layer.strokeWeight(2)
            layer.point(-2,0)
            layer.point(2,0)
        break
        case 520:
            layer.fill(0,150,255,fade)
            layer.triangle(-2,6,-4,-3,0,-3)
            layer.fill(200,0,0,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.fill(255,50,50,fade)
            layer.quad(9,0,0,2,-9,0,0,-2)
            layer.quad(2,0,0,6,-2,0,0,-6)
        break
        case 521:
            layer.fill(255,50,50,fade)
            layer.triangle(4,0,-2,-3,-2,3)
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
        break
        case 522:
            for(let a=0,la=4;a<la;a++){
                layer.fill(a*50,0,a*50,fade)
                regStar(layer,0,0,8,7.5-a*1.25,7.5-a*1.25,4.5-a*0.75,4.5-a*0.75,0)
            }
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 523:
            for(let a=0,la=4;a<la;a++){
                layer.fill(a*50,0,a*50,fade)
                regStar(layer,0,0,8,7.5-a*1.25,7.5-a*1.25,4.5-a*0.75,4.5-a*0.75,0)
            }
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
        break
        case 524:
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,3,3,0,0)
            layer.line(-3/2,-3/2,3/2,3/2)
            layer.line(-3/2,3/2,3/2,-3/2)
            layer.noStroke()
            layer.fill(255,150,255,fade)
            layer.rect(2,0,14,1)
            layer.fill(100,fade)
            layer.ellipse(-5,0,3,3)
        break
        case 525:
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,3,3,5,5,0,0)
            layer.line(-3,0,3,0)
            layer.line(0,-3,0,3)
            layer.noStroke()
            layer.fill(255,150,255,fade)
            layer.rect(2,0,14,1)
            layer.fill(100,fade)
            layer.ellipse(-5,0,3,3)
        break
        case 526:
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-2,3,2,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(-90)
            layer.fill(255,150,255,fade)
            layer.rect(2,0,14,1)
            layer.fill(100,fade)
            layer.ellipse(-5,0,3,3)
        break
        case 527:
            layer.fill(255,150,255,fade)
            layer.rect(2,0,14,1)
            layer.fill(100,fade)
            layer.ellipse(-5,0,3,3)
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,6)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-1.5,2.25,1.5,2.25,0,6)
                layer.rotate(45)
            }
            layer.rotate(-90)
        break
        case 528:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,0,-2,0,2)
            layer.triangle(3,-3,-6,-5,-6,-1)
            layer.triangle(3,3,-6,1,-6,5)
            layer.stroke(0,fade)
            layer.strokeWeight(1)
            layer.noFill()
            layer.ellipse(0,0,10,10)
            layer.line(-8/3,-2/3,-4/3,2/3)
            layer.line(-8/3,2/3,-4/3,-2/3)
            layer.line(8/3,-2/3,4/3,2/3)
            layer.line(8/3,2/3,4/3,-2/3)
        break
        case 529:
            layer.fill(255,50,50,fade)
            layer.rect(0.5,0,2,7)
            layer.rect(-1.5,0,3,6)
            layer.rect(-3.5,0,2,7)
            layer.arc(1.5,0,9,7,-90,90)
        break
        case 530:
            layer.stroke(200,180,120,fade)
            layer.strokeWeight(2)
            layer.ellipse(0,0,10)
            layer.noStroke()
            layer.fill(200,180,120,fade)
            layer.rect(0,-3,2,2)
            layer.rect(0,3,2,2)
            layer.rect(-3,0,2,2)
            layer.rect(3,0,2,2)
            layer.fill(255,50,50,fade)
            layer.rect(0.5,0,2,7)
            layer.rect(-1.5,0,3,6)
            layer.rect(-3.5,0,2,7)
            layer.arc(1.5,0,9,7,-90,90)
        break
        case 531:
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.5,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-6,0,0,-7.5,6,0,0,7.5)
                layer.fill(225,255,255,fade)
                layer.quad(-4.8,0,0,-6,4.8,0,0,6)
            }
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(3.75,0,-2.25,-3,-2.25,3)
            layer.triangle(8.25,0,2.25,-3,2.25,3)
        break
        case 532:
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,-1,0,0.5,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-6,0,0,-7.5,6,0,0,7.5)
                layer.fill(225,255,255,fade)
                layer.quad(-4.8,0,0,-6,4.8,0,0,6)
            }
            layer.noStroke()
            layer.fill(255,50,50,fade)
            layer.triangle(3.75,0,-2.25,-3,-2.25,3)
            layer.triangle(8.25,0,2.25,-3,2.25,3)
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
        break
        case 533: case 552:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,50,50,fade)
            layer.triangle(-3,6,-5,-3,-1,-3)
            layer.triangle(3,6,5,-3,1,-3)
            layer.ellipse(-8,0,3,3)
        break
        case 534: case 553:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            layer.fill(255,125,0,fade)
            layer.rect(-1.5,-1.5,7,7)
            layer.fill(255,255,0,fade)
            layer.rect(0,0,7,7)
            layer.fill(125,255,0,fade)
            layer.rect(1.5,1.5,7,7)
            layer.fill(255,50,50,fade)
            layer.triangle(-3,6,-5,-3,-1,-3)
            layer.triangle(3,6,5,-3,1,-3)
            layer.ellipse(-8,0,3,3)
        break
        case 535:
            layer.fill(240,200,0,fade)
            layer.rect(1,-3,12,1)
            layer.rect(1,-1,12,1)
            layer.rect(1,1,12,1)
            layer.rect(1,3,12,1)
            layer.stroke(240,240,40,fade)
            layer.strokeWeight(1)
            layer.line(-5,0,-2,-4)
            layer.line(-5,0,-2,4)
            layer.line(4,4,-2,-4)
            layer.line(4,-4,-2,4)
            layer.line(4,4,7,0)
            layer.line(4,-4,7,0)
            layer.noStroke()
            layer.fill(240,fade)
            layer.ellipse(-5,0,4,10)
        break
        case 536:
            layer.fill(240,200,0,fade)
            layer.rect(1,-4,12,1)
            layer.rect(1,-2,12,1)
            layer.rect(1,0,12,1)
            layer.rect(1,2,12,1)
            layer.rect(1,4,12,1)
            layer.stroke(240,240,40,fade)
            layer.strokeWeight(1)
            layer.line(-5,0,-2,-4)
            layer.line(-5,0,-2,4)
            layer.line(4,4,-2,-4)
            layer.line(4,-4,-2,4)
            layer.line(4,4,7,0)
            layer.line(4,-4,7,0)
            layer.noStroke()
            layer.fill(240,fade)
            layer.ellipse(-5,0,4,10)
        break
        case 537:
            layer.fill(200,0,0,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.fill(255,50,50,fade)
            layer.triangle(-3,0,-6,-1.5,-6,1.5)
            layer.triangle(-3,-4,-6,-1.5,-6,1.5)
            layer.triangle(-3,4,-6,-1.5,-6,1.5)
            layer.triangle(2,0,-1,-1.5,-1,1.5)
            layer.triangle(2,-4,-1,-1.5,-1,1.5)
            layer.triangle(2,4,-1,-1.5,-1,1.5)
            layer.triangle(7,0,4,-1.5,4,1.5)
            layer.triangle(7,-4,4,-1.5,4,1.5)
            layer.triangle(7,4,4,-1.5,4,1.5)
            layer.rect(-7,0,1,6)
            layer.rect(-2,0,1,6)
            layer.rect(3,0,1,6)
        break
        case 538:
            layer.fill(0,150,255,fade)
            layer.triangle(-2,6,-4,-3,0,-3)
            layer.fill(200,0,0,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(-3,0,-6,-1.5,-6,1.5)
            layer.triangle(-3,-4,-6,-1.5,-6,1.5)
            layer.triangle(-3,4,-6,-1.5,-6,1.5)
            layer.triangle(2,0,-1,-1.5,-1,1.5)
            layer.triangle(2,-4,-1,-1.5,-1,1.5)
            layer.triangle(2,4,-1,-1.5,-1,1.5)
            layer.triangle(7,0,4,-1.5,4,1.5)
            layer.triangle(7,-4,4,-1.5,4,1.5)
            layer.triangle(7,4,4,-1.5,4,1.5)
            layer.rect(-7,0,1,6)
            layer.rect(-2,0,1,6)
            layer.rect(3,0,1,6)
        break
        case 539:
            layer.fill(100,0,0,fade)
            layer.ellipse(-5,0,4,4)
            layer.ellipse(5,0,4,4)
            layer.triangle(0,0,-3,-3,3,-3)
            layer.triangle(0,0,-3,3,3,3)
        break
        case 540:
            for(let a=0,la=4;a<la;a++){
                layer.fill(a*50,0,a*50,fade)
                regStar(layer,0,0,8,7.5-a*1.25,7.5-a*1.25,4.5-a*0.75,4.5-a*0.75,0)
            }
            layer.fill(100,0,0,fade)
            layer.ellipse(-5,0,4,4)
            layer.ellipse(5,0,4,4)
            layer.triangle(0,0,-3,-3,3,-3)
            layer.triangle(0,0,-3,3,3,3)
        break
        case 541:
            layer.fill(150,175,200,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.triangle(-4.5,-3,1.5,-3,3,-6)
            layer.triangle(-4.5,3,1.5,3,3,6)
            layer.arc(1.5,0,9,6,-90,90)
        break
        case 542:
            layer.fill(200,fade)
            layer.stroke(175,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,6,8,1)
            layer.strokeWeight(1.5)
            layer.stroke(0,95,0,fade)
            for(let a=0,la=6;a<la;a++){
                layer.line(0,0,5*lsin(a/la*360),5*lcos(a/la*360))
            }
            layer.stroke(0,145,0,fade)
            for(let a=0,la=3;a<la;a++){
                layer.line(0,0,3.5*lsin(a/la*360+40),3.5*lcos(a/la*360+40))
            }
            layer.stroke(0,195,0,fade)
            layer.point(0,0)
        break
        case 546:
            layer.strokeWeight(1.5)
            layer.stroke(0,95,0,fade)
            for(let a=0,la=6;a<la;a++){
                layer.line(0,0,5*lsin(a/la*360),5*lcos(a/la*360))
            }
            layer.stroke(0,145,0,fade)
            for(let a=0,la=3;a<la;a++){
                layer.line(0,0,3.5*lsin(a/la*360+40),3.5*lcos(a/la*360+40))
            }
            layer.stroke(0,195,0,fade)
            layer.point(0,0)
        break
        case 547:
            layer.fill(0,255,100,fade)
            layer.ellipse(0,0,8)
            layer.fill(255,50,50,fade)
            layer.rect(-1.5,0,6,6)
            layer.arc(1.5,0,9,6,-90,90)
            layer.triangle(0,-3.5,-3,-3.5,-3,-6.5)
            layer.triangle(0,3.5,-3,3.5,-3,6.5)
        break
        case 548:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,8,8,-30,210)
            layer.quad(0,0,constants.sqrt3*2,-2,0,-2/(2-constants.sqrt3),-constants.sqrt3*2,-2)
            layer.fill(0,fade)
            layer.ellipse(-1.5,-0.5,1.5)
            layer.ellipse(1.5,-0.5,1.5)
            layer.fill(255,50,50,fade)
            layer.rect(-3,0,4,3)
            layer.triangle(6,0,-1,-4,-1,4)
        break
        case 549:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,3,12)
            layer.rect(0,0,12,3)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.rect(0,4,6,1)
            layer.ellipse(0,9,3,3)
        break
        case 550:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
        break
        case 551:
            layer.fill(200,0,0,fade)
            layer.triangle(0,6,-3,-3,3,-3)
            layer.rect(0,-4,6,1)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.rect(0,4,6,1)
        break

    }
    //mark i
    layer.fill(255,fade)
    layer.stroke(0,fade)
    layer.strokeWeight(1)
    layer.textSize(8)
    if(info){
        switch(type){
            case 1: case 3: case 4: case 5: case 6: case 7: case 8: case 9: case 10: case 12:
            case 13: case 14: case 16: case 18: case 22: case 23: case 25: case 26: case 28: case 29:
            case 32: case 33: case 35: case 36: case 38: case 39: case 40: case 41: case 42: case 43:
            case 46: case 48: case 49: case 51: case 52: case 53: case 54: case 55: case 58: case 60:
            case 61: case 62: case 63: case 64: case 65: case 70: case 71: case 73: case 74: case 78:
            case 79: case 80: case 81: case 82: case 83: case 85: case 87: case 88: case 89: case 90:
            case 91: case 94: case 96: case 98: case 100: case 102: case 105: case 106: case 109: case 111:
            case 113: case 115: case 116: case 117: case 120: case 121: case 122: case 123: case 125: case 126:
            case 127: case 128: case 130: case 131: case 132: case 134: case 135: case 136: case 137: case 138:
            case 139: case 143: case 144: case 145: case 146: case 152: case 153: case 154: case 155: case 157:
            case 159: case 160: case 161: case 162: case 164: case 165: case 166: case 169: case 170: case 174:
            case 175: case 176: case 177: case 178: case 180: case 181: case 182: case 183: case 185: case 189:
            case 192: case 195: case 196: case 197: case 200: case 202: case 203: case 204: case 205: case 208:
            case 209: case 210: case 211: case 213: case 214: case 216: case 218: case 219: case 220: case 221:
            case 222: case 223: case 224: case 228: case 229: case 230: case 231: case 232: case 233: case 234:
            case 235: case 237: case 238: case 239: case 240: case 242: case 243: case 245: case 246: case 247:
            case 249: case 252: case 259: case 272: case 275: case 276: case 277: case 283: case 286: case 289:
            case 291: case 296: case 300: case 304: case 306: case 307: case 308: case 311: case 317: case 318:
            case 319: case 320: case 321: case 322: case 323: case 324: case 327: case 330: case 332: case 334:
            case 335: case 336: case 340: case 344: case 347: case 350: case 351: case 359: case 362: case 363:
            case 366: case 372: case 373: case 382: case 383: case 384: case 385: case 400: case 403: case 413:
            case 414: case 416: case 417: case 418: case 419: case 420: case 421: case 423: case 424: case 425:
            case 429: case 431: case 432: case 440: case 445: case 446: case 447: case 449: case 450: case 451:
            case 452: case 457: case 458: case 463: case 464: case 466: case 467: case 471: case 472: case 473:
            case 477: case 485: case 486: case 489: case 491: case 492: case 495: case 497: case 501: case 504:
            case 505: case 509: case 510: case 512: case 529: case 539: case 542: case 543: case 544: case 545:
            case 546: case 548:
                layer.text(effect[0],0,0)
            break
            case 20: case 31: case 47: case 59: case 66: case 69: case 97: case 99: case 103: case 133:
            case 156: case 168: case 173: case 179: case 194: case 206: case 273: case 292: case 358: case 380:
            case 406: case 437: case 508:
                layer.text(`${effect[0]}x2`,0,0)
            break
            case 2: case 19: case 34: case 45: case 76: case 86: case 104: case 118: case 147: case 236:
            case 367: case 377: case 381: case 415: case 422: case 443: case 528:
                layer.text(`${effect[0]}x3`,0,0)
            break
            case 77: case 95: case 101: case 407:
                layer.text(`${effect[0]}x4`,0,0)
            break
            case 11: case 129: case 191: case 357: case 444: case 499:
                layer.text(`${effect[0]}x5`,0,0)
            break
            case 184:
                layer.text(`${effect[0]}x6`,0,0)
            break
            case 15: case 17: case 24: case 27: case 30: case 44: case 50: case 67: case 72: case 84:
            case 108: case 110: case 112: case 114: case 119: case 124: case 140: case 141: case 142: case 148:
            case 150: case 151: case 158: case 163: case 187: case 193: case 198: case 199: case 201: case 215:
            case 217: case 241: case 250: case 253: case 254: case 255: case 256: case 257: case 260: case 261:
            case 262: case 263: case 264: case 265: case 266: case 267: case 268: case 270: case 271: case 274:
            case 278: case 279: case 280: case 281: case 284: case 285: case 287: case 288: case 290: case 294:
            case 303: case 310: case 316: case 328: case 329: case 331: case 333: case 337: case 338: case 342:
            case 343: case 346: case 349: case 353: case 364: case 365: case 368: case 369: case 374: case 375:
            case 376: case 378: case 386: case 387: case 388: case 389: case 390: case 392: case 395: case 396:
            case 397: case 398: case 399: case 401: case 402: case 404: case 405: case 408: case 409: case 411:
            case 412: case 427: case 428: case 430: case 433: case 438: case 439: case 442: case 454: case 455:
            case 456: case 459: case 460: case 461: case 462: case 465: case 468: case 470: case 474: case 475:
            case 478: case 479: case 480: case 481: case 482: case 483: case 484: case 487: case 490: case 493:
            case 496: case 498: case 500: case 502: case 503: case 506: case 511: case 513: case 514: case 516:
            case 517: case 521: case 522: case 523: case 524: case 525: case 526: case 527: case 530: case 531:
            case 533: case 541: case 547: case 549: case 550: case 551: case 552: case 553:
                layer.text(`${effect[0]}|${effect[1]}`,0,0)
            break
            case 21:
                layer.text(`X`,0,0)
            break
            case 37:
                layer.textSize(6)
                layer.text(`${effect[0]}+${effect[1]}C`,0,0)
            break
            case 92: case 93:
                layer.text(`-${effect[0]}`,0,0)
            break
            case 107: case 171: case 258: case 305: case 339: case 354: case 441: case 453: case 488: case 515:
            case 518: case 519:
                layer.text(`${effect[0]}x2|${effect[1]}`,0,0)
            break
            case 149: case 282: case 297: case 298: case 299: case 355: case 370: case 371: case 394: case 537:
                layer.text(`${effect[0]}x3|${effect[1]}`,0,0)
            break
            case 172:
                layer.text(`${effect[0]}%`,0,0)
            break
            case 188:
                layer.text(`${effect[0]}xR`,0,0)
            break
            case 190: case 269: case 379: case 434: case 435: case 448: case 476: case 520: case 532: case 534:
                layer.text(`${effect[0]}|${effect[1]}|${effect[2]}`,0,0)
            break
            case 207:
                layer.text(`${effect[0]}+`,0,0)
            break
            case 212:
                layer.text(`${effect[0]}x(1-2)`,0,0)
            break
            case 167: case 248:
                layer.text(`${effect[0]}-${effect[1]}`,0,0)
            break
            case 251:
                layer.text(`${effect[0]}x3|${effect[1]}x3`,0,0)
            break
            case 293: case 436:
                layer.text(`${effect[0]}|${effect[1]}x2`,0,0)
            break
            case 295:
                layer.text(`${effect[0]}|${effect[1]}|${effect[2]}|${effect[3]}`,0,0)
            break
            case 309:
                layer.text(`${effect[0]}x7`,0,0)
            break
            case 325: case 410:
                layer.text(`${effect[0]}x(1-2)`,0,0)
            break
            case 341:
                layer.text(`${effect[0]}x9|${effect[1]}`,0,0)
            break
            case 348:
                layer.text(`${effect[0]}x2|${effect[1]}|${effect[2]}`,0,0)
            break
            case 360:
                layer.text(`${effect[0]}x5(x2)`,0,0)
            break
            case 361:
                layer.text(`${effect[0]}x2(x2)`,0,0)
            break
            case 426:
                //layer.text(`${effect[0]}xA`,0,0)
                layer.text(effect[0]==1?`A`:`${effect[0]}xA`,0,0)
            break
            case 535:
                layer.text(`${effect[0]}x8`,0,0)
            break
            case 536:
                layer.text(`${effect[0]}x10`,0,0)
            break
            case 538:
                layer.text(`${effect[0]}x3|${effect[1]}|${effect[2]}`,0,0)
            break
            case 540:
                layer.text(`${effect[0]}|${effect[2]}`,0,0)
            break
        }
    }else{
        layer.text('?',0,0)
    }
    layer.pop()
}
function displaySymbol(layer,x,y,type,direction,size,fade){
    layer.push()
    layer.translate(x,y)
    layer.rotate(direction)
    layer.scale(size)
    layer.noFill()
    layer.noStroke()
    switch(type){
        case 1:
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,16,16)
            layer.ellipse(0,0,24,24)
        break
        case 2:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,6,24)
            layer.rect(0,0,24,6)
        break
        case 3:
            layer.stroke(0,fade)
            layer.strokeWeight(3)
            layer.noFill()
            layer.ellipse(0,0,30,30)
            layer.strokeWeight(6)
            layer.point(-6,0)
            layer.point(6,0)
        break
        case 4:
            layer.fill(40,fade)
            //layer.rect(-4,0,12,4)
            layer.rect(-3.5,0,13,4)
            layer.triangle(2,-6,2,6,10,0)
        break
        case 5:
            layer.fill(40,fade)
            //layer.rect(4,0,12,4)
            layer.rect(3.5,0,13,4)
            layer.triangle(-2,-6,-2,6,-10,0)
        break
        case 6:
            layer.fill(40,fade)
            //layer.rect(0,-4,4,12)
            layer.rect(0,-3.5,4,13)
            layer.triangle(-6,2,6,2,0,10)
        break
        case 7:
            layer.fill(40,fade)
            //layer.rect(0,4,4,12)
            layer.rect(0,3.5,4,13)
            layer.triangle(-6,-2,6,-2,0,-10)
        break
        case 8:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
        break
        case 9:
            layer.fill(200,255,255,fade)
            layer.quad(-8,0,0,-10,8,0,0,10)
            layer.fill(225,255,255,fade)
            layer.quad(-6.4,0,0,-8,6.4,0,0,8)
        break
        case 10:
            layer.fill(255,100,100,fade)
            layer.rect(0,0,6,24)
            layer.rect(0,0,24,6)
            layer.stroke(255,100,100,fade)
            layer.noFill()
            layer.strokeWeight(1)
            layer.rect(0,0,30,30)
        break
        case 11:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-12,-6,6,6,6)
        break
        case 12:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-12,-6,6,6,6)
        break
        case 13:
            layer.fill(75,150,75,fade)
            //layer.rect(0,2,4,6)
            layer.rect(0,1.75,4,6.5)
            layer.triangle(-4,-1,4,-1,0,-7)
        break
        case 14:
            layer.fill(75,fade)
            layer.triangle(-6,0,-2,0,-4,2)
            layer.triangle(6,0,2,0,4,-2)
            layer.stroke(75,fade)
            layer.noFill()
            layer.strokeWeight(2)
            layer.strokeCap(SQUARE)
            layer.arc(0,0,8,8,-180,-45)
            layer.arc(0,0,8,8,0,135)
            layer.strokeCap(ROUND)
        break
        case 15:
            layer.stroke(255,100,200,fade)
            layer.strokeWeight(1)
            for(let a=0,la=12;a<la;a++){
                layer.line(lsin(a*30)*3,lcos(a*30)*3,lsin(a*30)*6,lcos(a*30)*6)
            }
        break
        case 16:
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,24,24)
            layer.line(-6*constants.sqrt2,6*constants.sqrt2,6*constants.sqrt2,-6*constants.sqrt2)
        break
        case 17:
            layer.fill(60,fade)
            layer.rect(0,0,6,24)
            layer.rect(0,0,24,6)
        break
        case 18:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,8,10,10,5,5,0)
        break
        case 19:
            layer.stroke(150,175,200,fade)
            layer.strokeWeight(1.5)
			layer.line(-7.5,-4.5,0,-9)
            layer.line(7.5,-4.5,0,-9)
			layer.arc(0,-4.5,15,24,0,180)
        break
        case 20:
            layer.stroke(75,150,75,fade)
            layer.strokeWeight(1.5)
            layer.line(-7.5,-3,1.5,-3)
            layer.line(-7.5,3,1.5,3)
            layer.line(-7.5,-3,-7.5,3)
            layer.line(1.5,-7.5,10.5,0)
            layer.line(1.5,7.5,10.5,0)
            layer.line(1.5,-7.5,1.5,-3)
            layer.line(1.5,7.5,1.5,3)
        break
        case 21:
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,10,10,4,4,0)
        break
        case 22:
            layer.stroke(0,fade)
            layer.strokeWeight(3)
            layer.noFill()
            layer.ellipse(0,0,30,30)
            layer.line(-8,-2,-4,2)
            layer.line(-8,2,-4,-2)
            layer.line(8,-2,4,2)
            layer.line(8,2,4,-2)
        break
        case 23:
            layer.stroke(255,fade)
            layer.strokeWeight(1.2)
            layer.arc(0,0,15,15,-165,-105)
            layer.arc(0,0,15,15,-75,-15)
            layer.arc(0,0,15,15,15,75)
            layer.arc(0,0,15,15,105,165)
        break
        case 24:
            layer.fill(255,50,50,fade)
            layer.triangle(0,12,-6,-6,6,-6)
        break
        case 25:
            layer.fill(150,175,200,fade)
            layer.triangle(0,12,-6,-6,6,-6)
        break
        case 26:
            layer.fill(0,150,255,fade)
            layer.triangle(0,12,-6,-6,6,-6)
        break
        case 27:
            layer.fill(150,175,200,fade)
			layer.triangle(-7.5,-4.5,7.5,-4.5,0,-9)
			layer.arc(0,-4.5,15,24,0,180)
        break
        case 28:
            layer.scale(1.5)
            layer.stroke(0,fade)
            layer.strokeWeight(0.4)
            layer.fill(240,240,220,fade)
            layer.ellipse(0,0,16)
            layer.noStroke()
            layer.fill(220,220,200,fade)
            layer.ellipse(0,0,10)
            layer.fill(255,255,100,fade)
            layer.ellipse(0,0,4)
            layer.triangle(-1,-3,1,-3,0,-7)
            layer.triangle(-1,3,1,3,0,7)
        break
        case 29:
            /*layer.fill(255,50,50,fade)
            layer.triangle(-4,-12,-8,6,0,6)
            layer.ellipse(6,0,8,8)*/
            layer.fill(255,50,50,fade)
            layer.beginShape()
            layer.vertex(-6,4.5)
            layer.vertex(-10.5,1.125)
            layer.vertex(-5.25,1.5)
            layer.vertex(-4.125,-5.25)
            layer.vertex(-1.875,-0.75)
            layer.vertex(-0,-7.5)
            layer.vertex(1.875,-0.25)
            layer.vertex(4.125,-5.25)
            layer.vertex(5.25,1.5)
            layer.vertex(10.5,1.125)
            layer.vertex(6,4.5)
            layer.endShape()
        break
        case 30:
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(-5,-5,8,8)
            layer.rect(5,-5,8,8)
            layer.rect(-5,5,8,8)
            layer.rect(5,5,8,8)
            layer.rect(0,0,22,22)
        break
        case 31:
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1.5)
            layer.line(-6,-6,6,6)
            layer.line(-6,6,6,-6)
        break
        case 32:
            layer.fill(255,fade)
            layer.ellipse(-4,1,6,6)
            layer.ellipse(0,2,6,6)
            layer.ellipse(4,1,6,6)
            layer.ellipse(-2,-2,6,6)
            layer.ellipse(2,-2,6,6)
        break
        case 33:
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(1)
            layer.beginShape()
            for(let a=0,la=16;a<la;a++){
                layer.vertex(lsin(360*a/la)*(10-a%2*4),lcos(360*a/la)*(10-a%2*4))
            }
            layer.endShape(CLOSE)
            layer.line(-3,-3,3,3)
            layer.line(-3,3,3,-3)
        break
        case 34:
            layer.stroke(0,fade)
            layer.strokeWeight(3)
            layer.noFill()
            layer.ellipse(0,0,30,30)
            layer.strokeWeight(6)
            layer.point(-6,0)
            layer.point(6,0)
            layer.strokeWeight(2)
            layer.line(-3,-3,-8,-5)
            layer.line(3,-3,8,-5)
        break
        case 35:
            layer.stroke(0,fade)
            layer.strokeWeight(3)
            layer.noFill()
            layer.ellipse(0,0,70,70)
            layer.ellipse(0,0,50,50)
            for(let a=0,la=12;a<la;a++){
                layer.line(lsin(360*a/la)*25,lcos(360*a/la)*25,lsin(360*(a-0.5)/la)*35,lcos(360*(a-0.5)/la)*35)
                layer.line(lsin(360*a/la)*25,lcos(360*a/la)*25,lsin(360*(a+0.5)/la)*35,lcos(360*(a+0.5)/la)*35)
                layer.line(lsin(360*(a-0.5)/la)*35,lcos(360*(a-0.5)/la)*35,lsin(360*(a-0.5)/la)*40,lcos(360*(a-0.5)/la)*40)
            }
            layer.ellipse(0,0,30,30)
            layer.strokeWeight(6)
            layer.point(-6,0)
            layer.point(6,0)
            layer.strokeWeight(2)
            layer.line(-3,-3,-8,-5)
            layer.line(3,-3,8,-5)
        break
        case 36:
            //layer.fill(150)
            layer.fill(150,fade)
            layer.triangle(0,-10,-3,4,3,4)
            //layer.fill(100,60,20)
            layer.fill(100,60,20,fade)
            layer.rect(0,6,3,4)
        break
        case 37:
            layer.fill(150,175,200,fade)
            layer.rect(0,0,12,12)
            layer.triangle(-1.5,-6,1.5,-6,0,-10.5)
            layer.triangle(-6,-1.5,-6,1.5,-10.5,0)
            layer.triangle(-1.5,6,1.5,6,0,10.5)
            layer.triangle(6,-1.5,6,1.5,10.5,0)
        break
        case 38:
            layer.fill(255,50,50,fade)
            layer.triangle(-7.5,-6,-7.5,-0.75,9,-3.375)
            layer.triangle(7.5,6,7.5,-0.75,-9,3.375)
        break
        case 39:
            layer.fill(255,50,50,fade)
            layer.triangle(-4.5,-9,-7.5,4.5,-1.5,4.5)
            layer.triangle(4.5,-9,7.5,4.5,1.5,4.5)
        break
        case 40:
            layer.fill(100,0,100,fade)
            layer.rect(0,0,8,8)
            layer.quad(0,-4*constants.sqrt2,-4*constants.sqrt2,0,0,4*constants.sqrt2,4*constants.sqrt2,0)
        break
        case 41:
            layer.fill(255,50,50,fade)
            layer.triangle(4,-12,8,6,0,6)
            layer.rect(-6,0,6,6)
        break
        case 42:
            layer.fill(150,175,200,fade)
            layer.triangle(4,-12,8,6,0,6)
            layer.rect(-6,0,6,6)
        break
        case 43:
            layer.fill(150,175,200,fade)
            layer.quad(0,-3,-3,0,0,3,3,0)
            layer.ellipse(-4,-4,3,3)
            layer.ellipse(-4,4,3,3)
            layer.ellipse(4,-4,3,3)
            layer.ellipse(4,4,3,3)
        break
        case 44:
            layer.fill(255,125,0,fade)
            layer.rect(-1.5,-1.5,7,7)
            layer.fill(255,255,0,fade)
            layer.rect(0,0,7,7)
            layer.fill(125,255,0,fade)
            layer.rect(1.5,1.5,7,7)
        break
        case 45:
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
        break
        case 46:
            layer.fill(150,fade)
            layer.rect(-3,0,4.5,6,1)
            layer.rect(3,0,4.5,6,1)
        break
        case 47:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=9;a<la;a++){
                layer.vertex(lsin(180*a/(la-1))*(5-a%2*2.5)+0.25,lcos(180*a/(la-1))*(5-a%2*2.5))
            }
            layer.endShape(CLOSE)
            layer.stroke(100,fade)
            layer.strokeWeight(0.5)
            layer.beginShape()
            for(let a=0,la=9;a<la;a++){
                layer.vertex(lsin(-180+180*a/(la-1))*(5-a%2*2.5)-0.25,lcos(-180+180*a/(la-1))*(5-a%2*2.5))
            }
            layer.endShape(CLOSE)
        break
        case 48:
            layer.fill(50,150,100,fade)
            layer.ellipse(0,0,12,12)
            layer.rotate(-45)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-3,4.5,3,4.5,0,12)
                layer.rotate(45)
            }
        break
        case 49:
            layer.fill(200,100,200,fade)
            //layer.rect(-3,0,6,4)
            layer.rect(-2.5,0,7,4)
            layer.triangle(0,-6,0,6,8,0)
        break
        case 50:
            layer.fill(100,200,150,fade)
            layer.ellipse(-4,-4,8,8)
            layer.ellipse(4,-4,8,8)
            layer.ellipse(-4,4,8,8)
            layer.ellipse(4,4,8,8)
            layer.ellipse(0,0,6,6)
            layer.rect(0,6,1,12)
        break
        case 51:
            layer.fill(255,255,150,fade)
            //regStar(layer,0,0,10,1,1,7,7,0)
            regStar(layer,0,0,10,1.5,1.5,7,7,0)
        break
        case 52:
            layer.stroke(0,fade)
            layer.strokeWeight(3)
            layer.noFill()
            layer.rect(0,-7,32,12)
            layer.rect(0,7,28,16)
            layer.rect(0,-4,6,4)
        break
        case 53:
            layer.fill(100,fade)
            layer.rect(-4,-4,5,5)
            layer.ellipse(4,-4,6,6)
            regTriangle(layer,-4,4,4,4,60)
            layer.quad(4,1,7,4,4,7,1,4)
        break
        case 54:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.line(6,-4,6,6)
            layer.arc(4,6,4,4,0,90)
            layer.line(-4,8,4,8)
            layer.arc(-4,6,4,4,90,180)
            layer.line(-6,-4,-6,6)
            layer.line(3,3,-3,-3)
            layer.line(-3,3,3,-3)
        break
        case 55:
            layer.fill(75,150,75,fade)
            layer.rect(0,-2,4,6)
            layer.triangle(-4,1,4,1,0,7)
        break
        case 56:
            layer.fill(200,180,120,fade)
            layer.ellipse(0,0,12,12)
            layer.rect(0,-6,3,6)
            layer.rect(0,6,3,6)
            layer.rect(-6,0,6,3)
            layer.rect(6,0,6,3)
        break
        case 57:
            layer.fill(150,fade)
            layer.triangle(0,0,-6,0,0,-6)
            layer.triangle(0,0,6,0,0,6)
            layer.fill(125,fade)
            layer.triangle(0,0,-6,0,0,6)
            layer.triangle(0,0,6,0,0,-6)
        break
        case 58:
            layer.fill(0,150,255,fade)
            layer.triangle(0,1,-2,-5,2,-5)
            layer.triangle(1,0,-5,-2,-5,2)
            layer.triangle(0,-1,2,5,-2,5)
            layer.triangle(-1,0,5,2,5,-2)
        break
        case 59:
            layer.fill(255,50,50,fade)
            layer.triangle(13.5,0,-6.75,-4.5,-6.75,4.5)
        break
        case 60:
            layer.fill(75,fade)
            regStar(layer,0,0,6,2,2,6,6,0)
        break
        case 61:        
            layer.fill(255,50,50,fade)
            layer.triangle(-7.5,-6,-7.5,-0.75,9,-3.375)
            layer.triangle(7.5,6,7.5,-0.75,-9,3.375)
            layer.ellipse(-12,0,4.5,4.5)
        break
        case 62:
            layer.fill(150,fade)
            layer.rect(0,0,7.5,10,2)
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
        break
        case 63:
            layer.fill(75,fade)
            layer.beginShape()
            for(let a=0,la=8;a<la;a++){
                layer.vertex(lsin((a+0.5)/la*360)*6,lcos((a+0.5)/la*360)*6)
            }
            layer.endShape()
        break
        case 64:
            layer.fill(225,25,25,fade)
            layer.ellipse(-12,0,8,8)
            layer.fill(25,225,25,fade)
            layer.ellipse(0,0,8)
            layer.fill(25,25,225,fade)
            layer.ellipse(12,0,8,8)
        break
        case 65:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,10)
            layer.rotate(-36)
            for(let a=0,la=3;a<la;a++){
                layer.triangle(-3,-3,3,-3,0,-10)
                layer.rotate(36)
            }
        break
        case 66:
            layer.fill(150,255,100,fade)
            layer.arc(0,0,12,12,-30,210)
            layer.quad(0,0,constants.sqrt3*3,-3,0,-3/(2-constants.sqrt3),-constants.sqrt3*3,-3)
        break
        case 67:
            layer.stroke(150,0,0,fade)
            layer.strokeWeight(1)
            layer.beginShape()
            for(let a=0,la=16;a<la;a++){
                layer.vertex(lsin(360*a/la)*(10-a%2*5),lcos(360*a/la)*(10-a%2*5))
            }
            for(let a=0,la=16;a<la;a++){
                layer.vertex(lsin(360*a/la)*(16-a%2*9),lcos(360*a/la)*(16-a%2*9))
            }
            layer.endShape(CLOSE)
        break
        case 68:
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,8,8)
            layer.rect(0,0,22,12)
        break
        case 69:
            layer.fill(100,255,100,fade)
            layer.triangle(-4.5,-6,4.5,-6,0,-9)
            layer.triangle(-4.5,6,4.5,6,0,9)
            layer.triangle(-6,-4.5,-6,4.5,-9,0)
            layer.triangle(6,-4.5,6,4.5,9,0)
        break
        case 70:
            layer.fill(90,95,100,fade)
            regPoly(layer,0,0,6,24,10.8,0)
            layer.fill(190,195,200,fade)
            for(let a=0,la=5;a<la;a++){
                for(let b=0,lb=1+a%2;b<lb;b++){
                    layer.triangle(-2+10-lb*10+b*20,2+3/2-la*3/2+a*3,2+10-lb*10+b*20,2+3/2-la*3/2+a*3,10-lb*10+b*20,-3+3/2-la*3/2+a*3)
                }
            }
        break
        case 71:
            layer.fill(150,255,150,fade)
            layer.rect(0,0,6,24)
            layer.rect(0,0,24,6)
            layer.ellipse(-9,-9,6,6)
            layer.ellipse(-9,9,6,6)
            layer.ellipse(9,-9,6,6)
            layer.ellipse(9,9,6,6)
        break
        case 72:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-12,-3,6,3,6)
            layer.fill(60,fade)
            layer.triangle(-4,-3,-4,3,8,0)
        break
        case 73:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-12,-3,6,3,6)
            layer.fill(60,fade)
            layer.triangle(-4,-3,-4,3,8,0)
        break
        case 74:
            layer.fill(150,175,200,fade)
			layer.triangle(-7.5,-4.3,7.5,-4.5,0,-9)
			layer.arc(0,-4.5,15,24,0,180)
            layer.fill(225,fade)
            layer.rect(-4.5,0,13.5,4.5)
            layer.triangle(2.25,-6.75,2.25,6.75,11.25,0)
        break
        case 75:
            layer.stroke(40,fade)
            layer.strokeWeight(2)
            layer.ellipse(0,0,16,16)
            layer.line(0,0,0,-5)
            layer.line(0,0,3,3)
        break
        case 76:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,18,16,2)
            layer.stroke(60,fade)
            layer.rect(0,0,12,16,2)
        break
        case 77:
            layer.fill(150,fade)
            layer.quad(0,0,0,-6,-6,-6,-2,0)
            layer.quad(0,0,0,6,6,6,2,0)
            layer.fill(125,fade)
            layer.quad(0,0,6,0,6,-6,0,-2)
            layer.quad(0,0,-6,0,-6,6,0,2)
        break
        case 78:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
            layer.strokeWeight(1)
            layer.ellipse(0,0,8)
        break
        case 79:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
            layer.strokeWeight(1)
            regTriangle(layer,0,-4,4,4,30)
            regTriangle(layer,0,4,4,4,-30)
        break
        case 80:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
            layer.strokeWeight(1)
            layer.ellipse(-2,-4,4)
            layer.ellipse(1.5,3,5)
        break
        case 81:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
            layer.strokeWeight(1)
            layer.rect(0,0,4,2)
        break
        case 82:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
            layer.strokeWeight(1)
            layer.line(6,-6,-6,0)
            layer.line(6,-3,-6,3)
            layer.line(6,0,-6,6)
        break
        case 83:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
            layer.strokeWeight(1)
            layer.rect(0,-4.5,2)
            layer.point(0,0)
            layer.point(-1,-1)
            layer.point(-1,1)
            layer.point(1,-1)
            layer.point(1,1)
            layer.line(0,3,0,5)
            layer.line(-1,4,1,4)
        break
        case 84:
            layer.fill(160,fade)
            for(let a=0,la=7;a<la;a++){
                layer.triangle(-1,0,1,0,0,-8)
                layer.rotate(360/7)
            }
        break
        case 85:
            layer.fill(60,fade)
            layer.quad(-7,7,-7,2,7,-7,-2,7)
        break
        case 86:
            layer.stroke(60,fade)
            layer.strokeWeight(2)
            layer.arc(0,0,10,10,-90,240)
            layer.line(0,-5,0,-3)
        break
        case 87:
            layer.stroke(60,fade)
            layer.strokeWeight(2)
            layer.arc(2,-3,10,6,90,270)
            layer.arc(2,3,10,6,90,270)
        break
        case 88:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
            layer.strokeWeight(1)
            layer.ellipse(0,0,10)
            layer.ellipse(0,0,5)
            layer.line(0,-8,0,8)
            layer.line(-6,-4,6,4)
            layer.line(-6,4,6,-4)
        break
        case 89:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(-1,-1,12,16,2)
            layer.rect(1,1,12,16,2)
        break
        case 90:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
            layer.strokeWeight(2)
            layer.point(0,0)
        break
        case 91:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
            layer.strokeWeight(2)
            layer.point(0,-5)
            layer.point(0,5)
        break
        case 92:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
            layer.strokeWeight(2)
            layer.point(0,-5)
            layer.point(0,0)
            layer.point(0,5)
        break
        case 93:
            layer.noFill()
            layer.stroke(200,180,120,fade)
            layer.strokeWeight(2)
            layer.ellipse(0,0,10)
            layer.noStroke()
            layer.fill(200,180,120,fade)
            layer.rect(0,-3,2,2)
            layer.rect(0,3,2,2)
            layer.rect(-3,0,2,2)
            layer.rect(3,0,2,2)
        break
        case 94:
            layer.fill(150,175,200,fade)
			layer.triangle(-7.5,-4.5,7.5,-4.5,0,-9)
			layer.arc(0,-4.5,15,24,0,180)
            layer.fill(100,125,150,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
        break
        case 95:
            layer.fill(60,fade)
            layer.triangle(-6,-6,-6,6,6,6)
            layer.rect(0,0,4)
        break
        case 96:
            layer.fill(150,175,200,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            /*layer.rect(0,0,3,9)
            layer.rect(-3,0,2,6)
            layer.rect(3,0,2,6)
            layer.triangle(-1,-5,1,-5,0,-6)
            layer.triangle(-1,5,1,5,0,6)*/
        break
        case 97:
            layer.fill(100,255,100,fade)
            layer.arc(0,0,10,10,30,210)
            layer.fill(100,255,255,fade)
            layer.arc(0,0,10,10,-150,30)
            layer.fill(50,225,50,fade)
            layer.arc(0,0,8,8,15,195)
            layer.fill(50,225,225,fade)
            layer.arc(0,0,8,8,-165,15)
        break
        case 98:
            layer.fill(0,150,255,fade)
            layer.rotate(45)
            layer.triangle(0,-1,2,5,-2,5)
            layer.triangle(-1,0,5,2,5,-2)
            layer.triangle(0,1,-2,-5,2,-5)
            layer.triangle(1,0,-5,-2,-5,2)
        break
        case 99:
            layer.fill(200,150,25,fade)
            layer.ellipse(0,0,4)
            for(let a=0,la=8;a<la;a++){
                layer.rotate(45)
                layer.ellipse(0,3.5,2)
            }
            layer.stroke(200,150,25,fade)
            layer.noFill()
            layer.strokeWeight(1)
            layer.ellipse(0,0,11)
        break
        case 100:
            layer.fill(60,fade)
            layer.rect(-2,2,8)
            layer.rect(-2,-2,3)
            layer.rect(2,2,3)
        break
        case 101:
            layer.fill(0,fade)
            layer.rect(0,0,9,13)
            layer.fill(240,fade)
            layer.rect(0,0,8,12)
            layer.fill(0,fade)
            layer.quad(-3.5,-3,-1,-5.5,1.5,-3,-1,-0.5)
            layer.fill(255,255,100,fade)
            layer.quad(-3,-3,-1,-5,1,-3,-1,-1)
        break
        case 102:
            layer.fill(0,fade)
            layer.rect(0,0,9,13)
            layer.fill(240,fade)
            layer.rect(0,0,8,12)
            layer.fill(0,fade)
            layer.quad(-3.5,-3,-1,-5.5,1.5,-3,-1,-0.5)
            layer.fill(255,150,200,fade)
            layer.quad(-3,-3,-1,-5,1,-3,-1,-1)
        break
        case 103:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
            layer.stroke(60,fade)
            layer.strokeWeight(0.5)
            regStar(layer,0,0,12,2,2,5,5,0)
        break
        case 104:
            layer.fill(0,fade)
            layer.rect(0,0,9,13)
            layer.fill(240,fade)
            layer.rect(0,0,8,12)
            layer.fill(0,fade)
            layer.quad(-3.5,-3,-1,-5.5,1.5,-3,-1,-0.5)
            layer.quad(3.5,3,1,5.5,-1.5,3,1,0.5)
            layer.fill(255,255,100,fade)
            layer.quad(-3,-3,-1,-5,1,-3,-1,-1)
            layer.fill(255,150,200,fade)
            layer.quad(3,3,1,5,-1,3,1,1)
        break
        case 105:
            layer.fill(125,255,255,fade)
            layer.arc(0,0,15,15,-120,-60)
            layer.fill(150,0,0,fade)
            layer.arc(0,0,15,15,0,60)
            layer.fill(255,255,50,fade)
            layer.arc(0,0,15,15,120,180)
        break
        case 106:
            layer.fill(240,fade)
            layer.triangle(0,-3,-9,3,9,3)
            layer.triangle(1.5,3,-1.5,3,0,6)
            layer.triangle(-7.5,3,-4.5,3,-6,-6)
            layer.triangle(7.5,3,4.5,3,6,-6)
        break
        case 107:
            layer.noFill()
            layer.stroke(50,fade)
            layer.strokeWeight(1)
            layer.bezier(-5,0,-3,-3.5,3,-3.5,5,0)
            layer.bezier(-5,0,-3,3.5,3,3.5,5,0)
            layer.strokeWeight(3)
            layer.point(0,0)
        break
        case 108:
            layer.fill(60,fade)
            layer.rect(0,0,6,2)
            layer.rect(0,-3,10,2)
            layer.rect(0,3,10,2)
            layer.rect(0,-6,6,2)
            layer.rect(0,6,6,2)
        break
        case 109:
            layer.fill(255,50,50,fade)
            layer.triangle(2,-6,3,-1.5,1,-1.5)
            layer.quad(4,3,0,3,0.8,-0.6,3.2,-0.6)
            layer.quad(-4.5,0,-3,-1.5,-1.5,0,-3,1.5)
        break
        case 110:
            layer.fill(100,255,100,fade)
            layer.quad(0,1,-1,-3,0,-7,1,-3)
            layer.fill(255,255,100,fade)
            layer.quad(0,6,-2,4,0,2,2,4)
        break
        case 111:
            layer.fill(120,fade)
            layer.rect(-5,0,2,16)
            layer.rect(-2,0,2,16)
            layer.rect(0,-7,11,2)
            layer.rect(0,7,11,2)
        break
        case 112:
            layer.fill(120,fade)
            layer.rect(-6,0,2,14)
            layer.rect(-3,0,2,14)
            layer.rect(6,0,2,14)
            layer.rect(0,6,14,2)
        break
        case 113:
            layer.fill(0,50,150,fade)
            regTriangle(layer,0,-3,3,3,0)
            regTriangle(layer,-1.5*constants.sqrt3,1.5,3,3,0)
            regTriangle(layer,1.5*constants.sqrt3,1.5,3,3,0)
            layer.fill(0,100,150,fade)
            regTriangle(layer,0,3,3,3,60)
            regTriangle(layer,-1.5*constants.sqrt3,-1.5,3,3,60)
            regTriangle(layer,1.5*constants.sqrt3,-1.5,3,3,60)
        break
        case 114:
            for(let a=0,la=5;a<la;a++){
                layer.fill([255,0,255,0,50][a],[0,150,255,100,0][a],[0,0,100,200,100][a],fade)
                layer.triangle(0,0,6*lsin(a*72-36),6*lcos(a*72-36),6*lsin(a*72+36),6*lcos(a*72+36))
            }
        break
        case 115:
            layer.fill(225,fade)
            layer.rect(0,0,10,10,2)
            layer.fill(40,fade)
            layer.ellipse(0,0,3,3)
        break
        case 116:
            layer.stroke(80,fade)
            layer.strokeWeight(3)
            regPoly(layer,0,0,8,16,16,22.5)
            layer.strokeWeight(1.5)
            layer.line(-6,-6,6,6)
            layer.line(-6,6,6,-6)
        break
        case 117:
            layer.fill(100,0,100,fade)
            regStar(layer,0,0,5,2,2,6,6,0)
            layer.fill(50,0,50,fade)
            regStar(layer,0,0,5,2,2,6,6,36)
        break
        case 118:
            layer.stroke(0,fade)
            layer.strokeWeight(2.5)
            layer.noFill()
            layer.ellipse(0,0,30,30)
            layer.strokeWeight(1.5)
            layer.ellipse(0,4,20,10)
            layer.arc(0,4,20,2,0,180)
            layer.line(-3,2,-3,1)
            layer.line(3,2,3,1)
            layer.strokeWeight(5)
            layer.point(-6,-5)
            layer.point(6,-5)
        break
        case 119:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(-2,-2,12,16,2)
            layer.rect(0,0,12,16,2)
            layer.rect(2,2,12,16,2)
            layer.strokeWeight(1)
            layer.ellipse(-2,-4,4)
            layer.ellipse(1.5,3,5)
        break
        case 120:
            layer.fill(120,fade)
            layer.rect(0,0,6,1)
            layer.ellipse(0,-2.5,2)
            layer.ellipse(0,2.5,2)
        break
        case 121:
            layer.fill(60,fade)
            layer.ellipse(0,0,8)
            layer.triangle(-2,0,2,0,0,10)
            layer.triangle(0,-2,0,2,-10,0)
        break
        case 122:
            layer.fill(120,fade)
            layer.rect(-4,0,3,11)
            layer.rect(4,0,3,11)
            layer.rect(0,-4,11,3)
            layer.fill(160,fade)
            layer.rect(-4,0,1,9)
            layer.rect(4,0,1,9)
            layer.rect(0,-4,9,1)
        break
        case 123:
            layer.stroke(150,0,200,fade)
            layer.strokeWeight(1)
            regPoly(layer,0,0,6,8,8,30)
            layer.line(-20/3,-4/3*constants.sqrt3,20/3,-4/3*constants.sqrt3)
            layer.line(-20/3,4/3*constants.sqrt3,20/3,4/3*constants.sqrt3)
        break
        case 124:
            layer.stroke(0,240,120,fade)
            layer.strokeWeight(1)
            layer.arc(0,0,8,10,-90,90)
            layer.line(0,-5,-3,-5)
            layer.line(0,5,-4,5)
            layer.line(0,-5,-2,5)
            layer.line(-1.5,-5,-3.5,5)
        break
        case 125:
            layer.stroke(240,120,0,fade)
            layer.strokeWeight(1)
            layer.arc(0,0,8,10,-90,90)
            layer.line(0,-5,-3,-5)
            layer.line(0,5,-4,5)
            layer.line(0,-5,-2,5)
            layer.line(-1.5,-5,-3.5,5)
        break
        case 126:
            layer.stroke(120,0,240,fade)
            layer.strokeWeight(1)
            layer.arc(0,0,8,10,-90,90)
            layer.line(0,-5,-3,-5)
            layer.line(0,5,-4,5)
            layer.line(0,-5,-2,5)
            layer.line(-1.5,-5,-3.5,5)
        break
        case 127:
            layer.stroke(0,120,240,fade)
            layer.strokeWeight(1)
            layer.line(0,-5,-2,5)
            layer.line(-1.5,-5,-3.5,5)
            layer.line(4,-5,-2,-5)
            layer.line(3,0,-1,0)
            layer.line(2,5,-4,5)
        break
        case 128:
            layer.fill(200,255,255,fade)
            layer.quad(-8,0,0,-10,8,0,0,10)
            layer.fill(225,255,255,fade)
            layer.quad(-6.4,0,0,-8,6.4,0,0,8)
            layer.fill(125,fade)
            layer.rect(-3.2,0,9.6,3.2)
            layer.triangle(1.6,-4.8,1.6,4.8,8,0)
        break
        case 129:
            layer.fill(125,255,255,fade)
            layer.rect(0,0,9,9)
            layer.fill(175,255,255,fade)
            layer.rect(0,0,6,6)
            layer.fill(225,255,255,fade)
            layer.rect(0,0,3,3)
        break
        case 130:
            layer.fill(255,255,50,fade)
            layer.beginShape()
            layer.vertex(0.5,-10)
            layer.vertex(-4,1.5)
            layer.vertex(0.5,1.5)
            layer.vertex(-0.5,10)
            layer.vertex(4,-1.5)
            layer.vertex(-0.5,-1.5)
            layer.endShape()
        break
        case 131:
            layer.fill(40,fade)
            layer.quad(-8.8,0,0,-10.8,8.8,0,0,10.8)
            layer.fill(200,255,255,fade)
            layer.quad(-8,0,0,-10,8,0,0,10)
            layer.fill(225,255,255,fade)
            layer.quad(-6.4,0,0,-8,6.4,0,0,8)
        break
        case 132:
            layer.fill(125,fade)
            layer.stroke(100,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,4.5,6,1)
            layer.noFill()
            layer.stroke(200,0,0,fade)
            layer.strokeWeight(1.5)
            layer.ellipse(0,0,10)
            layer.line(-3.5,-3.5,3.5,3.5)
            layer.stroke(255,255,100)
            layer.line(5,-5,-5,5)
        break
        case 133:
            for(let a=0,la=6;a<la;a++){
                layer.fill([255,255,255,0,0,150][a],[0,150,255,255,150,0][a],[0,0,0,50,255,200][a],fade)
                layer.quad(0,0,2*lsin(a*60-30),2*lcos(a*60-30),8*lsin(a*60),8*lcos(a*60),2*lsin(a*60+30),2*lcos(a*60+30))
            }
        break
        case 134:
            layer.fill(40,fade)
            regPolyBroken(layer,0,-1,8,2,2,-11.25)
            regPolyBroken(layer,-4,1,8,2,2,-11.25)
            regPolyBroken(layer,4,1,8,2,2,-11.25)
        break
        case 135:
            layer.fill(60,fade)
            layer.rect(0,2,20,2)
            /*layer.rect(-9,-1,2,4)
            layer.rect(9,-1,2,4)*/
            layer.rect(-9,0,2,6)
            layer.rect(9,0,2,6)
            layer.fill(120,fade)
            layer.rect(-3,-1,2,4)
            layer.rect(3,-1,2,4)
        break
        case 136:
            layer.fill(150,fade)
            layer.ellipse(0,2,6)
            layer.ellipse(sin(120)*2,cos(120)*2,6)
            layer.ellipse(-sin(120)*2,cos(120)*2,6)
            layer.fill(225,fade)
            layer.ellipse(0,2,5,5)
            layer.ellipse(sin(120)*2,cos(120)*2,5,5)
            layer.ellipse(-sin(120)*2,cos(120)*2,5,5)
            for(let a=0,la=6;a<la;a++){
                layer.triangle(-1.5,6-a%2,1.5,6-a%2,0,8.25-a%2)
                layer.rotate(60)
            }
        break
        case 137:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            for(let a=0,la=6;a<la;a++){
                layer.triangle(-1.5,8,1.5,8,0,10.25)
                layer.rotate(60)
            }
            layer.stroke(100,0,0,fade)
            layer.strokeWeight(0.875)
            layer.noFill()
            layer.ellipse(0,0,14,14)
            layer.line(-3.5*constants.sqrt2,3.5*constants.sqrt2,3.5*constants.sqrt2,-3.5*constants.sqrt2)
        break
        case 138:
            layer.fill(200,255,255,fade)
            layer.ellipse(0,0,11)
            layer.fill(150,fade)
            layer.triangle(0,0,-6,0,0,-6)
            layer.triangle(0,0,6,0,0,6)
            layer.fill(125,fade)
            layer.triangle(0,0,-6,0,0,6)
            layer.triangle(0,0,6,0,0,-6)
        break
        case 139:
            layer.fill(100,255,255,fade)
            layer.triangle(-4,-5,4,-5,0,-15)
            layer.fill(200,255,255,fade)
            layer.quad(-8,0,0,-10,8,0,0,10)
            layer.fill(225,255,255,fade)
            layer.quad(-6.4,0,0,-8,6.4,0,0,8)
        break
        case 140:
            layer.fill(100,255,255,fade)
            layer.triangle(-4,5,4,5,0,15)
            layer.fill(200,255,255,fade)
            layer.quad(-8,0,0,-10,8,0,0,10)
            layer.fill(225,255,255,fade)
            layer.quad(-6.4,0,0,-8,6.4,0,0,8)
        break
        case 141:
            layer.fill(40,fade)
            layer.rect(-4,-2,12,2)
            layer.rect(4,2,12,2)
            layer.triangle(2,-8,2,-1,10,-1)
            layer.triangle(-2,8,-2,1,-10,1)
        break
        case 142:
            layer.fill(40,fade)
            layer.rect(0,4,4,12)
            layer.triangle(-6,-2,6,-2,0,-10)
            layer.triangle(-2.5,2,-2.5,6,-6,4)
            layer.triangle(2.5,2,2.5,6,6,4)
        break
        case 143:
            layer.fill(255,240,225,fade)
            layer.ellipse(0,0,5,5)
            layer.rect(0,-2.5,1.5,4)
            layer.rect(0,2.5,1.5,4)
            layer.rect(-2.5,0,4,1.5)
            layer.rect(2.5,0,4,1.5)
            layer.noFill()
            layer.stroke(255,240,225,fade)
            layer.strokeWeight(1)
            layer.ellipse(0,0,12,12)
        break
        case 144:
            layer.stroke(255,0,0,fade)
            layer.strokeWeight(1)
            regPoly(layer,0,0,8,6,6,22.5)
            layer.line(3.5,-3.5,-3.5,3.5)
        break
        case 145:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.triangle(0,3.5,-1,5.5,1,5.5)
            layer.triangle(0,6,-1,8,1,8)
            layer.triangle(0,8.5,-1,10.5,1,10.5)
        break
        case 146:
            layer.fill(150,175,200,fade)
            layer.triangle(0,-6,-3,3,3,3)
            layer.triangle(0,3.5,-1,5.5,1,5.5)
            layer.triangle(0,6,-1,8,1,8)
            layer.triangle(0,8.5,-1,10.5,1,10.5)
        break
        case 147:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
            layer.strokeWeight(1)
            layer.line(-6,-6,-2,-6)
            layer.line(-6,-4,3,-4)
            layer.line(6,-2,5,-2)
            layer.line(-6,0,-4,0)
            layer.line(6,2,-4,2)
            layer.line(6,4,-1,4)
            layer.line(-6,6,-1,6)
        break
        case 148:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.fill(150,0,0,fade)
            regStar(layer,0,0,8,6,6,3.6,3.6,0)
        break
        case 149:
            layer.fill(150,0,0,fade)
            layer.ellipse(0,0,15)
            layer.fill(255,50,50,fade)
            layer.triangle(0,-12,-6,6,6,6)
        break
        case 150:
            layer.stroke(80,fade)
            layer.strokeWeight(2)
            layer.rect(0,0,16)
            layer.line(-2,-8,-8,-4)
            layer.line(4,8,8,4)
            layer.line(0,16,0,24)
            layer.line(-8*constants.sqrt2,8*constants.sqrt2,-12*constants.sqrt2,12*constants.sqrt2)
            layer.line(8*constants.sqrt2,8*constants.sqrt2,12*constants.sqrt2,12*constants.sqrt2)
        break
        case 151:
            layer.fill(225,fade)
            layer.ellipse(0,0,8)
            layer.rotate(-22.5)
            for(let a=0,la=8;a<la;a++){
                layer.triangle(-1,3,1,3,0,8)
                layer.rotate(45)
            }
            layer.rotate(22.5)
        break
        case 152:
            layer.noFill()
            layer.stroke(80,fade)
            layer.strokeWeight(1)
            layer.rect(0,0,10,3)
            layer.rect(0,-5,10,3)
            layer.rect(0,5,10,3)
        break
        case 153:
            layer.fill(150,175,200,fade)
			layer.triangle(-5,-3,5,-3,0,-6)
			layer.arc(0,-3,10,16,0,180)
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
        break
        case 154:
            layer.fill(25,75,250,fade)
            layer.quad(0,-3,-3,0,0,3,3,0)
            layer.triangle(-1,-6,6,1,6,-6)
            layer.triangle(1,6,-6,-1,-6,6)
        break
        case 155:
            layer.fill(200,255,255,fade)
            layer.quad(-8,0,0,-10,8,0,0,10)
            layer.ellipse(10,6,4)
            layer.ellipse(16,6,4)
            layer.ellipse(22,6,4)
            layer.fill(225,255,255,fade)
            layer.quad(-6.4,0,0,-8,6.4,0,0,8)
            layer.ellipse(10,6,2)
            layer.ellipse(16,6,2)
            layer.ellipse(22,6,2)
        break
        case 156:
            layer.fill(220,20,20,fade)
            layer.quad(-6,3,6,-3,6,-6,-6,0)
            layer.fill(20,20,220,fade)
            layer.quad(-6,3,6,-3,6,0,-6,6)
            layer.noFill()
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
        break
        case 157:
            layer.fill(255,50,50,fade)
            layer.triangle(0,-6,-2,3,2,3)
            layer.triangle(-5,-6,-7,3,-3,3)
            layer.triangle(5,-6,7,3,3,3)
        break
        case 158:
            layer.fill(150,25,200,fade)
            layer.ellipse(0,0,10)
            layer.fill(125,25,175,fade)
            layer.ellipse(0,0,9)
            layer.fill(100,25,150,fade)
            layer.ellipse(0,0,8)
            layer.noFill()
            layer.stroke(200,150,225,fade)
            layer.strokeJoin(ROUND)
            layer.strokeWeight(0.5)
            regPolyStellate(layer,0,0,5,2,4,4,15)
            for(let a=0,la=5;a<la;a++){
                layer.arc(0,0,8,8,30+a*72,60+a*72)
            }
            layer.strokeJoin(MITER)
            layer.strokeWeight(1.5)
            for(let a=0,la=5;a<la;a++){
                layer.point(lsin(15+a*72)*4,lcos(15+a*72)*4)
            }
        break
        case 159:
            layer.fill(225,75,75,fade)
            regTriangle(layer,-5,0,4,4,0)
            layer.fill(225,75,225,fade)
            regTriangle(layer,0,-5,4,4,30)
            layer.fill(225,150,75,fade)
            regTriangle(layer,5,0,4,4,60)
            layer.fill(225,225,75,fade)
            regTriangle(layer,0,5,4,4,90)
        break
        case 160:
            layer.fill(125,fade)
            layer.rect(-3.2,0,9.6,3.2)
            layer.triangle(1.6,-4.8,1.6,4.8,8,0)
        break
        case 161:
            layer.fill(150,175,200,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.quad(-4.5,0,-3,-1.5,-1.5,0,-3,1.5)
        break
        case 162:
            for(let a=0,la=6;a<la;a++){
                layer.rotate(a==3?90:45)
                layer.fill(100,200,225,fade)
                layer.quad(0,3,-1,5,0,8,1,5)
            }
        break
        case 163:
            layer.stroke(100,50,100,fade)
            layer.strokeWeight(0.5)
            for(let a=0,la=10;a<la;a++){
                layer.line(lsin(a*36)*3,lcos(a*36)*3,lsin(a*36)*8,lcos(a*36)*8)
                layer.line(lsin(a*36)*7+lcos(a*36)*1.5,lcos(a*36)*7-lsin(a*36)*1.5,lsin(a*36)*7-lcos(a*36)*1.5,lcos(a*36)*7+lsin(a*36)*1.5)
            }
        break
        case 164:
            //layer.stroke(227,128,43,fade*0.5)
            layer.stroke(227,128,43,fade)
            //layer.strokeWeight(1.5)
            layer.strokeWeight(2)
            for(let a=0,la=12;a<la;a++){
                layer.line(lsin(a/la*360)*8,lcos(a/la*360)*8,lsin(a/la*360)*16,lcos(a/la*360)*16)
            }
            //layer.stroke(255,206,121,fade*0.5)
            layer.stroke(255,206,121,fade)
            //layer.strokeWeight(1)
            layer.strokeWeight(1.2)
            for(let a=0,la=12;a<la;a++){
                layer.line(lsin(a/la*360)*8,lcos(a/la*360)*8,lsin(a/la*360)*16,lcos(a/la*360)*16)
            }
            //layer.stroke(255,236,200,fade*0.5)
            layer.stroke(255,236,200,fade)
            //layer.strokeWeight(0.5)
            layer.strokeWeight(0.4)
            for(let a=0,la=12;a<la;a++){
                layer.line(lsin(a/la*360)*8,lcos(a/la*360)*8,lsin(a/la*360)*16,lcos(a/la*360)*16)
            }
        break
        case 165:
            layer.fill(255,50,50,fade)
            layer.triangle(-5,-4,-5,-0.5,6,-2.25)
            layer.triangle(5,4,5,-0.5,-6,2.25)
            layer.quad(-9,0,-8,-1,-7,0,-8,1)
            layer.quad(-9,2,-8,1,-7,2,-8,3)
            layer.quad(-9,-2,-8,-1,-7,-2,-8,-3)
        break
        case 166:
            layer.fill(255,50,50,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.quad(-4.5,0,3,-1.5,1.5,0,-3,-1.5)
        break
        case 167:
            layer.fill(150,175,200,fade)
            layer.triangle(2,6,4,-3,0,-3)
            layer.quad(-4.5,0,3,-1.5,1.5,0,-3,-1.5)
        break
        case 168:
            layer.fill(255,125,0,fade)
            layer.quad(0,0,-2,-4,0,-6,2,-4)
            layer.quad(0,0,-4,-2,-6,0,-4,2)
            layer.quad(0,0,2,4,0,6,-2,4)
            layer.quad(0,0,4,2,6,0,4,-2)
        break
        case 169:
            layer.stroke(0,fade)
            layer.strokeWeight(3)
            layer.noFill()
            layer.ellipse(0,0,30,30)
            layer.strokeWeight(6)
            layer.point(-6,0)
            layer.point(6,0)
            layer.strokeWeight(2)
            layer.arc(-6,0,10,10,-180,-90)
            layer.arc(6,0,10,10,-90,0)
        break
        case 170:
            layer.fill(255,225,75,fade)
            layer.triangle(-2,-4,2,-4,0,8)
            layer.rect(-4,0,3,3)
        break
        case 171:
            layer.fill(75,fade)
            layer.triangle(-14,0,-10,0,-12,2)
            layer.triangle(14,0,10,0,12,-2)
            layer.stroke(75,fade)
            layer.noFill()
            layer.strokeWeight(2)
            layer.strokeCap(SQUARE)
            layer.arc(0,0,24,24,-180,-45)
            layer.arc(0,0,24,24,0,135)
            layer.strokeCap(ROUND)
        break
        case 172:
            layer.fill(150,fade)
            layer.ellipse(0,2,6)
            layer.ellipse(sin(120)*2,cos(120)*2,6)
            layer.ellipse(-sin(120)*2,cos(120)*2,6)
            layer.fill(225,fade)
            layer.ellipse(0,2,5,5)
            layer.ellipse(sin(120)*2,cos(120)*2,5,5)
            layer.ellipse(-sin(120)*2,cos(120)*2,5,5)
        break
        case 173:
            layer.rotate(15)
            for(let a=0,la=6;a<la;a++){
                layer.fill(a%3*100,125+a%3*50,250)
                layer.rotate(60)
                layer.quad(0,3,0,0,sin(60)*3,cos(60)*3,sin(30)*7.5,cos(30)*7.5)
            }
        break
        case 174:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(-2,-2,12,16,2)
            layer.rect(0,0,12,16,2)
            layer.rect(2,2,12,16,2)
        break
        case 175:
            layer.stroke(255,50,50,fade)
            layer.strokeWeight(2)
            layer.line(-8,-4,0,6)
            layer.line(8,-4,0,6)
        break
        case 176:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(-2,-2,12,16,2)
            layer.rect(0,0,12,16,2)
            layer.rect(2,2,12,16,2)
            layer.strokeWeight(1)
            layer.rect(0,-4.5,2)
            layer.point(0,0)
            layer.point(-1,-1)
            layer.point(-1,1)
            layer.point(1,-1)
            layer.point(1,1)
            layer.line(0,3,0,5)
            layer.line(-1,4,1,4)
        break
        case 177:
            for(let a=0,la=4;a<la;a++){
                layer.fill(a*50,0,a*50,fade)
                regStar(layer,0,0,8,7.5-a*1.25,7.5-a*1.25,4.5-a*0.75,4.5-a*0.75,0)
            }
            layer.fill(220,fade)
            layer.ellipse(0,0,6)
            layer.fill(0,fade)
            layer.ellipse(-1.5,-0.5,1.5)
            layer.ellipse(1.5,-0.5,1.5)
        break
        case 178:
            layer.fill(150,175,200,fade)
            layer.triangle(-6,0,-10,6,-2,6)
            layer.triangle(6,0,10,6,2,6)
            layer.triangle(-6,0,-10,-6,-2,-6)
            layer.triangle(6,0,10,-6,2,-6)
        break
        case 179:
            layer.fill(150,0,200,fade)
            layer.quad(-2,-4,0,-2,2,-4,0,-6)
            layer.quad(-2,4,0,2,2,4,0,6)
            layer.fill(0,100,200,fade)
            layer.triangle(2,0,-2,4,-2,-4)
        break
        case 180:
            layer.fill(0,fade)
            layer.rect(0,0,13,9)
            layer.fill(200,fade)
            layer.rect(0,0,12,8)
            layer.fill(80,fade)
            layer.beginShape()
            layer.vertex(-6,-4)
            layer.vertex(-6,-3)
            layer.vertex(5,4)
            layer.vertex(6,4)
            layer.vertex(6,3)
            layer.vertex(-5,-4)
            layer.endShape()
            layer.beginShape()
            layer.vertex(6,-4)
            layer.vertex(6,-3)
            layer.vertex(-5,4)
            layer.vertex(-6,4)
            layer.vertex(-6,3)
            layer.vertex(5,-4)
            layer.endShape()
        break
        case 181:
            layer.noFill()
            layer.stroke(255,255,200,fade)
            layer.strokeWeight(1)
            regStar(layer,0,0,4,5,5,2,2,0)
            layer.noStroke()
            if(variants.mtg){
                displayMtgManaSymbol(layer,0,0,0,0,0.3,fade,-1,[])
            }else{
                layer.fill(200,255,255,fade)
                layer.quad(-3.2,0,0,-4,3.2,0,0,4)
            }
        break
        case 182:
            layer.fill(75,150,75,fade)
            layer.rect(0,3.5,4,13)
            layer.triangle(-6,-2,6,-2,0,-10)
        break
        case 183:
            layer.fill(30,30,35,fade)
            layer.stroke(30,30,35,fade)
            layer.strokeWeight(2)
            layer.line(-15,2,15,2)
            layer.quad(-11,2,11,2,8,-4,-8,-4)
            layer.fill(200,25,0,fade)
            layer.noStroke()
            layer.arc(-2,3,7,7,-180,0)
            layer.ellipse(3,0,3)
            layer.ellipse(-0.5,-2.5,2.5)
        break
        case 184:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(-1,-1,12,16,2)
            layer.rect(1,1,12,16,2)
            layer.strokeWeight(1)
            layer.ellipse(-2,-4,4)
            layer.ellipse(1.5,3,5)
        break
        case 185:
            layer.stroke(120,200,240,fade)
            layer.strokeJoin(ROUND)
            layer.strokeWeight(1.5)
            regPoly(layer,3.75*constants.sqrt3,-6.75,6,3,3,0)
            regPoly(layer,0.75*constants.sqrt3,-6.75,6,3,3,0)
            regPoly(layer,-2.25*constants.sqrt3,-6.75,6,3,3,0)
            regPoly(layer,-5.25*constants.sqrt3,-6.75,6,3,3,0)
            regPoly(layer,-3.75*constants.sqrt3,-2.25,6,3,3,0)
            regPoly(layer,-0.75*constants.sqrt3,-2.25,6,3,3,0)
            regPoly(layer,2.25*constants.sqrt3,-2.25,6,3,3,0)
            regPoly(layer,5.25*constants.sqrt3,-2.25,6,3,3,0)
            regPoly(layer,3.75*constants.sqrt3,2.25,6,3,3,0)
            regPoly(layer,0.75*constants.sqrt3,2.25,6,3,3,0)
            regPoly(layer,-2.25*constants.sqrt3,2.25,6,3,3,0)
            regPoly(layer,-5.25*constants.sqrt3,2.25,6,3,3,0)
            regPoly(layer,-3.75*constants.sqrt3,6.75,6,3,3,0)
            regPoly(layer,-0.75*constants.sqrt3,6.75,6,3,3,0)
            regPoly(layer,2.25*constants.sqrt3,6.75,6,3,3,0)
            regPoly(layer,5.25*constants.sqrt3,6.75,6,3,3,0)
            layer.strokeJoin(MITER)
            /*layer.strokeWeight(1.5)
            regPoly(layer,-6.75,3.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,-6.75,0.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,-6.75,-2.25*constants.sqrt3,6,3,3,30)
            regPoly(layer,-6.75,-5.25*constants.sqrt3,6,3,3,30)
            regPoly(layer,-2.25,-3.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,-2.25,-0.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,-2.25,2.25*constants.sqrt3,6,3,3,30)
            regPoly(layer,-2.25,5.25*constants.sqrt3,6,3,3,30)
            regPoly(layer,2.25,3.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,2.25,0.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,2.25,-2.25*constants.sqrt3,6,3,3,30)
            regPoly(layer,2.25,-5.25*constants.sqrt3,6,3,3,30)
            regPoly(layer,6.75,-3.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,6.75,-0.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,6.75,2.25*constants.sqrt3,6,3,3,30)
            regPoly(layer,6.75,5.25*constants.sqrt3,6,3,3,30)*/
            /*layer.strokeWeight(1.5)
            regPoly(layer,0,0,6,3,3,30)
            regPoly(layer,-9,0,6,3,3,30)
            regPoly(layer,9,0,6,3,3,30)
            regPoly(layer,0,-3*constants.sqrt3,6,3,3,30)
            regPoly(layer,0,3*constants.sqrt3,6,3,3,30)
            regPoly(layer,-9,-3*constants.sqrt3,6,3,3,30)
            regPoly(layer,-9,3*constants.sqrt3,6,3,3,30)
            regPoly(layer,9,-3*constants.sqrt3,6,3,3,30)
            regPoly(layer,9,3*constants.sqrt3,6,3,3,30)
            regPoly(layer,-4.5,-1.5*constants.sqrt3,6,3,3,30)
            regPoly(layer,-4.5,1.5*constants.sqrt3,6,3,3,30)
            regPoly(layer,4.5,-1.5*constants.sqrt3,6,3,3,30)
            regPoly(layer,4.5,1.5*constants.sqrt3,6,3,3,30)
            regPoly(layer,-4.5,-4.5*constants.sqrt3,6,3,3,30)
            regPoly(layer,-4.5,4.5*constants.sqrt3,6,3,3,30)
            regPoly(layer,4.5,-4.5*constants.sqrt3,6,3,3,30)
            regPoly(layer,4.5,4.5*constants.sqrt3,6,3,3,30)*/
        break
        case 186:
            layer.stroke(40,fade)
            layer.strokeJoin(ROUND)
            //layer.strokeWeight(1.5)
            layer.scale(0.9)
            layer.strokeWeight(1.65)
            regPoly(layer,3.75*constants.sqrt3,-6.75,6,3,3,0)
            regPoly(layer,0.75*constants.sqrt3,-6.75,6,3,3,0)
            regPoly(layer,-2.25*constants.sqrt3,-6.75,6,3,3,0)
            regPoly(layer,-5.25*constants.sqrt3,-6.75,6,3,3,0)
            regPoly(layer,-3.75*constants.sqrt3,-2.25,6,3,3,0)
            regPoly(layer,-0.75*constants.sqrt3,-2.25,6,3,3,0)
            regPoly(layer,2.25*constants.sqrt3,-2.25,6,3,3,0)
            regPoly(layer,5.25*constants.sqrt3,-2.25,6,3,3,0)
            regPoly(layer,3.75*constants.sqrt3,2.25,6,3,3,0)
            regPoly(layer,0.75*constants.sqrt3,2.25,6,3,3,0)
            regPoly(layer,-2.25*constants.sqrt3,2.25,6,3,3,0)
            regPoly(layer,-5.25*constants.sqrt3,2.25,6,3,3,0)
            regPoly(layer,-3.75*constants.sqrt3,6.75,6,3,3,0)
            regPoly(layer,-0.75*constants.sqrt3,6.75,6,3,3,0)
            regPoly(layer,2.25*constants.sqrt3,6.75,6,3,3,0)
            regPoly(layer,5.25*constants.sqrt3,6.75,6,3,3,0)
            layer.strokeJoin(MITER)
            /*layer.strokeWeight(1.5)
            regPoly(layer,-6.75,3.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,-6.75,0.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,-6.75,-2.25*constants.sqrt3,6,3,3,30)
            regPoly(layer,-6.75,-5.25*constants.sqrt3,6,3,3,30)
            regPoly(layer,-2.25,-3.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,-2.25,-0.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,-2.25,2.25*constants.sqrt3,6,3,3,30)
            regPoly(layer,-2.25,5.25*constants.sqrt3,6,3,3,30)
            regPoly(layer,2.25,3.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,2.25,0.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,2.25,-2.25*constants.sqrt3,6,3,3,30)
            regPoly(layer,2.25,-5.25*constants.sqrt3,6,3,3,30)
            regPoly(layer,6.75,-3.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,6.75,-0.75*constants.sqrt3,6,3,3,30)
            regPoly(layer,6.75,2.25*constants.sqrt3,6,3,3,30)
            regPoly(layer,6.75,5.25*constants.sqrt3,6,3,3,30)*/
            /*layer.strokeWeight(1.5)
            regPoly(layer,0,0,6,3,3,30)
            regPoly(layer,-9,0,6,3,3,30)
            regPoly(layer,9,0,6,3,3,30)
            regPoly(layer,0,-3*constants.sqrt3,6,3,3,30)
            regPoly(layer,0,3*constants.sqrt3,6,3,3,30)
            regPoly(layer,-9,-3*constants.sqrt3,6,3,3,30)
            regPoly(layer,-9,3*constants.sqrt3,6,3,3,30)
            regPoly(layer,9,-3*constants.sqrt3,6,3,3,30)
            regPoly(layer,9,3*constants.sqrt3,6,3,3,30)
            regPoly(layer,-4.5,-1.5*constants.sqrt3,6,3,3,30)
            regPoly(layer,-4.5,1.5*constants.sqrt3,6,3,3,30)
            regPoly(layer,4.5,-1.5*constants.sqrt3,6,3,3,30)
            regPoly(layer,4.5,1.5*constants.sqrt3,6,3,3,30)
            regPoly(layer,-4.5,-4.5*constants.sqrt3,6,3,3,30)
            regPoly(layer,-4.5,4.5*constants.sqrt3,6,3,3,30)
            regPoly(layer,4.5,-4.5*constants.sqrt3,6,3,3,30)
            regPoly(layer,4.5,4.5*constants.sqrt3,6,3,3,30)*/
        break
        case 187:
            //layer.stroke(240,160,200,fade)
            layer.stroke(220,240,240,fade)
            layer.strokeJoin(ROUND)
            layer.strokeWeight(1.5)
            for(let a=0,la=9;a<la;a++){
                layer.rotate(360/la)
                pentagon(layer,0,0,-3,-9,-1,-12,1,-12,3,-9)
            }
            layer.strokeJoin(MITER)
        break
        case 188:
            layer.stroke(60,fade)
            layer.strokeJoin(ROUND)
            layer.strokeWeight(1.5)
            for(let a=0,la=5;a<la;a++){
                layer.rotate(360/la)
                hexagon(layer,-7,-10,0,-12,7,-10,2.25,-6,0,-7,-2.25,-6)
                //layer.line(0,-7,-2.8,-11.2)
                //layer.line(0,-7,2.8,-11.2)
            }
            layer.strokeJoin(MITER)
        break
        case 189:
            layer.stroke(120,200,240,fade)
            layer.strokeJoin(ROUND)
            layer.strokeWeight(1.5)
            regPoly(layer,0,0,6,10.8,10.8,0)
            layer.line(5.4*constants.sqrt3,-1.35,0,-6.75)
            layer.line(3.6*constants.sqrt3,0.9,1.8*constants.sqrt3,-0.9)
            layer.strokeJoin(MITER)
        break
        case 190:
            layer.stroke(50,fade)
            layer.strokeJoin(ROUND)
            layer.strokeWeight(1.5)
            /*for(let a=0,la=6;a<la;a++){
                layer.stroke(35+a*13,fade)
                for(let b=0,lb=13-a*2;b<lb;b++){
                    let dir=b/lb*360+a*13+9
                    layer.line(0,0,(12-a*2)*lsin(dir),(12-a*2)*lcos(dir))
                }
            }*/
            for(let a=0,la=2;a<la;a++){
                for(let b=0,lb=11;b<lb;b++){
                    let dir=b/lb*360+a*19+9
                    layer.line(0,0,(12-a*2)*lsin(dir),(12-a*2)*lcos(dir))
                }
            }
            layer.strokeJoin(MITER)
        break
        case 191:
            layer.stroke(160,120,40,fade)
            layer.strokeJoin(ROUND)
            layer.strokeWeight(1.5)
            regTriangle(layer,0,0,4.5,4.5,60)
            regTriangle(layer,0,-9,4.5,4.5,0)
            regTriangle(layer,-4.5*constants.sqrt3,4.5,4.5,4.5,0)
            regTriangle(layer,4.5*constants.sqrt3,4.5,4.5,4.5,0)
            for(let a=0,la=3;a<la;a++){
                layer.line(0,2.5,0,5)
                layer.line(-2.5,5+1.25*constants.sqrt3,0,5)
                layer.line(2.5,5+1.25*constants.sqrt3,0,5)
                layer.rotate(360/la)
            }
        break
        case 192:
            //layer.stroke(240,160,200,fade)
            layer.stroke(240,120,200,fade)
            layer.strokeJoin(ROUND)
            layer.strokeWeight(1.5)
            layer.noFill()
            for(let a=0,la=3;a<la;a++){
                layer.line(0,0,0,11)
                layer.arc(0,0,22,22,90,180)
                layer.arc(0,0,16,16,90,150)
                layer.arc(0,0,10,10,90,120)
                layer.rotate(360/la)
            }
        break
        case 193:
            layer.stroke(240,240,240,fade)
            layer.strokeJoin(ROUND)
            layer.strokeWeight(1.5)
            layer.noFill()
            regPoly(layer,0,0,10,12,12,0)
            let tick193=7.5
            for(let a=0,la=5;a<la;a++){
                layer.line(0,tick193,0,12)
                layer.line(0,tick193,lsin(72)*tick193,lcos(72)*tick193)
                layer.line(0,tick193,-lsin(36)*12,lcos(36)*12)
                layer.line(0,tick193,lsin(36)*12,lcos(36)*12)
                layer.rotate(360/la)
            }
        break
        case 194:
            layer.strokeJoin(ROUND)
            layer.strokeWeight(1.5)
            layer.noFill()
            for(let a=0,la=6;a<la;a++){
                layer.stroke([255,255,255,0,0,150][a],[0,150,255,255,150,0][a],[0,0,0,50,255,200][a],fade)
                layer.quad(0,-1.5,-2,-5,0,-13.5,2,-5)
                layer.rotate(360/la)
            }
        break
        case 195:
            layer.stroke(240,240,240,fade)
            layer.strokeJoin(ROUND)
            layer.strokeWeight(1.5)
            layer.noFill()
            let tick195=[10.8,6]
            layer.line(0,-tick195[1],lsin(-36)*tick195[0],tick195[1])
            layer.line(0,-tick195[1],lsin(36)*tick195[0],tick195[1])
            layer.line(lsin(-72)*tick195[0],-tick195[1],lsin(-36)*tick195[0],tick195[1])
            layer.line(lsin(72)*tick195[0],-tick195[1],lsin(36)*tick195[0],tick195[1])
            /*layer.line(lsin(-18)*tick195[0],-tick195[1],lsin(18)*tick195[0],tick195[1])
            layer.line(lsin(54)*tick195[0],-tick195[1],lsin(18)*tick195[0],tick195[1])
            layer.line(lsin(-18)*tick195[0],-tick195[1],lsin(-54)*tick195[0],tick195[1])
            layer.line(lsin(54)*tick195[0],-tick195[1],tick195[0],tick195[1])
            layer.line(-tick195[0],-tick195[1],lsin(-54)*tick195[0],tick195[1])*/
            layer.line(-tick195[0],-tick195[1],tick195[0],-tick195[1])
            layer.line(-tick195[0],tick195[1],tick195[0],tick195[1])
            layer.line(-tick195[0],-tick195[1],-tick195[0],tick195[1])
            layer.line(tick195[0],-tick195[1],tick195[0],tick195[1])
            layer.line(-tick195[0],-tick195[1],0,-tick195[1]*2)
            layer.line(tick195[0],-tick195[1],0,-tick195[1]*2)
            layer.line(-tick195[0],tick195[1],0,tick195[1]*2)
            layer.line(tick195[0],tick195[1],0,tick195[1]*2)
            layer.line(0,-tick195[1],0,-tick195[1]*2)
            layer.line(lsin(-36)*tick195[0],tick195[1],0,tick195[1]*2)
            layer.line(lsin(36)*tick195[0],tick195[1],0,tick195[1]*2)
        break
        case 196:
            layer.noFill()
            layer.stroke(80,fade)
            layer.strokeWeight(1)
            layer.rect(0,-5,10,3)
            layer.fill(150,0,0,fade)
            layer.rect(0,0,10,3)
            layer.rect(0,5,10,3)
        break
        case 197:
            layer.fill(90,95,100,fade)
            regPoly(layer,0,0,6,24,10.8,0)
            layer.stroke(180,fade)
            layer.strokeWeight(1)
            layer.noFill()
            for(let b=0,lb=11;b<lb;b++){
                layer.ellipse(-12+b*2.4,1.8+(b*1.5+b*b*0.3)%2.4,3.6,3.6)
            }
        break
        case 198:
            layer.fill(255,50,50,fade)
            layer.triangle(9,0,-4.5,-3,-4.5,3)
            layer.fill(100,fade)
            layer.triangle(4.5,0,-2.25,-1.5,-2.25,1.5)
        break
        case 199:
            layer.fill(150,175,200,fade)
			layer.triangle(-3,-3,2,-3,2,-6)
			layer.arc(2,-3,10,16,90,180)
        break
        case 200:
            layer.stroke(60,fade)
            layer.strokeWeight(1.5)
            layer.line(-4,-12,-4,-24)
            layer.line(-4,-12,-12,-4)
            layer.line(-12,-4,-24,-4)
            layer.line(-6,-6,-6,-18)
            layer.line(-6,-6,-18,-6)
            layer.line(-6,-18,-4,-20)
            layer.line(-18,-6,-20,-4)
        break
        case 201:
            layer.stroke(0,fade)
            layer.strokeWeight(3)
            layer.noFill()
            layer.rect(0,0,25,25)
            layer.strokeWeight(6)
            layer.point(-6,0)
            layer.point(6,0)
        break
        case 202:
            layer.fill(90,95,100,fade)
            regPoly(layer,0,0,6,24,10.8,0)
            layer.fill(175,125,110,fade)
            for(let a=0,la=5;a<la;a++){
                for(let b=0,lb=1+a%2;b<lb;b++){
                    layer.triangle(-2+10-lb*10+b*20,2+3/2-la*3/2+a*3,2+10-lb*10+b*20,2+3/2-la*3/2+a*3,10-lb*10+b*20,3/2-la*3/2+a*3)
                    layer.triangle(-1+10-lb*10+b*20,2+3/2-la*3/2+a*3,1+10-lb*10+b*20,2+3/2-la*3/2+a*3,10-lb*10+b*20,-5+3/2-la*3/2+a*3)
                }
            }
        break
        case 203:
            for(let a=0,la=14;a<la;a++){
                layer.fill(200+graphics.paperball[a][0]*0.5+a%2*40,175+graphics.paperball[a][0]*0.5+a%2*40,graphics.paperball[a][0]*0.5+a%2*40,fade)
                //regPoly(layer,lsin((a+0.5)/la*360)*12,lcos((a+0.5)/la*360)*12,5,3.6,3.6,(a+0.5)/la*360)
                regPoly(layer,lsin((a+0.5)/la*360)*11,lcos((a+0.5)/la*360)*11,5,3.6,3.6,(a+0.5)/la*360)
            }
            for(let a=0,la=21;a<la;a++){
                layer.fill(200+graphics.paperball[a][0],175+graphics.paperball[a][0],graphics.paperball[a][0],fade)
                regPoly(layer,lsin(a*137)*sqrt(la-1-a)*2.4,lcos(a*137)*sqrt(la-1-a)*2.4,5,3.6,3.6,graphics.paperball[a][1])
                //regPoly(layer,lsin(a*137)*sqrt(a)*2.4,lcos(a*137)*sqrt(a)*2.4,5,3.6,3.6,graphics.paperball[a][1])
            }
        break
        case 204:
            layer.fill(100,fade)
            layer.triangle(-1,-5,-1,5,-8,0)
            layer.triangle(1,-5,1,5,8,0)
        break
        case 205:
            layer.fill(150,175,200,fade)
            layer.beginShape()
            layer.vertex(-6,4.5)
            layer.vertex(-10.5,1.125)
            layer.vertex(-5.25,1.5)
            layer.vertex(-4.125,-5.25)
            layer.vertex(-1.875,-0.75)
            layer.vertex(-0,-7.5)
            layer.vertex(1.875,-0.25)
            layer.vertex(4.125,-5.25)
            layer.vertex(5.25,1.5)
            layer.vertex(10.5,1.5)
            layer.vertex(6,4.5)
            layer.endShape()
        break
        case 206:
            layer.stroke(100,255,100,fade)
            layer.strokeWeight(1)
            layer.beginShape()
            for(let a=0,la=16;a<la;a++){
                layer.vertex(lsin(360*a/la)*(10-a%2*5),lcos(360*a/la)*(10-a%2*5))
            }
            for(let a=0,la=16;a<la;a++){
                layer.vertex(lsin(360*a/la)*(16-a%2*9),lcos(360*a/la)*(16-a%2*9))
            }
            layer.endShape(CLOSE)
        break
        case 207:
            layer.stroke(255,200,255,fade)
            layer.strokeWeight(1)
            layer.line(-4,-4,4,4)
            layer.line(-4,4,4,-4)
            layer.line(-4,-4,-4,4)
            layer.line(4,4,4,-4)
            layer.line(-4,-4,0,-4)
            layer.line(4,4,0,4)
        break
        case 208:
            layer.fill(30,30,35,fade)
            layer.stroke(30,30,35,fade)
            layer.strokeWeight(2)
            layer.line(-15,2,15,2)
            layer.quad(-11,2,11,2,8,-4,-8,-4)
        break
        case 209:
            layer.fill(255,125,0,fade)
            layer.rect(-1.5,-1.5,7,7)
            layer.triangle(-5.5,0,-5.5,-3,-8,-1.5)
            layer.fill(255,255,0,fade)
            layer.rect(0,0,7,7)
            layer.fill(125,255,0,fade)
            layer.rect(1.5,1.5,7,7)
            layer.triangle(5.5,0,5.5,3,8,1.5)
        break
        case 210:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
            layer.strokeWeight(1)
            layer.arc(-1,-4.4,6,7.2,-90,90)
            layer.arc(1,-3.6,6,8.8,-90,90)
            layer.arc(-1,3.6,6,8.8,90,270)
            layer.arc(1,4.4,6,7.2,90,270)
        break
        case 211:
            layer.stroke(120,fade)
            layer.strokeWeight(1.5)
            layer.rect(0,0,12,16,2)
            layer.strokeWeight(1)
            for(let a=0,la=5;a<la;a++){
                layer.line(-1.5,-3,-1.5+3*lsin(a/la*360),-3+3*lcos(a/la*360))
                layer.line(-1.5+3*lsin(a/la*360),-3+3*lcos(a/la*360),-1.5+3*lsin((a+1)/la*360),-3+3*lcos((a+1)/la*360))
                layer.line(1.5,3,1.5+3*lsin(a/la*360),3-3*lcos(a/la*360))
                layer.line(1.5+3*lsin(a/la*360),3-3*lcos(a/la*360),1.5+3*lsin((a+1)/la*360),3-3*lcos((a+1)/la*360))
            }
        break
        case 212:
            layer.fill(255,50,50,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.rect(0,4,10,1)
        break
        case 213:
            layer.fill(0,150,255,fade)
            layer.triangle(2,-6,4,3,0,3)
            layer.quad(-4.5,0,-3,1.5,-1.5,0,-3,-1.5)
        break
        case 214:
            layer.fill(150,175,200,fade)
            layer.triangle(-3,-6,-5,3,-1,3)
            layer.triangle(3,-6,5,3,1,3)
            layer.rect(0,4,10,1)
        break
        case 215:
            layer.stroke(50,fade)
            layer.strokeWeight(3)
            layer.line(0,-4,0,13)
            layer.line(-2,-8,-5,-14)
            layer.line(2,-8,5,-14)
            layer.arc(-6,0,8,8,90,300)
            layer.arc(-6,8,8,8,60,270)
            layer.arc(6,0,8,8,-120,90)
            layer.arc(6,8,8,8,-90,120)
        break
        case 216:
            layer.stroke(255,fade)
            layer.strokeWeight(0.8)
            layer.arc(0,0,10,10,-165,-105)
            layer.arc(0,0,10,10,-75,-15)
            layer.arc(0,0,10,10,15,75)
            layer.arc(0,0,10,10,105,165)
        break
        //mark g
    }
    layer.pop()
}
/*
1-Relic
2-Health
3-Enemy
4-7-Arrow
8-Card
9-Energy
10-Max Health
11-Strength
12-Dexterity
13-Movement (Card Symbol)
14-Redo
15-Miracle
16-No
17-Add
18-Attack
19-Defense
20-Movement (Standard Symbol)
21-Power
22-Dead
23-Dodge
24-Weak
25-Frail
26-Vulnerable
28-Currency
29-Vigor
30-Item
31-Empty
32-Rest
33-Pain
34-Elite
35-Boss
36-Shiv
37-Armor
38-Counter
39-Double Damage
40-Curse
41-Temporary Strength
42-Temporary Dexterity
43-Metallicize
44-Buffer
45-Free Attack
46-Double Play
47-Half Damage
48-Intangible
49-Retain
50-Luck
51-Status Card
52-Stash
53-Assort
54-Exhausting Card
55-Movement (Card Symbol) (Reverse)
56-Control
57-Colorless
58-Innate
59-Offensive Intent
60-Fatigue
61-Counter Once
62-Free Card
63-Obstruction
64-Random
65-Burn
66-Poison
67-Explosion
68-Item Slot
69-Stun
70-Spike Tile
71-Regen
72-Strength Per Turn
73-Dexterity Per Turn
74-Retain Block
75-Extra Turn
76-Wide Card
77-offcolor
78-Foil Card
79-Holographic Card
80-Polychrome Card
81-Negative Card
82-Shiny Card
83-Erratic Card
84-Fragile
85-Rare
86-Odd
87-Even
88-Edition
89-Duplicate Card
90-Card 1
91-Card 2
92-Card 3
93-Anti-Control
94-Holding Block
95-Uncommon
96-Conditioning
97-World
98-Anti-Innate
99-Arcana
100-Common
101-Cream Paper
102-Pink Paper
103-Booster Pack
104-Either Paper
105-Trifecta
106-Miss
107-Eye
108-Basic Card
109-Fragile Damage Up
110-Madness
111-Old Common
112-Old Uncommon
113-Spectral
114-Prism
115-Low Roll
116-Nonvisible Node
117-Trough
118-Duck
119-Triochrome
120-Select
121-Shop Rarity
122-Staple
123-Skill
124-Deck (Pile)
125-Discard (Pile)
126-Draw (Pile)
127-Exhaust (Pile)
128-Retain Energy
129-Shock
130-Freeze
131-Base Energy
132-Cancel Exhaust
133-Prismatic Bomb
134-Nothings
135-Tick
136-Cannot Move All
137-Cannot Add Block All
138-Pristine
139-High Cost
140-Low Cost
141-RightLeftHarpoon
142-Up Arrow Sided
143-Cleanse
144-Stop
145-Strength in 3 Turns
146-Dexterity in 3 Turns
147-Glitched Card
148-Lose Health Per Turn
149-Permanent Strength
150-Node With Paths
151-Invisible
152-Event Choice
153-Free Defense
154-Replenish
155-Delayed Energy
156-Colored Card
157-Triple Damage
158-Astrology
159-Transform
160-Retain (Subpart)
161-Block Up
162-Ice Wing
163-Occult
164-Sword of Hisou
165-Lasting Counter Once
166-Damage Down
167-Block Down
168-Storage (Citrine)
169-Random Ally
170-Temporary Speed Down
171-Big Redo
172-Cannot Move
173-Riptide
174-Triplicate Card
175-Bombed
176-Trioerratic
177-Mortal
178-No Block
179-Ethereal
180-Mailshield
181-Free Power
182-Weird Move
183-Bloodstained Bowler
184-Duochrome
185-Glass
186-Graphene
187-Quartz
188-Carbon
189-Glass
190-Graphite
191-Ammonium
192-Hydrazine
193-Diamond
194-Prismatic Bomb 2
195-Diamond 2
196-Event Pain
197-Barbed Wire
198-Take Per Turn
199-Cannot Add Block
200-Dev Card
201-Robot
202-Nails Tile
203-Golden Paper Ball
204-Pick
205-Vigor
206-Stun Explosion
207-Divinity
208-Bowler
209-Return Buffer
210-Wavy Card
211-Golden Card
212-Double Damage Turn
213-Damage Taken Down
214-Double Block Turn
215-31311th Mixed Division
216-Dodge
*/