class node{
    constructor(layer,battle,x,y,tileX,tileY,type){
        this.layer=layer
        this.battle=battle
        this.position={x:x,y:y}
        this.tilePosition={x:tileX,y:tileY}
        this.type=type
        this.readable=false
        this.components()
    }
    save(){
        let composite={
            position:this.position,
            base:{position:this.base.position},
            tilePosition:this.tilePosition,
            type:this.type,
            readable:this.readable,
            reality:this.reality,
            //combat:this.combat,
            combat:this.combat==-1?-1:
                this.type==5&&this.reality==5?types.event[this.combat].name:
                types.encounter[this.combat].name,
            connections:this.connections,
            extraConnections:this.extraConnections,
            scroll:this.scroll,
            complete:this.complete,
        }
        return composite
    }
    components(){
        this.base={position:{x:this.position.x,y:this.position.y}}

        this.connections=[]
        this.extraConnections=[]

        this.size=1
        this.fade=this.type==11?0:1
        this.scroll=0
        this.complete=false
        this.active=false
        this.contain=false

        this.anim={complete:0,active:0,contain:0,past:0,description:0}
    }
    typeConstruct(){
        let index
        let list
        //this.combat=0
        this.combat=-1
        switch(this.type){
            case 0:
                if(this.battle.tutorialManager.active){
                    this.reality=this.type
                    this.combat=findName(['Duck','-h Big Duck','General Duckion'][this.type],types.encounter)
                }else{
                    this.reality=this.type
                    //list=this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][4].length>0?4:
                    //this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][3].length>0?3:this.type
                    list=this.tilePosition.y<=1?4:this.tilePosition.y<=(variants.shortMap?3:4)&&this.battle.nodeManager.world==0?3:0
                    index=floor(random(0,this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][list].length))
                    this.combat=this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][list][index]
                    this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][list].splice(index,1)
                }
            break
            case 1: case 2:
                if(this.battle.tutorialManager.active){
                    this.reality=this.type
                    this.combat=findName(['Duck','-h Big Duck','General Duckion'][this.type],types.encounter)
                }else{
                    this.reality=this.type
                    index=this.battle.nodeManager.world==3?this.battle.nodeManager.finalBoss:floor(random(0,this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][this.type].length))
                    this.combat=this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][this.type][index]
                    this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][this.type].splice(index,1)
                }
            break
            case 5:
                if(this.battle.tutorialManager.active){
                    this.reality=5
                }else{
                    index=floor(random(0,this.battle.nodeManager.unknownPossibilities.length))
                    this.reality=this.battle.nodeManager.unknownPossibilities[index]
                    this.battle.nodeManager.unknownPossibilities.splice(index,1)
                    switch(this.reality){
                        case 0:
                            //list=this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][4].length>0?4:
                            //this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][3].length>0?3:this.reality
                            list=this.tilePosition.y<=1?4:this.tilePosition.y<=(variants.shortMap?3:4)&&this.battle.nodeManager.world==0?3:0
                            index=floor(random(0,this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][list].length))
                            this.combat=this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][list][index]
                            this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][list].splice(index,1)
                        break
                        case 1: case 2:
                            index=floor(random(0,this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][this.reality].length))
                            this.combat=this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][this.reality][index]
                            this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][this.reality].splice(index,1)
                        break
                    }
                }
            break
            case 6:
                if((this.battle.nodeManager.world==1&&game.ascend>=23||this.battle.nodeManager.world==this.battle.nodeManager.mimic&&game.diff>=18)){
                    this.reality=1
                    index=floor(random(0,this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][this.reality].length))
                    this.combat=this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][this.reality][index]
                    this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][this.reality].splice(index,1)
                }else{
                    this.reality=this.type
                    this.combat=0
                }
            break
            case 10:
                this.reality=2
                this.combat=findName('Admiral-Manager',types.encounter)
            break
            case 11:
                this.reality=2
                this.combat=findName('Asshole',types.encounter)
            break
            default:
                this.reality=this.type
                this.combat=0
            break
        }
        if(this.combat==undefined){
            if(this.reality==0){
                let highest=[100,[]]
                for(let a=0,la=this.battle.nodeManager.nodes.length;a<la;a++){
                    if(this.battle.nodeManager.nodes[a].reality==0&&this.battle.nodeManager.nodes[a].tilePosition.y>=2){
                        if(this.battle.nodeManager.nodes[a].tilePosition.y<highest[0]){
                            highest[0]=this.battle.nodeManager.nodes[a].tilePosition.y
                            highest[1]=[this.battle.nodeManager.nodes[a]]
                        }else if(this.battle.nodeManager.nodes[a].tilePosition.y==highest[0]){
                            highest[1].push(this.battle.nodeManager.nodes[a])
                        }
                    }
                }
                let target=randin(highest[1])
                this.combat=target.combat
                list=3
                index=floor(random(0,this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][list].length))
                target.combat=this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][list][index]
                this.battle.nodeManager.listing.encounter[this.battle.nodeManager.world][list].splice(index,1)
                if(this.combat==undefined||target.combat==undefined){
                    throw new Error(`Enemy Assignment Failure: ${this.reality}`)
                }
            }else{
                throw new Error(`Enemy Assignment Failure: ${this.reality}`)
            }
        }
    }
    establish(x,y,baseX,baseY,tileX,tileY,type,readable,reality,combat,connections,extraConnections,scroll,complete){
        this.position={x:x,y:y}
        this.base.position={x:baseX,y:baseY}
        this.tilePosition={x:tileX,y:tileY}
        this.type=type
        this.readable=readable
        this.reality=reality
        this.combat=combat
        this.connections=connections
        this.extraConnections=extraConnections
        this.scroll=scroll
        this.complete=complete
        /*if(this.type==1&&this.combat==undefined){
            this.combat=findName('Agent Duck',types.encounter)
        }*/
        if(this.combat==undefined&&this.type>=0&&this.type<=2){
            this.combat=findName(['Duck','Big Duck','General Duckion'][this.type],types.encounter)
        }else if(typeof this.combat=='string'){
            this.combat=findName(this.combat,this.type==5&&this.reality==5?types.event:types.encounter)
        }
    }
    display(type=this.type){
        let color=mergeColor(
            mergeColor(
            mergeColor(
            mergeColor(
                [110,115,120],[50,255,50],this.anim.complete),
                [210,195,180],this.anim.active),
                [125,200,225],this.anim.active*this.anim.past),
                [100,255,200],this.anim.complete*this.anim.active*this.anim.past)
        let cap=max(this.anim.complete,this.anim.active,this.type>2?0:this.anim.contain,this.anim.description)
        this.layer.push()
        this.layer.translate(this.position.x,this.position.y)
        this.layer.scale(this.size)
        if(this.battle.modded(93)){
            this.layer.stroke(...color,this.fade)
            this.layer.strokeWeight(3)
            this.layer.noFill()
            this.layer.arc(0,-6,16,16,-180,90)
            this.layer.line(0,2,0,7)
            this.layer.strokeWeight(5)
            this.layer.point(0,14)
            this.layer.noStroke()
            this.layer.fill(70,75,80,this.fade*cap)
            this.layer.rect(0,24,48,14,3)
            this.layer.fill(...color,this.fade*cap)
            this.layer.textSize(12)
            this.layer.text('Unknown',0,25)
        }else{
            let readable=(this.complete||this.active||this.contain)&&!this.battle.modded(196)||this.readable
            let name
            switch(type){
                case 0:
                    this.layer.stroke(...color,this.fade)
                    this.layer.strokeWeight(3)
                    this.layer.noFill()
                    this.layer.ellipse(0,0,30,30)
                    this.layer.strokeWeight(6)
                    this.layer.point(-6,0)
                    this.layer.point(6,0)
                    this.layer.noStroke()
                    this.layer.fill(70,75,80,this.fade*cap)
                    name=types.encounter[this.combat].name
                    if(name.substr(0,2)=='-h'){
                        name=name.substr(2)
                    }
                    if(readable&&name.length>15){
                        //this.layer.rect(0,24.5,readable?name.length*4.2+13.5:30.5,15,3)
                        this.layer.textSize(9)
                        //this.layer.rect(0,24.5,textWidth(readable?name:'Battle')+6,15,3)
                        this.layer.rect(0,24.5,this.layer.textWidth(readable?name:'Battle')+6,15,3)
                        this.layer.fill(...color,this.fade*cap)
                        //this.layer.textSize(9)
                        this.layer.text(readable?name:'Battle',0,25)
                    }else{
                        //this.layer.rect(0,24.5,readable?name.length*5.6+18:42,16,3)
                        this.layer.textSize(12)
                        //this.layer.rect(0,24.5,textWidth(readable?name:'Battle')+6,16,3)
                        this.layer.rect(0,24.5,this.layer.textWidth(readable?name:'Battle')+6,16,3)
                        this.layer.fill(...color,this.fade*cap)
                        //this.layer.textSize(12)
                        this.layer.text(readable?name:'Battle',0,25)
                    }
                break
                case 1:
                    this.layer.stroke(...color,this.fade)
                    this.layer.strokeWeight(3)
                    this.layer.noFill()
                    this.layer.ellipse(0,0,30,30)
                    this.layer.strokeWeight(6)
                    this.layer.point(-6,0)
                    this.layer.point(6,0)
                    this.layer.strokeWeight(2)
                    this.layer.line(-3,-3,-8,-5)
                    this.layer.line(3,-3,8,-5)
                    /*this.layer.triangle(-13,-7,-7,-13,-16,-16)
                    this.layer.triangle(13,-7,7,-13,16,-16)*/
                    this.layer.bezier(-13,-7,-16,-10,-16,-15,-16,-20)
                    this.layer.bezier(-8,-12,-13,-14,-16,-18,-16,-20)
                    this.layer.bezier(13,-7,16,-10,16,-15,16,-20)
                    this.layer.bezier(8,-12,13,-14,16,-18,16,-20)
                    this.layer.noStroke()
                    this.layer.fill(70,75,80,this.fade*cap)
                    name=types.encounter[this.combat].name
                    if(name.substr(0,2)=='-h'){
                        name=name.substr(2)
                    }
                    if(readable&&name.length>15){
                        //this.layer.rect(0,24.5,readable?name.length*4.2+13.5:30.5,15,3)
                        this.layer.textSize(9)
                        //this.layer.rect(0,24.5,textWidth(readable?name:'Elite')+6,15,3)
                        this.layer.rect(0,24.5,this.layer.textWidth(readable?name:'Elite')+6,15,3)
                        this.layer.fill(...color,this.fade*cap)
                        //this.layer.textSize(9)
                        this.layer.text(readable?name:'Elite',0,25)
                    }else{
                        //this.layer.rect(0,24.5,readable?name.length*5.6+18:35,16,3)
                        this.layer.textSize(12)
                        //this.layer.rect(0,24.5,textWidth(readable?name:'Elite')+6,16,3)
                        this.layer.rect(0,24.5,this.layer.textWidth(readable?name:'Elite')+6,16,3)
                        this.layer.fill(...color,this.fade*cap)
                        //this.layer.textSize(12)
                        this.layer.text(readable?name:'Elite',0,25)
                    }
                break
                case 2:
                    this.layer.noStroke()
                    this.layer.fill(70,75,80,this.fade)
                    this.layer.ellipse(0,0,90,90)
                    this.layer.stroke(...color,this.fade)
                    this.layer.strokeWeight(3)
                    this.layer.noFill()
                    this.layer.ellipse(0,0,70,70)
                    this.layer.ellipse(0,0,50,50)
                    for(let a=0,la=12;a<la;a++){
                        this.layer.line(lsin(360*a/la)*25,lcos(360*a/la)*25,lsin(360*(a-0.5)/la)*35,lcos(360*(a-0.5)/la)*35)
                        this.layer.line(lsin(360*a/la)*25,lcos(360*a/la)*25,lsin(360*(a+0.5)/la)*35,lcos(360*(a+0.5)/la)*35)
                        this.layer.line(lsin(360*(a-0.5)/la)*35,lcos(360*(a-0.5)/la)*35,lsin(360*(a-0.5)/la)*40,lcos(360*(a-0.5)/la)*40)
                    }
                    this.layer.ellipse(0,0,30,30)
                    this.layer.strokeWeight(6)
                    this.layer.point(-6,0)
                    this.layer.point(6,0)
                    this.layer.strokeWeight(2)
                    this.layer.line(-3,-3,-8,-5)
                    this.layer.line(3,-3,8,-5)
                    this.layer.noStroke()
                    this.layer.fill(70,75,80,this.fade)
                    this.layer.rect(0,52,36,20,3)
                    this.layer.fill(...color,this.fade)
                    this.layer.textSize(15)
                    name=types.encounter[this.combat].name
                    if(name.substr(0,2)=='-h'){
                        name=name.substr(2)
                    }
                    this.layer.text(name,0,52)
                break
                case 3:
                    this.layer.stroke(...color,this.fade)
                    this.layer.strokeWeight(3)
                    this.layer.noFill()
                    this.layer.arc(0,-2,16,16,-24,204)
                    this.layer.line(-lcos(24)*8,-2-lsin(24)*8,0,lcos(24)/lsin(24)*-8-2)
                    this.layer.line(lcos(24)*8,-2-lsin(24)*8,0,lcos(24)/lsin(24)*-8-2)
                    this.layer.noStroke()
                    this.layer.fill(70,75,80,this.fade*cap)
                    this.layer.rect(0,24,28,14,3)
                    this.layer.stroke(...color,this.fade)
                    this.layer.strokeWeight(3)
                    /*this.layer.line(-10,7,10,17)
                    this.layer.line(10,7,-10,17)
                    this.layer.line(14,12,-14,12)*/
                    this.layer.line(-8,8,8,16)
                    this.layer.line(8,8,-8,16)
                    this.layer.line(12,12,-12,12)
                    this.layer.noStroke()
                    this.layer.fill(...color,this.fade*cap)
                    this.layer.textSize(12)
                    this.layer.text('Rest',0,25)
                break
                case 4:
                    this.layer.stroke(...color,this.fade)
                    this.layer.strokeWeight(3)
                    this.layer.noFill()
                    this.layer.rect(0,0,40,24,2)
                    this.layer.strokeWeight(2)
                    this.layer.line(0,-8,0,8)
                    this.layer.arc(0,-3,8,6,90,270)
                    this.layer.arc(0,3,8,6,-90,90)
                    this.layer.line(0,-6,3.5,-6)
                    this.layer.line(0,6,-3.5,6)
                    this.layer.noStroke()
                    this.layer.fill(70,75,80,this.fade*cap)
                    this.layer.rect(0,24,28,14,3)
                    this.layer.fill(...color,this.fade*cap)
                    this.layer.textSize(12)
                    this.layer.text('Shop',0,25)
                break
                case 5:
                    this.layer.stroke(...color,this.fade)
                    this.layer.strokeWeight(3)
                    this.layer.noFill()
                    this.layer.arc(0,-6,16,16,-180,90)
                    this.layer.line(0,2,0,7)
                    this.layer.strokeWeight(5)
                    this.layer.point(0,14)
                    this.layer.noStroke()
                    this.layer.fill(70,75,80,this.fade*cap)
                    //this.layer.rect(0,24,48,14,3)
                    if(this.battle.relicManager.hasRelic(98,-1)||this.readable){
                        let term=this.reality>=0&&this.reality<=2?types.encounter[this.combat].name:
                            this.combat!=-1&&this.reality==5?types.event[this.combat].name:
                            ['','','','Rest','Shop','Event'][this.reality]
                        if(readable&&term.length>15){
                            //this.layer.rect(0,24.5,readable?term.length*4.2+13.5:30.5,15,3)
                            this.layer.textSize(9)
                            //this.layer.rect(0,24.5,textWidth(readable?term:'Unknown')+6,15,3)
                            this.layer.rect(0,24.5,this.layer.textWidth(readable?term:'Unknown')+6,15,3)
                            this.layer.fill(...color,this.fade*cap)
                            //this.layer.textSize(9)
                            this.layer.text(readable?term:'Unknown',0,25)
                        }else{
                            let term=this.reality>=0&&this.reality<=2?types.encounter[this.combat].name:
                                this.combat!=-1&&this.reality==5?types.event[this.combat].name:
                                ['','','','Rest','Shop','Event'][this.reality]
                            //this.layer.rect(0,24.5,readable?term.length*5.6+18:42,16,3)
                            this.layer.textSize(12)
                            //this.layer.rect(0,24.5,textWidth(readable?term:'Unknown')+6,16,3)
                            this.layer.rect(0,24.5,this.layer.textWidth(readable?term:'Unknown')+6,16,3)
                            this.layer.fill(...color,this.fade*cap)
                            //this.layer.textSize(12)
                            this.layer.text(readable?term:'Unknown',0,25)
                        }
                    }else{
                        this.layer.rect(0,24,48,16,3)
                        this.layer.fill(...color,this.fade*cap)
                        this.layer.textSize(12)
                        this.layer.text('Unknown',0,25)
                    }
                break
                case 6:
                    this.layer.stroke(...color,this.fade)
                    this.layer.strokeWeight(3)
                    this.layer.noFill()
                    this.layer.rect(0,-7,32,12)
                    this.layer.rect(0,7,28,16)
                    this.layer.rect(0,-4,6,4)
                    this.layer.noStroke()
                    this.layer.fill(70,75,80,this.fade*cap)
                    this.layer.rect(0,24,36,14,3)
                    this.layer.fill(...color,this.fade*cap)
                    this.layer.textSize(12)
                    this.layer.text('Stash',0,25)
                break
                case 7:
                    this.layer.stroke(...color,this.fade)
                    this.layer.strokeWeight(3)
                    this.layer.noFill()
                    this.layer.ellipse(0,0,30,30)
                    this.layer.strokeWeight(1.5)
                    this.layer.arc(0,0,21,21,-195,-150)
                    this.layer.arc(0,0,21,21,-215,-210)
                    this.layer.noStroke()
                    this.layer.fill(70,75,80,this.fade*cap)
                    this.layer.rect(0,24,36,14,3)
                    this.layer.fill(...color,this.fade*cap)
                    this.layer.textSize(12)
                    this.layer.text('Fortune',0,25)
                break
                case 8:
                    this.layer.stroke(...color,this.fade)
                    this.layer.strokeWeight(3)
                    this.layer.noFill()
                    regPoly(this.layer,0,0,8,16,16,22.5)
                    this.layer.strokeWeight(1.5)
                    this.layer.line(-6,-6,6,6)
                    this.layer.line(-6,6,6,-6)
                    this.layer.noStroke()
                    this.layer.fill(70,75,80,this.fade*cap)
                    this.layer.rect(0,24,36,14,3)
                    this.layer.fill(...color,this.fade*cap)
                    this.layer.textSize(12)
                    this.layer.text('Not Visible',0,25)
                break
                case 9:
                    this.layer.stroke(...color,this.fade)
                    this.layer.strokeWeight(3)
                    this.layer.noFill()
                    this.layer.beginShape()
                    this.layer.vertex(-14,6)
                    this.layer.vertex(-6,14)
                    this.layer.vertex(8.5,-3.5)
                    this.layer.vertex(13,2)
                    this.layer.vertex(14,-14)
                    this.layer.vertex(-2,-13)
                    this.layer.vertex(3.5,-8.5)
                    this.layer.endShape(CLOSE)
                    this.layer.noStroke()
                    this.layer.fill(70,75,80,this.fade*cap)
                    //this.layer.fill(70,75,80,this.fade)
                    this.layer.rect(0,24,48,14,3)
                    this.layer.fill(...color,this.fade*cap)
                    //this.layer.fill(...color,this.fade)
                    this.layer.textSize(12)
                    this.layer.text('Last Chance',0,25)
                break
                case 10:
                    this.layer.noStroke()
                    this.layer.fill(70,75,80,this.fade)
                    this.layer.ellipse(0,0,90,90)
                    this.layer.stroke(...color,this.fade)
                    this.layer.strokeWeight(3)
                    this.layer.noFill()
                    this.layer.arc(0,0,70,70,-255,75)
                    this.layer.arc(0,0,50,50,-240,60)
                    for(let a=0,la=12;a<la;a++){
                        if(a!=0){
                            this.layer.line(lsin(360*a/la)*25,lcos(360*a/la)*25,lsin(360*(a-0.5)/la)*35,lcos(360*(a-0.5)/la)*35)
                            this.layer.line(lsin(360*a/la)*25,lcos(360*a/la)*25,lsin(360*(a+0.5)/la)*35,lcos(360*(a+0.5)/la)*35)
                        }
                        this.layer.line(lsin(360*(a-0.5)/la)*35,lcos(360*(a-0.5)/la)*35,lsin(360*(a-0.5)/la)*40,lcos(360*(a-0.5)/la)*40)
                    }
                    this.layer.ellipse(0,0,30,30)
                    this.layer.noStroke()
                    this.layer.fill(...color,this.fade)
                    this.layer.beginShape()
                    this.layer.vertex(-8,13)
                    this.layer.bezierVertex(-3,20,-1,27,0,36)
                    this.layer.bezierVertex(1,27,3,20,8,13)
                    this.layer.vertex(0,16)
                    this.layer.endShape()
                    this.layer.push()
                    this.layer.translate(-2,-6)
                    this.layer.rotate(-30)
                    hexagon(this.layer,0,0,-10,-2,-8,-0.5,-10,0,-8,0.5,-10,2)
                    this.layer.pop()
                    this.layer.push()
                    this.layer.translate(2,-6)
                    this.layer.rotate(210)
                    hexagon(this.layer,0,0,-10,-2,-8,-0.5,-10,0,-8,0.5,-10,2)
                    this.layer.pop()
                    this.layer.push()
                    this.layer.translate(0,1)
                    this.layer.rotate(-45)
                    this.layer.scale(0.8)
                    hexagon(this.layer,0,0,-10,-2,-8,-0.5,-10,0,-8,0.5,-10,2)
                    this.layer.pop()
                    this.layer.push()
                    this.layer.translate(0,1)
                    this.layer.rotate(225)
                    this.layer.scale(0.8)
                    hexagon(this.layer,0,0,-10,-2,-8,-0.5,-10,0,-8,0.5,-10,2)
                    this.layer.pop()
                    this.layer.fill(70,75,80,this.fade)
                    this.layer.rect(0,52,36,20,3)
                    this.layer.fill(...color,this.fade)
                    this.layer.textSize(15)
                    name=types.encounter[this.combat].name
                    if(name.substr(0,2)=='-h'){
                        name=name.substr(2)
                    }
                    this.layer.text(name,0,52)
                break
                case 11:
                    this.layer.noStroke()
                    this.layer.fill(70,75,80)
                    this.layer.ellipse(0,0,90,90)
                    this.layer.stroke(...color,1)
                    this.layer.strokeWeight(3)
                    this.layer.noFill()
                    this.layer.arc(0,0,70,70,-255,75)
                    this.layer.arc(0,0,50,50,-240,60)
                    for(let a=0,la=12;a<la;a++){
                        if(a!=0){
                            this.layer.line(lsin(360*a/la)*25,lcos(360*a/la)*25,lsin(360*(a-0.5)/la)*35,lcos(360*(a-0.5)/la)*35)
                            this.layer.line(lsin(360*a/la)*25,lcos(360*a/la)*25,lsin(360*(a+0.5)/la)*35,lcos(360*(a+0.5)/la)*35)
                        }
                        this.layer.line(lsin(360*(a-0.5)/la)*35,lcos(360*(a-0.5)/la)*35,lsin(360*(a-0.5)/la)*40,lcos(360*(a-0.5)/la)*40)
                    }
                    this.layer.ellipse(0,0,30,30)
                    this.layer.noStroke()
                    this.layer.fill(...color,1)
                    this.layer.beginShape()
                    this.layer.vertex(-8,13)
                    this.layer.bezierVertex(-3,20,-1,27,0,36)
                    this.layer.bezierVertex(1,27,3,20,8,13)
                    this.layer.vertex(0,16)
                    this.layer.endShape()
                    this.layer.arc(-0.5,3,3,3,18,198)
                    this.layer.arc(7.5,2,3,3,-36,144)
                    this.layer.push()
                    this.layer.translate(2.5,4)
                    this.layer.rotate(30)
                    hexagon(this.layer,0,0,-10,-2,-8,-0.5,-10,0,-8,0.5,-10,2)
                    this.layer.pop()
                    this.layer.push()
                    this.layer.translate(4.5,4)
                    this.layer.rotate(135)
                    hexagon(this.layer,0,0,-10,-2,-8,-0.5,-10,0,-8,0.5,-10,2)
                    this.layer.pop()
                    this.layer.push()
                    this.layer.translate(3.5,7)
                    this.layer.rotate(-45)
                    this.layer.scale(0.7)
                    hexagon(this.layer,0,0,-10,-2,-8,-0.5,-10,0,-8,0.5,-10,2)
                    this.layer.pop()
                    this.layer.push()
                    this.layer.translate(3.5,7)
                    this.layer.rotate(210)
                    this.layer.scale(0.7)
                    hexagon(this.layer,0,0,-10,-2,-8,-0.5,-10,0,-8,0.5,-10,2)
                    this.layer.pop()
                    this.layer.fill(70,75,80,1-this.fade)
                    this.layer.ellipse(0,0,90,90)
                    this.layer.fill(70,75,80,this.fade)
                    this.layer.rect(0,52,36,20,3)
                    this.layer.fill(...color,this.fade)
                    this.layer.textSize(15)
                    name=types.encounter[this.combat].name
                    if(name.substr(0,2)=='-h'){
                        name=name.substr(2)
                    }
                    this.layer.text(name,0,52)
                break
            }
        }
        this.layer.pop()
    }
    displayConnections(){
        //this.layer.stroke(255,this.fade*0.1)
        this.layer.strokeWeight(3)
        for(let a=0,la=this.connections.length;a<la;a++){
            let target=this.battle.nodeManager.nodes[this.connections[a]]
            this.layer.stroke(255,this.fade*target.fade*0.1)
            for(let b=0;b<10;b++){
                this.layer.line(
                    this.position.x*(0.7-b*0.01)+target.position.x*(0.3+b*0.01),this.position.y*(0.7-b*0.01)+target.position.y*(0.3+b*0.01),
                    this.position.x*(0.3+b*0.01)+target.position.x*(0.7-b*0.01),this.position.y*(0.3+b*0.01)+target.position.y*(0.7-b*0.01))
            }
        }
        if(this.battle.relicManager.hasRelic(341,-1)){
            //this.layer.stroke(125,200,225,this.fade*0.1)
            for(let a=0,la=this.extraConnections.length;a<la;a++){
                let target=this.battle.nodeManager.nodes[this.extraConnections[a]]
                //this.layer.stroke(255,this.fade*target.fade*0.1)
                this.layer.stroke(125,200,225,this.fade*target.fade*0.1)
                for(let b=0;b<10;b++){
                    this.layer.line(
                        this.position.x*(0.7-b*0.01)+target.position.x*(0.3+b*0.01),this.position.y*(0.7-b*0.01)+target.position.y*(0.3+b*0.01),
                        this.position.x*(0.3+b*0.01)+target.position.x*(0.7-b*0.01),this.position.y*(0.3+b*0.01)+target.position.y*(0.7-b*0.01))
                }
            }
        }
    }
    getConnections(size){
        if(size==1){
            return this.battle.relicManager.hasRelic(341,-1)?this.connections.concat(this.extraConnections):this.connections
        }else{
            let baseline=this.battle.relicManager.hasRelic(341,-1)?this.connections.concat(this.extraConnections):this.connections
            let contained=copyArray(baseline)
            for(let a=0,la=baseline.length;a<la;a++){
                contained.push(...this.battle.nodeManager.nodes[baseline[a]].getConnections(size-1))
            }
            return contained
        }
        //return []
    }
    update(active,contain,past){
        this.size=smoothAnim(this.size,dist(inputs.rel.x,inputs.rel.y,this.position.x,this.position.y)<25,1,1.5,5)
        this.active=active
        this.contain=contain
        this.anim.complete=smoothAnim(this.anim.complete,this.complete,0,1,5)
        this.anim.active=smoothAnim(this.anim.active,active,0,1,5)
        this.anim.contain=smoothAnim(this.anim.contain,contain,0,1,5)
        this.anim.past=smoothAnim(this.anim.past,past,0,1,5)
        this.anim.description=smoothAnim(this.anim.description,dist(inputs.rel.x,inputs.rel.y,this.position.x,this.position.y)<25,0,1,5)
        if(this.scroll>0){
            this.scroll-=5
            this.position.y-=5
        }else if(this.scroll<=-5){
            this.scroll+=5
            this.position.y+=5
        }
        switch(this.type){
            case 11:
                if(this.battle.nodeManager.tilePosition.y==this.tilePosition.y-1&&!transition.trigger&&this.fade<1){
                    this.fade+=1/300
                }
            break
        }
    }
}