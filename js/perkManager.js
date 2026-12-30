class perkManager{
    constructor(layer,battle,player){
        this.layer=layer
        this.battle=battle
        this.player=player
        this.perks=[]
        this.set=[]

        this.complete=false
        this.selected=-1
    }
    assemble(){
        this.getPosKey()
        this.set=[]
        let possible=[0,1,2,17,18,29,37]
        if(this.player==1){
            possible.splice(possible.indexOf(this.battle.perkManagers[0].set[0]),1)
        }
        this.set.push(randin(possible))
        /*
        5 Max HP
        200 Currency
        Relic
        Weak Elite
        Capsule
        Upgrade Basics
        */
        possible=[4,6,7,12,19,30]
        if(this.player==1){
            possible.splice(possible.indexOf(this.battle.perkManagers[0].set[1]),1)
        }
        this.set.push(randin(possible))
        /*
        Upgrade
        Remove
        Transform
        Edition
        Cheapen
        Colorless Card
        */
        possible=[
            8,9,10,20,31,35,
            21,22,23,26,33,36
        ]
        /*
        Max HP /
            400 Currency
            Rare Relic
            Rare Card
            Mosaic
            Upgrade 2
            Transform 2
        Curse /
            400 Currency
            Rare Relic
            Rare Card
            Mosaic
            Upgrade 2
            Transform 2
        */
        if(this.set.includes(4)){
            possible.splice(possible.indexOf(31),1)
            possible.splice(possible.indexOf(33),1)
        }
        if(this.set.includes(7)){
            possible.splice(possible.indexOf(35),1)
            possible.splice(possible.indexOf(36),1)
        }
        if(this.player==1&&possible.includes(this.battle.perkManagers[0].set[2])){
            possible.splice(possible.indexOf(this.battle.perkManagers[0].set[2]),1)
        }
        this.set.push(randin(possible))
        //let set=[
            //[0,1,2,17,18,29][floor(random(0,6))],
            //[4,6,7,12,19,30][floor(random(0,6))],
            /*[
                8,9,10,20,31,35,
                21,22,23,26,33,36,
            ][floor(random(0,8))]*/
        //]
        //set=[18,19,20]
        this.set.forEach(item=>this.addPerk(item))
        if(variants.mtg){
            let base=this.battle.energy.base[this.player]
            let active=[]
            for(let a=0,la=base.length;a<la;a++){
                if(!active.includes(base[a])){
                    active.push(base[a])
                }
            }
            if(active.length<=2){
                this.addPerk(15)
            }
        }
    }
    getPosKey(){
        this.posKey=0.5-this.battle.players*0.5+this.player*2
    }
    addPerk(type){
        this.perks.forEach(perk=>perk.position.x-=75)
        this.perks.push(new perk(this.layer,this.battle.players-1-this.player,this.layer.width/2+this.perks.length*75,this.layer.height/4+this.posKey*60,type))
    }
    getPerk(type){
        switch(type){
            case 0:
                this.complete=true
                this.battle.combatantManager.combatants[this.player].gainMaxHP(5)
            break
            case 1:
                this.complete=true
                this.battle.addCurrency(200,this.player)
            break
            case 2:
                this.complete=true
                //this.battle.relicManager.addSetRelic(floor(random(0,2)),this.player)
                this.battle.overlayManager.overlays[185][this.player].active=true
                //this.battle.overlayManager.overlays[185][this.player].activate([floor(random(0,2)),floor(random(0,2)),floor(random(0,2))])
                this.battle.overlayManager.overlays[185][this.player].activate([0,0,0])
            break
            case 3:
                this.complete=true
                for(let a=0,la=this.battle.itemManager.items[this.player].length-1;a<la;a++){
                    this.battle.itemManager.addSetItem(floor(random(0,2)),this.player)
                }
            break
            case 4:
                this.battle.overlayManager.overlays[5][this.player].active=true
                this.battle.overlayManager.overlays[5][this.player].activate()
            break
            case 5:
                this.battle.overlayManager.overlays[3][this.player].active=true
                this.battle.overlayManager.overlays[3][this.player].activate([0,3,0])
                //this.battle.overlayManager.overlays[3][this.player].activate([0,1,0])
            break
            case 6:
                this.battle.overlayManager.overlays[6][this.player].active=true
                this.battle.overlayManager.overlays[6][this.player].activate()
            break
            case 7:
                this.battle.overlayManager.overlays[9][this.player].active=true
                this.battle.overlayManager.overlays[9][this.player].activate()
            break
            case 8:
                this.complete=true
                this.battle.combatantManager.combatants[this.player].loseMaxHP(5)
                this.battle.addCurrency(400,this.player)
            break
            case 9:
                this.complete=true
                this.battle.combatantManager.combatants[this.player].loseMaxHP(5)
                //this.battle.relicManager.addSetRelic(2,this.player)
                this.battle.overlayManager.overlays[185][this.player].active=true
                this.battle.overlayManager.overlays[185][this.player].activate([2,2,2])
            break
            case 10:
                this.battle.combatantManager.combatants[this.player].loseMaxHP(5)
                this.battle.overlayManager.overlays[3][this.player].active=true
                this.battle.overlayManager.overlays[3][this.player].activate([0,2,0])
            break
            case 11:
                this.battle.combatantManager.combatants[this.player].loseMaxHP(5)
                this.battle.overlayManager.overlays[3][this.player].active=true
                this.battle.overlayManager.overlays[3][this.player].activate([0,1,1])
            break
            case 12:
                this.battle.overlayManager.overlays[44][this.player].active=true
                this.battle.overlayManager.overlays[44][this.player].activate()
            break
            case 13:
                this.complete=true
                this.battle.itemManager.addSetItem(2,this.player)
            break
            case 14:
                this.battle.combatantManager.combatants[this.player].loseMaxHP(5)
                this.battle.overlayManager.overlays[3][this.player].active=true
                this.battle.overlayManager.overlays[3][this.player].activate([0,3,16])
            break
            case 15:
                this.complete=true
                this.battle.energy.base[this.player].splice(this.battle.energy.base[this.player].indexOf(mtgPlayerColor(this.battle.player[this.player])[0]),1)
                this.battle.relicManager.addSetRelic(4,this.player)
            break
            case 16:
                this.complete=true
                for(let a=0,la=this.battle.itemManager.items[this.player].length-1;a<la;a++){
                    this.battle.itemManager.addSetItem(floor(random(0,3)),this.player)
                }
            break
            case 17:
                this.complete=true
                this.battle.nodeManager.harmElite=0.5
            break
            case 18:
                this.complete=true
                this.battle.overlayManager.overlays[45][this.player].active=true
                this.battle.overlayManager.overlays[45][this.player].activate([this.battle.nodeManager.world])
            break
            case 19:
                this.complete=true
                this.battle.overlayManager.overlays[62][this.player].active=true
                this.battle.overlayManager.overlays[62][this.player].activate()
            break
            case 20:
                this.complete=true
                this.battle.overlayManager.overlays[3][this.player].active=true
                this.battle.overlayManager.overlays[3][this.player].activate([0,0,59,15,randin(range(1,constants.playerNumber+1).filter(num=>num!=this.battle.player[this.player]))])
            break
            case 21:
                this.complete=true
                this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+2,3])
                this.battle.addCurrency(400,this.player)
            break
            case 22:
                this.complete=true
                this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+2,3])
                this.battle.overlayManager.overlays[185][this.player].active=true
                this.battle.overlayManager.overlays[185][this.player].activate([2,2,2])
            break
            case 23:
                this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+2,3])
                this.battle.overlayManager.overlays[3][this.player].active=true
                this.battle.overlayManager.overlays[3][this.player].activate([0,2,0])
            break
            case 24:
                this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+2,3])
                this.battle.overlayManager.overlays[3][this.player].active=true
                this.battle.overlayManager.overlays[3][this.player].activate([0,1,1])
            break
            case 25:
                this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+2,3])
                this.battle.overlayManager.overlays[3][this.player].active=true
                this.battle.overlayManager.overlays[3][this.player].activate([0,3,16])
            break
            case 26:
                this.complete=true
                this.battle.overlayManager.overlays[3][this.player].active=true
                this.battle.overlayManager.overlays[3][this.player].activate([0,0,59,15,randin(range(1,constants.playerNumber+1).filter(num=>num!=this.battle.player[this.player]))])
            break
            case 27:
                this.battle.overlayManager.overlays[3][this.player].active=true
                this.battle.overlayManager.overlays[3][this.player].activate([0,0,2])
                this.battle.overlayManager.overlays[3][this.player].activate([0,0,2])
            break
            case 28:
                this.battle.overlayManager.overlays[3][this.player].active=true
                this.battle.overlayManager.overlays[3][this.player].activate([0,3,2])
            break
            case 29:
                this.complete=true
                this.battle.itemManager.addItemSlots(1,this.player)
                this.battle.itemManager.addSetItem(2,this.player)
            break
            case 30:
                this.battle.overlayManager.overlays[3][this.player].active=true
                this.battle.overlayManager.overlays[3][this.player].activate([0,0,1])
            break
            case 31:
                this.battle.combatantManager.combatants[this.player].loseMaxHP(5)
                this.battle.overlayManager.overlays[103][this.player].active=true
                this.battle.overlayManager.overlays[103][this.player].activate([])
                this.battle.overlayManager.overlays[103][this.player].args[1]=2
            break
            case 32:
                this.battle.combatantManager.combatants[this.player].loseMaxHP(5)
                this.battle.overlayManager.overlays[15][this.player].active=true
                this.battle.overlayManager.overlays[15][this.player].activate([])
                this.battle.overlayManager.overlays[15][this.player].args[1]=2
            break
            case 33:
                this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+2,3])
                this.battle.overlayManager.overlays[103][this.player].active=true
                this.battle.overlayManager.overlays[103][this.player].activate([])
                this.battle.overlayManager.overlays[103][this.player].args[1]=2
            break
            case 34:
                this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+2,3])
                this.battle.overlayManager.overlays[15][this.player].active=true
                this.battle.overlayManager.overlays[15][this.player].activate([])
                this.battle.overlayManager.overlays[15][this.player].args[1]=2
            break
            case 35:
                this.battle.combatantManager.combatants[this.player].loseMaxHP(5)
                this.battle.overlayManager.overlays[119][this.player].active=true
                this.battle.overlayManager.overlays[119][this.player].activate([])
                this.battle.overlayManager.overlays[119][this.player].args[1]=2
            break
            case 36:
                this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+2,3])
                this.battle.overlayManager.overlays[119][this.player].active=true
                this.battle.overlayManager.overlays[119][this.player].activate([])
                this.battle.overlayManager.overlays[119][this.player].args[1]=2
            break
            case 37:
                this.complete=true
                this.battle.cardManagers[this.player].deck.basicEffect(2,1)
                this.battle.cardManagers[this.player].deck.basicEffect(2,2)
            break
        }
    }
    reset(){
        this.complete=false
        this.selected=-1
        for(let a=0,la=this.perks.length;a<la;a++){
            this.perks[a].complete=false
            this.perks[a].anim.complete=0
        }
    }
    display(){
        if(this.battle.players>1&&options.playerSymbol){
            displayPlayerSymbol(this.layer,40,40+this.player*60,this.battle.player[this.player],0,1,1)
        }
        this.perks.forEach(perk=>perk.display())
    }
    update(){
        this.perks.forEach(perk=>perk.update())
        if(
            this.selected==4&&!this.battle.overlayManager.overlays[5][this.player].active||
            (this.selected==5||this.selected==10||this.selected==11||this.selected==14||this.selected==23|this.selected==24||this.selected==25||this.selected==27||this.selected==28||this.selected==30)&&!this.battle.overlayManager.overlays[3][this.player].active||
            this.selected==6&&!this.battle.overlayManager.overlays[6][this.player].active||
            this.selected==7&&!this.battle.overlayManager.overlays[9][this.player].active||
            this.selected==12&&!this.battle.overlayManager.overlays[44][this.player].active||
            (this.selected==31||this.selected==33)&&!this.battle.overlayManager.overlays[103][this.player].active||
            (this.selected==32||this.selected==34)&&!this.battle.overlayManager.overlays[15][this.player].active||
            (this.selected==35||this.selected==36)&&!this.battle.overlayManager.overlays[119][this.player].active
        ){
            this.complete=true
        }
    }
    onClick(){
        for(let a=0,la=this.perks.length;a<la;a++){
            if(dist(inputs.rel.x,inputs.rel.y,this.perks[a].position.x,this.perks[a].position.y)<50&&this.selected==-1){
                this.perks[a].complete=true
                this.getPerk(this.perks[a].type)
                this.selected=this.perks[a].type
            }
        }
    }
    onKey(key,code){
        for(let a=0,la=this.perks.length;a<la;a++){
            if((int(key)+9)%10==a&&this.selected==-1){
                this.perks[a].complete=true
                this.getPerk(this.perks[a].type)
                this.selected=this.perks[a].type
            }
        }
    }
}