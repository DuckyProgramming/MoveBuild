class tile{
    constructor(layer,battle,x,y,relativeX,relativeY,tileX,tileY,offset,type){
        this.layer=layer
        this.battle=battle
        this.position={x:x,y:y}
        this.relativePosition={x:relativeX,y:relativeY}
        this.tilePosition={x:tileX,y:tileY}
        this.offset=offset
        this.type=copyArray(type)

        this.fade=1
        this.occupied=0
        this.occupant=0
        this.targetted=[
            [false,false,false,false,false,false,false,false,false,false,false,false,false],
            [false,false,false,false,false,false,false,false,false,false,false,false,false],
            [false,false,false,false,false,false,false,false,false,false,false,false,false],
            [false,false,false,false,false,false,false,false,false,false,false,false,false],
            [false,false,false,false,false,false,false,false,false,false,false,false,false],
        ]
        this.reinforce=false
        this.fire=[0,0]
        this.submark=[0,0]
        this.combatant=0
        this.pivot=random(0,1)

        this.anim={target:[
            [0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0,0,0,0,0]
        ],reinforce:0,fire:[0,0],submark:[0,0],part:[],upPart:[]}
        for(let a=0,la=this.type.length;a<la;a++){
            this.anim.part.push(0)
            this.anim.upPart.push(true)
        }
        if(this.type.length==0&&game.ascend>=26&&floor(random(0,12))==0){
            this.addType(20)
        }
        /*if(this.type.length==0&&game.diff>=12&&floor(random(0,15))==0){
            this.addType(game.diff>=20?28:20)
        }*/
        if(this.type.length==0&&this.battle.modded(81)&&floor(random(0,12))==0){
            this.addType(22)
        }
        if(this.type.length==0&&this.battle.modded(136)&&floor(random(0,24))==0){
            this.addType(7)
        }
        if(this.type.length==0&&this.battle.modded(142)&&floor(random(0,12))==0){
            this.addType(25)
        }
        if(this.type.length==0&&this.battle.modded(263)&&floor(random(0,12))==0){
            this.addType(29)
        }
    }
    activate(type,id){
        for(let a=0,la=this.type.length;a<la;a++){
            this.combatant=this.battle.combatantManager.getCombatantIndex(this.tilePosition.x,this.tilePosition.y)
            switch(this.type[a]){
                case 1:
                    if(this.combatant>=0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)&&!this.battle.combatantManager.combatants[this.combatant].spikeImmune()){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            //this.battle.combatantManager.combatants[this.combatant].takeDamage(5,-1,0)
                            //this.battle.combatantManager.combatants[this.combatant].takeDamage(10,-1,0)
                            this.battle.combatantManager.combatants[this.combatant].takeDamage(game.spikeDamage,-1,0)
                        }
                    }
                break
                case 2:
                    if(this.combatant>=0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)&&!this.battle.combatantManager.combatants[this.combatant].spec.includes(33)){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.battle.combatantManager.areaAbstract(0,[10,-1,0],this.tilePosition,[0],[0,1],false,0)
                            this.battle.particleManager.particles.push(new particle(this.layer,this.position.x,this.position.y,2,[20]))
                            this.anim.upPart[a]=false
                        }
                    }
                break
                case 3:
                    if(this.combatant>=0&&!this.battle.combatantManager.combatants[this.combatant].armed&&this.battle.combatantManager.combatants[this.combatant].team!=0){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.battle.combatantManager.combatants[this.combatant].rearm()
                            this.anim.upPart[a]=false
                        }
                    }
                break
                case 4:
                    if(this.combatant>=0&&this.battle.combatantManager.combatants[this.combatant].team==0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.battle.combatantManager.combatants[this.combatant].addBlock(10)
                        }
                    }
                break
                case 5:
                    if(this.combatant>=0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)&&!this.battle.combatantManager.combatants[this.combatant].spec.includes(4)){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.battle.combatantManager.combatants[this.combatant].takeDamage(15,-1,0)
                            this.anim.upPart[a]=false
                        }
                    }
                break
                case 6:
                    if(this.combatant>=0&&this.battle.combatantManager.combatants[this.combatant].id==id&&type==1&&this.battle.combatantManager.combatants[this.combatant].team>0&&!this.battle.combatantManager.combatants[this.combatant].construct&&!this.battle.combatantManager.combatants[this.combatant].support){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            if(this.battle.cardManagers[this.battle.combatantManager.combatants[this.combatant].id].reserve.cards.length>0){
                                this.battle.cardManagers[this.battle.combatantManager.combatants[this.combatant].id].randomEffect(1,8,[])
                            }else{
                                this.battle.cardManagers[this.battle.combatantManager.combatants[this.combatant].id].randomEffect(3,8,[])
                            }
                        }
                    }
                break
                case 7:
                    if(this.combatant>=0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)&&this.battle.combatantManager.combatants[this.combatant].spikeImmune()){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            if(this.battle.combatantManager.combatants[this.combatant].team>0&&!this.battle.combatantManager.combatants[a].construct&&!this.battle.combatantManager.combatants[a].support&&this.battle.combatantManager.combatants[this.combatant].id<this.battle.players&&!this.battle.modded(136)){
                                this.battle.addCurrency(10,this.battle.combatantManager.combatants[this.combatant].id)
                                this.anim.upPart[a]=false
                            }else if(this.battle.combatantManager.combatants[this.combatant].name=='Capitalist'||this.battle.modded(136)){
                                this.battle.combatantManager.summonCombatant(this.tilePosition,findName('Bodyguard',types.combatant),this.battle.combatantManager.combatants[this.combatant].goal.anim.direction)
                                this.anim.upPart[a]=false
                            }
                        }
                    }
                break
                case 8:
                    if(this.combatant>=0&&this.battle.combatantManager.combatants[this.combatant].id==id&&type==1&&this.battle.combatantManager.combatants[this.combatant].team>0&&!this.battle.combatantManager.combatants[this.combatant].construct&&!this.battle.combatantManager.combatants[this.combatant].support){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.battle.drop(this.battle.combatantManager.combatants[this.combatant].id,findName('Burn',types.card),0,constants.playerNumber+1)
                        }
                    }
                break
                case 9:
                    if(this.combatant>=0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.battle.combatantManager.combatants[this.combatant].addBlock(5)
                            this.anim.upPart[a]=false
                        }
                    }
                break
                case 10:
                    if(this.combatant>=0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)&&!this.battle.combatantManager.combatants[this.combatant].spec.includes(11)){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.battle.combatantManager.combatants[this.combatant].statusEffect('Poison',2)
                            this.anim.upPart[a]=false
                        }
                    }
                break
                case 11:
                    if(this.combatant>=0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)&&!this.battle.combatantManager.combatants[this.combatant].spec.includes(11)){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            if(this.battle.turn.main>=this.battle.players){
                                this.battle.combatantManager.combatants[this.combatant].randomStatus(1,[0,1])
                            }else{
                                this.battle.combatantManager.combatants[this.combatant].randomStatusInstant(1,[0,1])
                            }
                            this.anim.upPart[a]=false
                        }
                    }
                break
                case 12:
                    //if(this.combatant>=0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)&&this.battle.combatantManager.combatants[this.combatant].spikeImmune()){
                    if(this.combatant>=0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)&&!this.battle.combatantManager.combatants[this.combatant].spikeImmune()){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.battle.combatantManager.combatants[this.combatant].takeDamage(25,-1,0)
                        }
                    }
                break
                case 13:
                    if(this.combatant>=0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.anim.upPart[a]=false
                            this.addType(1)
                        }
                    }
                break
                case 14:
                    if(this.combatant>=0&&this.battle.combatantManager.combatants[this.combatant].id==id&&type==1&&this.battle.combatantManager.combatants[this.combatant].team>0&&!this.battle.combatantManager.combatants[this.combatant].construct&&!this.battle.combatantManager.combatants[this.combatant].support){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.battle.setEnergy(0,this.battle.combatantManager.combatants[this.combatant].id)
                            this.anim.upPart[a]=false
                        }
                    }
                break
                case 15:
                    if(this.combatant>=0&&this.battle.combatantManager.combatants[this.combatant].id==id&&type==1){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.battle.combatantManager.summonCombatant(this.tilePosition,findName('Management Robot',types.combatant),-150+floor(random(0,6))*60)
                            this.anim.upPart[a]=false
                        }
                    }
                break
                case 16:
                    if(this.combatant>=0&&this.battle.combatantManager.combatants[this.combatant].id==id&&type==1&&this.battle.combatantManager.combatants[this.combatant].team>0&&!this.battle.combatantManager.combatants[this.combatant].construct&&!this.battle.combatantManager.combatants[this.combatant].support){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.anim.upPart[a]=false
                            if(this.battle.cardManagers[this.battle.combatantManager.combatants[this.combatant].id].hand.cards.length>0){
                                this.battle.cardManagers[this.battle.combatantManager.combatants[this.combatant].id].randomEffect(2,14,[])
                            }else if(this.battle.cardManagers[this.battle.combatantManager.combatants[this.combatant].id].reserve.cards.length>0){
                                this.battle.cardManagers[this.battle.combatantManager.combatants[this.combatant].id].randomEffect(1,14,[])
                            }else{
                                this.battle.cardManagers[this.battle.combatantManager.combatants[this.combatant].id].randomEffect(3,14,[])
                            }
                        }
                    }
                break
                case 17:
                    if(this.combatant>=0&&this.battle.combatantManager.combatants[this.combatant].id==id&&type==1){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.battle.combatantManager.combatants[this.combatant].life=0
                        }
                    }
                break
                case 18:
                    if(this.combatant>=0&&this.battle.combatantManager.combatants[this.combatant].id==id&&type==1&&this.battle.combatantManager.combatants[this.combatant].team>0&&!this.battle.combatantManager.combatants[this.combatant].construct&&!this.battle.combatantManager.combatants[this.combatant].support){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            let amount=this.battle.cardManagers[this.battle.combatantManager.combatants[this.combatant].id].hand.cards.length
                            this.battle.cardManagers[this.battle.combatantManager.combatants[this.combatant].id].allEffect(2,2)
                            this.battle.cardManagers[this.battle.combatantManager.combatants[this.combatant].id].draw(amount)
                        }
                    }
                break
                case 20:
                    if(this.combatant>=0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)&&this.battle.combatantManager.combatants[this.combatant].team>0&&!this.battle.combatantManager.combatants[a].construct&&!this.battle.combatantManager.combatants[a].support){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            //this.battle.combatantManager.combatants[this.combatant].takeDamage(5,-1,0)
                            //this.battle.combatantManager.combatants[this.combatant].takeDamage(10,-1,0)
                            this.battle.combatantManager.combatants[this.combatant].takeDamage(game.spikeDamage,-1,0)
                        }
                    }
                break
                case 21:
                    if(this.combatant>=0&&this.battle.combatantManager.combatants[this.combatant].id==id&&type==1&&this.battle.combatantManager.combatants[this.combatant].team>0&&!this.battle.combatantManager.combatants[this.combatant].construct&&!this.battle.combatantManager.combatants[this.combatant].support){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.battle.combatantManager.combatants[this.combatant].metal+=3
                            this.anim.upPart[a]=false
                        }
                    }
                break
                case 23:
                    //if(this.combatant>=0&&this.battle.combatantManager.combatants[this.combatant].id==id&&type==1&&!this.battle.combatantManager.combatants[this.combatant].spec.includes(2)){
                    if(this.combatant>=0&&this.battle.combatantManager.combatants[this.combatant].id==id&&type==1){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            //this.battle.combatantManager.combatants[this.combatant].takeDamage(25,0)
                            //this.battle.combatantManager.combatants[this.combatant].takeDamage(1000,0)
                            this.battle.combatantManager.combatants[this.combatant].loseHealth(100,0)
                        }
                    }
                break
                case 25:
                    if(this.combatant>=0&&this.battle.combatantManager.combatants[this.combatant].id==id&&type==1){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.battle.combatantManager.summonCombatant(this.tilePosition,findName('Glitch',types.combatant),-150+floor(random(0,6))*60)
                            this.anim.upPart[a]=false
                        }
                    }
                break
                case 27:
                    if(this.combatant>=0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)&&this.battle.combatantManager.combatants[this.combatant].spikeImmune()){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            if(this.battle.combatantManager.combatants[this.combatant].team!=0){
                                this.battle.combatantManager.combatants[this.combatant].takeDamage(10,-1)
                            }
                            this.battle.combatantManager.areaAbstract(0,[10,-1,0],this.tilePosition,[2,0],[0,1],false,0)
                            this.battle.particleManager.particles.push(new particle(this.layer,this.position.x,this.position.y,2,[20]))
                            this.anim.upPart[a]=false
                        }
                    }
                break
                case 28:
                    if(this.combatant>=0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)&&this.battle.combatantManager.combatants[this.combatant].team>0&&!this.battle.combatantManager.combatants[a].construct&&!this.battle.combatantManager.combatants[a].support){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            //this.battle.combatantManager.combatants[this.combatant].takeDamage(5,-1,0)
                            //this.battle.combatantManager.combatants[this.combatant].takeDamage(10,-1,0)
                            this.battle.combatantManager.combatants[this.combatant].takeDamage(game.spikeDamage,-1,0)
                            this.battle.combatantManager.combatants[this.combatant].statusEffect(`Vulnerable`,1)
                        }
                    }
                break
                case 29:
                    if(this.combatant>=0&&this.battle.combatantManager.combatants[this.combatant].id==id&&type==1){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            this.battle.combatantManager.summonCombatant(this.tilePosition,findName('Bolt',types.combatant),-150+floor(random(0,6))*60)
                            this.anim.upPart[a]=false
                        }
                    }
                break
                case 30:
                    if(this.combatant>=0&&(this.battle.combatantManager.combatants[this.combatant].team==0&&type==0||this.battle.combatantManager.combatants[this.combatant].id==id&&type==1)&&this.battle.combatantManager.combatants[this.combatant].spikeImmune()){
                        if(!this.battle.combatantManager.combatants[this.combatant].checkTile()){
                            //this.battle.combatantManager.combatants[this.combatant].takeDamage(5,-1,0)
                            //this.battle.combatantManager.combatants[this.combatant].statusEffect(`Take Per Turn`,5)
                            this.battle.combatantManager.combatants[this.combatant].statusEffect(`Take Per Turn`,10)
                        }
                    }
                break
            }
        }
    }
    tick(){
        for(let a=0,la=this.type.length;a<la;a++){
            switch(this.type[a]){
                case 22:
                    this.battle.combatantManager.areaAbstract(0,[5,-1,0],this.tilePosition,[0],[0,1],false,0)
                    this.battle.particleManager.particles.push(new particle(this.layer,this.position.x,this.position.y,2,[15]))
                    this.anim.upPart[a]=false
                break
                case 24:
                    this.addType(23)
                    this.anim.upPart[a]=false
                break
                case 26:
                    this.addType(24)
                    this.anim.upPart[a]=false
                break
            }
        }
    }
    customActivate(type,effect){
        this.combatant=this.battle.combatantManager.getCombatantIndex(this.tilePosition.x,this.tilePosition.y)
        for(let a=0,la=this.type.length;a<la;a++){
            switch(this.type[a]){
                case 19:
                    if(this.combatant>=0){
                        let occupant=this.battle.combatantManager.combatants[this.combatant]
                        switch(type){
                            case 0:
                                occupant.takeDamage(effect[0],effect[1])
                            break
                            case 1:
                                occupant.heal(effect[0])
                            break
                            case 2:
                                occupant.goal.anim.direction=-30+floor(random(0,6))*60
                            break
                            case 3:
                                occupant.statusEffect('Strength',effect[0])
                            break
                            case 4:
                                occupant.statusEffect('Dexterity',effect[0])
                            break
                            case 5:
                                occupant.statusEffect('Poison',effect[0])
                            break
                            case 6:
                                occupant.statusEffect('Regeneration',effect[0])
                            break
                            case 7:
                                if(occupant.team==0){
                                    occupant.takeDamage(effect[0],effect[1])
                                }
                            break
                            case 8:
                                if(occupant.team==0){
                                    occupant.statusEffect('Poison',effect[0])
                                }
                            break
                            case 9:
                                if(occupant.team==0){
                                    occupant.takeDamage(effect[0],effect[1])
                                    this.anim.upPart[a]=false
                                }
                            break
                        }
                    }
                break
            }
        }
    }
    fireAttack(){
        for(let a=0,la=this.fire.length;a<la;a++){
            if(this.fire[a]>0){
                this.combatant=this.battle.combatantManager.getCombatantIndex(this.tilePosition.x,this.tilePosition.y)
                if(this.combatant>=0){
                    this.battle.combatantManager.combatants[this.combatant].takeDamage(this.fire[a],-1,0)
                }
                this.battle.particleManager.particles.push(new particle(this.layer,this.position.x,this.position.y,10+a*7,[10]))
                this.fire[a]=0
                if(this.combatant>=0&&this.combatant<this.battle.players){
                    this.battle.cardManagers[this.combatant].trueAllGroupEffectArgs(65,[[10572,10762,11612]])
                }
            }
        }
    }
    target(type,direction,origin){
        this.targetted[type][direction]=true
        this.targetted[type][12]=true
        if(origin!=undefined&&origin.spec.includes(7)){
            this.submark[constrain(floor((type-1)/2),0,1)]=true
        }
    }
    warn(type){
        this.submark[type]=true
    }
    indescriptTarget(type){
        this.targetted[type][12]=true
    }
    unTarget(){
        for(let a=0,la=this.targetted.length;a<la;a++){
            for(let b=0,lb=this.targetted[a].length;b<lb;b++){
                this.targetted[a][b]=false
            }
        }
        for(let a=0,la=this.submark.length;a<la;a++){
            this.submark[a]=false
        }
    }
    removeType(index){
        this.type.splice(index,1)
        this.anim.part.splice(index,1)
        this.anim.upPart.splice(index,1)
    }
    clearTypes(){
        for(let a=0,la=this.type.length;a<la;a++){
            this.removeType(a)
            a--
            la--
        }
    }
    addType(type){
        if(!this.type.includes(type)){
            switch(type){
                case 19:
                    this.type.splice(0,0,type)
                    this.anim.part.splice(0,0,0)
                    this.anim.upPart.splice(0,0,true)
                break
                default:
                    this.type.push(type)
                    this.anim.part.push(0)
                    this.anim.upPart.push(true)
                break
            }
            switch(type){
                case 19:
                    if(this.battle.turn.main<this.battle.players){
                        this.battle.cardManagers[this.battle.turn.main].discard.allEffectArgs(44,[7893])
                        this.battle.cardManagers[this.battle.turn.main].reserve.allEffectArgs(44,[7893])
                    }
                break
            }
        }
    }
    display(){
        this.layer.push()
        this.layer.translate(this.position.x,this.position.y)
        if(this.occupied==1&&!this.battle.modded(170)){
            this.layer.fill(70,75,80,this.fade)
        }else{
            this.layer.fill(90,95,100,this.fade)
        }
        this.layer.noStroke()
        regPoly(this.layer,0,0,6,40,18,0)
        for(let a=0,la=this.type.length;a<la;a++){
            this.layer.noStroke()
            switch(this.type[a]){
                case 1:
                    this.layer.fill(190,195,200,this.fade*this.anim.part[a])
                    for(let b=0,lb=9;b<lb;b++){
                        for(let c=0,lc=9-b%2-max(3,abs(b-4))*2;c<lc;c++){
                            this.layer.triangle(-2+10-lc*10+c*20,2+3/2-lb*3/2+b*3,2+10-lc*10+c*20,2+3/2-lb*3/2+b*3,10-lc*10+c*20,-3+3/2-lb*3/2+b*3)
                        }
                    }
                break
                case 2:
                    this.layer.fill(60,this.fade*this.anim.part[a])
                    this.layer.rect(0,-2,24,4)
                    this.layer.ellipse(0,-4,24,8)
                    this.layer.ellipse(0,0,24,8)
                    this.layer.fill(150,50,50,this.fade*this.anim.part[a])
                    this.layer.rect(0,-5,12,2)
                    this.layer.ellipse(0,-6,12,4)
                    this.layer.ellipse(0,-4,12,4)
                break
                case 3:
                    if(this.anim.part[a]>0){
                        this.layer.rotate(90+a*15)
                        this.layer.image(graphics.minor[2],5-20*this.fade*this.anim.part[a],-25*this.fade*this.anim.part[a],40*this.fade*this.anim.part[a],50*this.fade*this.anim.part[a])
                        //this.layer.image(graphics.minor[1],5-20*this.fade*this.anim.part[a],-25*this.fade*this.anim.part[a],40*this.fade*this.anim.part[a],50*this.fade*this.anim.part[a])
                        this.layer.rotate(-90-a*15)
                    }
                break
                case 4:
                    this.layer.fill(40,this.fade*this.anim.part[a])
                    for(let b=0,lb=5;b<lb;b++){
                        this.layer.rect(-14+b*7,4,6,8,2)
                    }
                    for(let b=0,lb=4;b<lb;b++){
                        this.layer.rect(-10.5+b*7,-6,6,8,2)
                    }
                break
                case 5:
                    this.layer.fill(120,80,40,this.fade*this.anim.part[a])
                    this.layer.rect(0,0,36,12,4)
                    this.layer.fill(90,60,30,this.fade*this.anim.part[a])
                    this.layer.rect(-9,0,12,10,2)
                    this.layer.rect(9,0,12,10,2)
                    this.layer.fill(200,this.fade*this.anim.part[a])
                    this.layer.triangle(-14,-4.5,-10,-4.5,-12,-12)
                    this.layer.triangle(-14,4.5,-10,4.5,-12,-3)
                    this.layer.triangle(14,-4.5,10,-4.5,12,-12)
                    this.layer.triangle(14,4.5,10,4.5,12,-3)
                    this.layer.triangle(-8,-4.5,-4,-4.5,-6,-12)
                    this.layer.triangle(-8,4.5,-4,4.5,-6,-3)
                    this.layer.triangle(8,-4.5,4,-4.5,6,-12)
                    this.layer.triangle(8,4.5,4,4.5,6,-3)
                break
                case 6:
                    this.layer.fill(130,235,30,this.fade*this.anim.part[a])
                    this.layer.ellipse(0,0,48,24)
                break
                case 7:
                    this.layer.fill(200,200,180,this.fade*this.anim.part[a])
                    this.layer.ellipse(0,1,24,12)
                    this.layer.rect(0,0,24,2)
                    this.layer.translate(0,-1)
                    this.layer.scale(1,0.5)
                    this.layer.rotate(this.pivot*360)
                    this.layer.fill(240,240,220,this.fade*this.anim.part[a])
                    //this.layer.ellipse(0,0,24,12)
                    this.layer.ellipse(0,0,24)
                    this.layer.fill(220,220,200,this.fade*this.anim.part[a])
                    //this.layer.ellipse(0,0,15,7.5)
                    this.layer.ellipse(0,0,15)
                    this.layer.fill(255,255,100,this.fade*this.anim.part[a])
                    this.layer.ellipse(0,0,6)
                    this.layer.triangle(-1.5,-4.5,1.5,-4.5,0,-10.5)
                    this.layer.triangle(-1.5,4.5,1.5,4.5,0,10.5)
                break
                case 8:
                    this.layer.fill(60,this.fade*this.anim.part[a])
                    this.layer.ellipse(0,0,48,24)
                    this.layer.fill(255,100,0,this.fade*this.anim.part[a])
                    let size=0.9+0.1*lsin(game.timer*10)
                    this.layer.ellipse(0,0,10*size,5*size)
                    this.layer.ellipse(0,-8,10*size,5*size)
                    this.layer.ellipse(0,8,10*size,5*size)
                    this.layer.ellipse(-12,-4,10*size,5*size)
                    this.layer.ellipse(-12,4,10*size,5*size)
                    this.layer.ellipse(12,-4,10*size,5*size)
                    this.layer.ellipse(12,4,10*size,5*size)
                break
                case 9:
                    this.layer.fill(180,20,120,this.fade*this.anim.part[a]*0.2)
					this.layer.stroke(180,20,120,this.fade*this.anim.part[a])
					this.layer.strokeWeight(3)
                    regPoly(this.layer,0,0,7,15,15,game.timer*2)
                break
                case 10:
                    this.layer.fill(150,255,100,this.fade*this.anim.part[a])
                    this.layer.ellipse(0,0,40,20)
                    for(let a=0,la=10;a<la;a++){
                        this.layer.ellipse(cos(a*36)*20,sin(a*36)*10,16,8)
                    }
                break
                case 11:
                    this.layer.fill(100,60,20,this.fade*this.anim.part[a])
                    //this.layer.triangle(-16,0,16,0,0,-12)
                    this.layer.triangle(-16,2,16,2,0,-10)
                break
                case 12:
                    this.layer.stroke(180,this.fade*this.anim.part[a])
                    this.layer.strokeWeight(1)
                    this.layer.noFill()
                    for(let b=0,lb=11;b<lb;b++){
                        this.layer.ellipse(-20+b*4,3+(b*2.5+b*b*0.5)%4,6,6)
                    }
                break
                case 13:
                    this.layer.fill(200,40,40,this.fade*this.anim.part[a])
                    this.layer.triangle(-2,2,2,2,0,-3)
                break
                case 14:
                    this.layer.fill(0,this.fade*this.anim.part[a])
                    this.layer.ellipse(0,0,32,16)
                    for(let a=0,la=6;a<la;a++){
                        this.layer.ellipse(cos(a*60)*16,sin(a*60)*8,20,10)
                    }
                break
                case 15:
                    this.layer.fill(120,this.fade*this.anim.part[a])
                    this.layer.stroke(100,this.fade*this.anim.part[a])
                    this.layer.strokeWeight(3)
                    this.layer.ellipse(0,0,36,18)
                    this.layer.line(-12,-6,12,6)
                    this.layer.line(-12,6,12,-6)
                break
                case 16:
                    this.layer.fill(240,this.fade*this.anim.part[a])
                    //regStar(this.layer,0,0,10,32,16,8,4,0)
                    regStar(this.layer,0,0,10,30,15,8,4,0)
                break
                case 17:
                    this.layer.stroke(180,0,0,this.fade*this.anim.part[a])
                    this.layer.strokeWeight(2)
                    this.layer.line(-16,-8,16,-8)
                    this.layer.line(-16,-8,-16,8)
                    this.layer.line(-16,8,16,8)
                    this.layer.line(16,-8,16,8)
                    this.layer.line(-16,-8,16,8)
                    this.layer.line(-16,8,16,-8)
                break
                case 18:
                    this.layer.fill(190,this.fade*this.anim.part[a])
                    this.layer.rect(-8,-2,6,8)
                    this.layer.rect(8,2,6,8)
                    this.layer.triangle(-16,2,0,2,-8,8)
                    this.layer.triangle(16,-2,0,-2,8,-8)
                break
                case 19:
                    if(this.anim.part[a]>0){
                        this.layer.image(graphics.minor[0],-30*this.fade*this.anim.part[a],-18*this.fade*this.anim.part[a],60*this.fade*this.anim.part[a],36*this.fade*this.anim.part[a])
                    }
                break
                case 20:
                    this.layer.fill(160,165,170,this.fade*this.anim.part[a])
                    for(let b=0,lb=9;b<lb;b++){
                        for(let c=0,lc=9-b%2-max(3,abs(b-4))*2;c<lc;c++){
                            this.layer.triangle(-2+10-lc*10+c*20,2+3/2-lb*3/2+b*3,2+10-lc*10+c*20,2+3/2-lb*3/2+b*3,10-lc*10+c*20,-3+3/2-lb*3/2+b*3)
                        }
                    }
                    this.layer.fill(150,255,175,this.fade*this.anim.part[a])
                    for(let b=0,lb=9;b<lb;b++){
                        for(let c=0,lc=9-b%2-max(3,abs(b-4))*2;c<lc;c++){
                            this.layer.triangle(-1.5+10-lc*10+c*20,3/2-lb*3/2+b*3,1.5+10-lc*10+c*20,3/2-lb*3/2+b*3,10-lc*10+c*20,-3+3/2-lb*3/2+b*3)
                        }
                    }
                break
                case 21:
                    this.layer.fill(140,this.fade*this.anim.part[a])
                    this.layer.ellipse(0,0,30)
                    this.layer.fill(255,205,105,this.fade*this.anim.part[a])
                    this.layer.ellipse(-7,-5,6.5)
                    this.layer.ellipse(8,-4,7.5)
                    this.layer.ellipse(-4,8,7)
                    this.layer.ellipse(6,6,6)
                break
                case 22:
                    this.layer.fill(140,this.fade*this.anim.part[a])
                    this.layer.rect(0,0,12,12,3)
                    this.layer.fill(200,50,50,this.fade*this.anim.part[a])
                    this.layer.rect(0,0,6,6,2)
                    this.layer.fill(255,50,50,this.fade*this.anim.part[a])
                    this.layer.rect(0,0,4,4,2)
                break
                case 23:
                    this.layer.stroke(100,0,0,this.fade*this.anim.part[a])
                    this.layer.strokeWeight(2)
                    this.layer.noFill()
                    this.layer.ellipse(0,0,24,24)
                    /*this.layer.line(-12,0,-18,0)
                    this.layer.line(-12,0,-18,-6)
                    this.layer.line(-12,0,-18,6)
                    this.layer.line(12,0,18,0)
                    this.layer.line(12,0,18,-6)
                    this.layer.line(12,0,18,6)
                    this.layer.line(0,-7.5,0,3)
                    this.layer.point(0,7.5)*/
                    this.layer.line(-7,-2,-3,2)
                    this.layer.line(-7,2,-3,-2)
                    this.layer.line(7,-2,3,2)
                    this.layer.line(7,2,3,-2)
                break
                case 24:
                    this.layer.stroke(255,100,100,this.fade*this.anim.part[a])
                    this.layer.strokeWeight(2)
                    this.layer.noFill()
                    this.layer.ellipse(0,0,24,24)
                    /*this.layer.line(-12,0,-18,0)
                    this.layer.line(-12,0,-18,-6)
                    this.layer.line(-12,0,-18,6)
                    this.layer.line(12,0,18,0)
                    this.layer.line(12,0,18,-6)
                    this.layer.line(12,0,18,6)
                    this.layer.line(0,-12,0,-6)
                    this.layer.line(0,-12,-6,-6)
                    this.layer.line(0,-12,6,-6)
                    this.layer.line(0,12,0,6)
                    this.layer.line(0,12,-6,6)
                    this.layer.line(0,12,6,6)*/
                    this.layer.line(-7,-2,-3,2)
                    this.layer.line(-7,2,-3,-2)
                    this.layer.line(7,-2,3,2)
                    this.layer.line(7,2,3,-2)
                break
                case 25:
                    let color=[[200,0,255],[0,100,200],[0,150,255],[255,150,50],[255,75,255],[50,255,50],[125,255,125],[255,255,100],[180,180,180],[255,100,100]][floor((game.timer+this.tilePosition.x*64+this.tilePosition.y*27)/15)%10]
                    this.layer.fill(...color,this.fade*this.anim.part[a])
                    this.layer.ellipse(0,0,8)
                    color=[[200,0,255],[0,100,200],[0,150,255],[255,150,50],[255,75,255],[50,255,50],[125,255,125],[255,255,100],[180,180,180],[255,100,100]][floor((game.timer+this.tilePosition.x*64+this.tilePosition.y*27)/15+5)%10]
                    this.layer.fill(...color,this.fade*this.anim.part[a])
                    this.layer.quad(0,-3,-3,0,0,3,3,0)
                break
                case 26:
                    this.layer.stroke(255,200,200,this.fade*this.anim.part[a])
                    this.layer.strokeWeight(2)
                    this.layer.noFill()
                    this.layer.ellipse(0,0,24,24)
                    /*this.layer.line(-12,0,-18,0)
                    this.layer.line(-12,0,-18,-6)
                    this.layer.line(-12,0,-18,6)
                    this.layer.line(12,0,18,0)
                    this.layer.line(12,0,18,-6)
                    this.layer.line(12,0,18,6)
                    this.layer.line(0,-12,0,-6)
                    this.layer.line(0,-12,-6,-6)
                    this.layer.line(0,-12,6,-6)
                    this.layer.line(0,12,0,6)
                    this.layer.line(0,12,-6,6)
                    this.layer.line(0,12,6,6)*/
                    this.layer.line(-7,-2,-3,2)
                    this.layer.line(-7,2,-3,-2)
                    this.layer.line(7,-2,3,2)
                    this.layer.line(7,2,3,-2)
                break
                case 27:
                    this.layer.fill(60,this.fade*this.anim.part[a])
                    this.layer.rect(0,-2,24,4)
                    this.layer.ellipse(0,-4,24,8)
                    this.layer.ellipse(0,0,24,8)
                    this.layer.fill(150,50,50,this.fade*this.anim.part[a])
                    regPoly(this.layer,0,-4,6,6,2,0)
                break
                case 28:
                    this.layer.fill(160,165,170,this.fade*this.anim.part[a])
                    for(let b=0,lb=9;b<lb;b++){
                        for(let c=0,lc=9-b%2-max(3,abs(b-4))*2;c<lc;c++){
                            this.layer.triangle(-2+10-lc*10+c*20,2+3/2-lb*3/2+b*3,2+10-lc*10+c*20,2+3/2-lb*3/2+b*3,10-lc*10+c*20,-3+3/2-lb*3/2+b*3)
                        }
                    }
                    this.layer.fill(150,100,175,this.fade*this.anim.part[a])
                    for(let b=0,lb=9;b<lb;b++){
                        for(let c=0,lc=9-b%2-max(3,abs(b-4))*2;c<lc;c++){
                            this.layer.triangle(-1.5+10-lc*10+c*20,3/2-lb*3/2+b*3,1.5+10-lc*10+c*20,3/2-lb*3/2+b*3,10-lc*10+c*20,-3+3/2-lb*3/2+b*3)
                        }
                    }
                break
                case 29:
                    this.layer.fill(200,255,255,this.fade*this.anim.part[a])
                    this.layer.ellipse(0,0,8)
                    this.layer.fill(100,255,255,this.fade*this.anim.part[a])
                    this.layer.quad(0,-3,-3,0,0,3,3,0)
                break
                case 30:
                    this.layer.fill(175,125,115,this.fade*this.anim.part[a])
                    for(let b=0,lb=9;b<lb;b++){
                        for(let c=0,lc=9-b%2-max(3,abs(b-4))*2;c<lc;c++){
                            this.layer.triangle(-2+10-lc*10+c*20,2+3/2-lb*3/2+b*3,2+10-lc*10+c*20,2+3/2-lb*3/2+b*3,10-lc*10+c*20,3/2-lb*3/2+b*3)
                            this.layer.triangle(-1+10-lc*10+c*20,2+3/2-lb*3/2+b*3,1+10-lc*10+c*20,2+3/2-lb*3/2+b*3,10-lc*10+c*20,-5+3/2-lb*3/2+b*3)
                        }
                    }
                break
            }
        }
        this.layer.pop()
    }
    displayEffects(){
        this.layer.push()
        this.layer.translate(this.position.x,this.position.y)
        let stack=0
        if(this.anim.reinforce>0){
            this.layer.stroke(255,50,50,this.fade*this.anim.reinforce)
            this.layer.strokeWeight(2)
            this.layer.line(-constants.targetRadius/4,-constants.targetRadius/4,constants.targetRadius/4,constants.targetRadius/4)
            this.layer.line(-constants.targetRadius/4,constants.targetRadius/4,constants.targetRadius/4,-constants.targetRadius/4)
        }
        if(this.anim.submark[0]>0){
            this.layer.stroke(255,50,50,this.fade*this.anim.submark[0])
            this.layer.strokeWeight(2)
            this.layer.noFill()
            regTriangle(this.layer,0,0,constants.targetRadius/2,constants.targetRadius/2,60)
            this.layer.line(0,-constants.targetRadius/24,0,-constants.targetRadius/6)
            this.layer.strokeWeight(3)
            this.layer.point(0,constants.targetRadius/12)
        }
        if(this.anim.submark[1]>0){
            this.layer.stroke(255,200,50,this.fade*this.anim.submark[1])
            this.layer.strokeWeight(2)
            this.layer.noFill()
            regTriangle(this.layer,0,0,constants.targetRadius/2,constants.targetRadius/2,60)
            this.layer.line(0,-constants.targetRadius/24,0,-constants.targetRadius/6)
            this.layer.strokeWeight(3)
            this.layer.point(0,constants.targetRadius/12)
        }
        if(this.anim.fire[0]>0){
            this.layer.stroke(255,50,50,this.fade*this.anim.fire[0])
            this.layer.strokeWeight(2)
            this.layer.line(-constants.targetRadius/2,-constants.targetRadius/4,0,constants.targetRadius*3/8)
            this.layer.line(constants.targetRadius/2,-constants.targetRadius/4,0,constants.targetRadius*3/8)
            this.layer.fill(255,50,50,this.fade*this.anim.fire[0])
            this.layer.noStroke()
            this.layer.textSize(12)
            this.layer.text(this.fire[0],0,-constants.targetRadius/8)
        }
        if(this.anim.fire[1]>0){
            this.layer.noFill()
            this.layer.stroke(255,50,50,this.fade*this.anim.fire[1])
            this.layer.strokeWeight(2)
            this.layer.ellipse(0,0,constants.targetRadius*3/4,constants.targetRadius*3/4)
            this.layer.line(0,-constants.targetRadius/4,0,-constants.targetRadius*3/8)
            this.layer.line(0,constants.targetRadius/4,0,constants.targetRadius*3/8)
            this.layer.line(-constants.targetRadius/4,0,-constants.targetRadius*3/8,0)
            this.layer.line(constants.targetRadius/4,0,constants.targetRadius*3/8,0)
            this.layer.fill(255,50,50,this.fade*this.anim.fire[1])
            this.layer.noStroke()
            this.layer.textSize(12)
            this.layer.text(this.fire[1],0,0)
        }
        if(this.anim.target[0][12]>0){
            this.layer.noFill()
            this.layer.stroke(200,this.fade*this.anim.target[0][12])
            this.layer.strokeWeight(2)
            this.layer.ellipse(0,0,constants.targetRadius*2)
            for(let a=0,la=12;a<la;a++){
                if(this.anim.target[0][a]>0){
                    this.layer.stroke(200,this.fade*this.anim.target[0][a])
                    this.layer.line(cos(constants.cycle[a])*constants.targetRadius,sin(constants.cycle[a])*constants.targetRadius,cos(constants.cycle[a])*constants.targetRadius*0.6,sin(constants.cycle[a])*constants.targetRadius*0.6)
                }
            }
            stack++
        }
        if(this.anim.target[1][12]>0){
            this.layer.noFill()
            this.layer.stroke(255,50,50,this.fade*this.anim.target[1][12])
            this.layer.strokeWeight(2)
            this.layer.ellipse(0,0,constants.targetRadius*2+stack*4)
            for(let a=0,la=12;a<la;a++){
                if(this.anim.target[1][a]>0){
                    this.layer.stroke(255,50,50,this.fade*this.anim.target[1][a])
                    this.layer.line(cos(constants.cycle[a])*(constants.targetRadius+stack*2),sin(constants.cycle[a])*(constants.targetRadius+stack*2),cos(constants.cycle[a])*(constants.targetRadius*0.6+stack*2),sin(constants.cycle[a])*(constants.targetRadius*0.6+stack*2))
                }
            }
            stack++
        }
        if(this.anim.target[2][12]>0){
            this.layer.noFill()
            this.layer.stroke(200,0,0,this.fade*this.anim.target[2][12])
            this.layer.strokeWeight(2)
            this.layer.ellipse(0,0,constants.targetRadius*2+stack*4)
            for(let a=0,la=12;a<la;a++){
                if(this.anim.target[2][a]>0){
                    this.layer.stroke(200,0,0,this.fade*this.anim.target[2][a])
                    this.layer.line(cos(constants.cycle[a])*(constants.targetRadius+stack*2),sin(constants.cycle[a])*(constants.targetRadius+stack*2),cos(constants.cycle[a])*(constants.targetRadius*0.6+stack*2),sin(constants.cycle[a])*(constants.targetRadius*0.6+stack*2))
                }
            }
            stack++
        }
        if(this.anim.target[3][12]>0){
            this.layer.noFill()
            this.layer.stroke(255,200,50,this.fade*this.anim.target[3][12])
            this.layer.strokeWeight(2)
            this.layer.ellipse(0,0,constants.targetRadius*2+stack*4)
            for(let a=0,la=12;a<la;a++){
                if(this.anim.target[3][a]>0){
                    this.layer.stroke(255,200,50,this.fade*this.anim.target[3][a])
                    this.layer.line(cos(constants.cycle[a])*(constants.targetRadius+stack*2),sin(constants.cycle[a])*(constants.targetRadius+stack*2),cos(constants.cycle[a])*(constants.targetRadius*0.6+stack*2),sin(constants.cycle[a])*(constants.targetRadius*0.6+stack*2))
                }
            }
            stack++
        }
        if(this.anim.target[4][12]>0){
            this.layer.noFill()
            this.layer.stroke(200,150,0,this.fade*this.anim.target[4][12])
            this.layer.strokeWeight(2)
            this.layer.ellipse(0,0,constants.targetRadius*2+stack*4)
            for(let a=0,la=12;a<la;a++){
                if(this.anim.target[4][a]>0){
                    this.layer.stroke(200,150,0,this.fade*this.anim.target[4][a])
                    this.layer.line(cos(constants.cycle[a])*(constants.targetRadius+stack*2),sin(constants.cycle[a])*(constants.targetRadius+stack*2),cos(constants.cycle[a])*(constants.targetRadius*0.6+stack*2),sin(constants.cycle[a])*(constants.targetRadius*0.6+stack*2))
                }
            }
            stack++
        }
        this.layer.pop()
    }
    update(){
        this.tilePosition.x=round(this.tilePosition.x)
        this.tilePosition.y=round(this.tilePosition.y)
        for(let a=0,la=this.anim.target.length;a<la;a++){
            for(let b=0,lb=this.anim.target[a].length;b<lb;b++){
                this.anim.target[a][b]=smoothAnim(this.anim.target[a][b],this.targetted[a][b],0,1,5)
            }
        }
        this.anim.reinforce=smoothAnim(this.anim.reinforce,this.reinforce,0,1,5)
        for(let a=0,la=this.anim.fire.length;a<la;a++){
            this.anim.fire[a]=smoothAnim(this.anim.fire[a],this.fire[a]>0,0,1,5)
        }
        for(let a=0,la=this.anim.submark.length;a<la;a++){
            this.anim.submark[a]=smoothAnim(this.anim.submark[a],this.submark[a]>0,0,1,5)
        }
        for(let a=0,la=this.anim.part.length;a<la;a++){
            this.anim.part[a]=smoothAnim(this.anim.part[a],this.anim.upPart[a],0,1,5)
        }
        for(let a=0,la=this.anim.part.length;a<la;a++){
            if(this.anim.part[a]<=0&&!this.anim.upPart[a]){
                this.removeType(a)
                a--
                la--
            }
        }
    }
    displayCoordinate(coordinateAnim){
        this.layer.textSize(12)
        this.layer.fill(255,this.fade*coordinateAnim)
        this.layer.stroke(0,this.fade*coordinateAnim)
        this.layer.strokeWeight(1)
        this.layer.text((this.tilePosition.x+1-this.offset.x)+','+(this.tilePosition.y+1-this.offset.y),this.position.x,this.position.y)
    }
}