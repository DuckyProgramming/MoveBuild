class nodeManager{
    constructor(layer,battle){
        this.layer=layer
        this.battle=battle
        this.nodes=[]

        this.tilePosition={x:0,y:-1}
        this.edge={x:0,y:0}
        this.scroll=0
        this.world=0
        this.stashWorld=0
        this.total=0

        this.freeMove=[0,0]
        this.saveClass=-1
        this.harmElite=0
        this.harmBoss=0
        this.mimic=floor(random(0,3))
        //this.mimic=floor(random(1,3))
        this.endless=0
        this.finalBoss=0
        this.forceX=-1
        
        this.unknownPossibilities=[]
        this.read=[]
        this.pastEncounters=[]

        this.initialListing()
    }
    save(){
        let composite={
            nodes:[],
            listing:{
                static:this.listing.static,
            },
            tilePosition:this.tilePosition,
            edge:this.edge,
            scroll:this.scroll,
            world:this.world,
            stashWorld:this.stashWorld,
            total:this.total,
            freeMove:this.freeMove,
            saveClass:this.saveClass,
            harmElite:this.harmElite,
            harmBoss:this.harmBoss,
            endless:this.endless,
            //endles:this.endless,
        }
        this.nodes.forEach(node=>composite.nodes.push(node.save()))
        return composite
    }
    load(composite){
        this.tilePosition=composite.tilePosition
        this.edge=composite.edge||{x:1,y:20}
        this.scroll=composite.scroll
        this.world=composite.world
        this.stashWorld=composite.stashWorld
        this.total=composite.total
        this.freeMove=composite.freeMove
        this.saveClass=composite.saveClass
        this.harmElite=composite.harmElite
        this.harmBoss=composite.harmBoss
        this.endless=composite.endless||0
        this.nodes=[]
        for(let a=0,la=composite.nodes.length;a<la;a++){
            let base=composite.nodes[a]
            this.nodes.push(new node(this.layer,this.battle))
            this.nodes[this.nodes.length-1].establish(base.position.x,base.position.y,base.base.position.x,base.base.position.y,base.tilePosition.x,base.tilePosition.y,base.type,base.readable,base.reality,base.combat,base.connections,base.extraConnections,base.scroll,base.complete)
        }
    }
    initialListing(){
        this.listing={
            encounter:[[[],[],[],[],[]],[[],[],[],[],[]],[[],[],[],[],[]],[[],[],[],[],[]]],
            static:[[[],[],[],[],[]],[[],[],[],[],[]],[[],[],[],[],[]],[[],[],[],[],[]]],
            name:[[[],[],[],[],[]],[[],[],[],[],[]],[[],[],[],[],[]],[[],[],[],[],[]]]
        }
        for(let a=0,la=types.encounter.length;a<la;a++){
            if(types.encounter[a].class>=0&&types.encounter[a].world>=0){
                this.listing.encounter[types.encounter[a].world][types.encounter[a].class].push(a)
                this.listing.static[types.encounter[a].world][types.encounter[a].class].push(a)
                this.listing.name[types.encounter[a].world][types.encounter[a].class].push(types.encounter[a].name)
            }
        }
        if(game.ascend>=33){
        //if(game.ascend>=33||game.diff>=26){
            [this.listing.encounter[3][2],this.listing.encounter[3][4]]=[this.listing.encounter[3][4],this.listing.encounter[3][2]]
            [this.listing.static[3][2],this.listing.static[3][4]]=[this.listing.static[3][4],this.listing.static[3][2]]
            /*this.listing.encounter[3][2]=[findName('-h Rewriter',types.encounter)]
            this.listing.static[3][2]=[findName('-h Rewriter',types.encounter)]*/
        }
        this.finalBoss=floor(random(0,this.listing.static[3][2].length))
    }
    nextWorld(){
        this.tilePosition={x:0,y:-1}
        this.world++
        if(this.world>=4){
            this.initialListing()
            this.world-=4
            this.endless++
            this.endlessTrigger=true
        }
        this.setupMap()
    }
    setCombat(type,combat){
        for(let a=0,la=this.nodes.length;a<la;a++){
            if(this.nodes[a].type==type){
                this.nodes[a].combat=combat
            }
        }
    }
    getNodeIndex(tileX,tileY){
        for(let a=0,la=this.nodes.length;a<la;a++){
            if(this.nodes[a].tilePosition.x==tileX&&this.nodes[a].tilePosition.y==tileY){
                return a
            }
        }
        return -1
    }
    revealAll(types){
        for(let a=0,la=this.nodes.length;a<la;a++){
            if(types==undefined||types.includes(this.nodes[a].type)){
                this.nodes[a].readable=true
            }
        }
    }
    setupMap(){
        this.nodes=[]
        this.scroll=this.layer.height/2-150
        if(variants.domain){
            for(let a=0,la=this.battle.players;a<la;a++){
                //this.battle.relicManager.addRelic(458,a)
                this.battle.overlayManager.overlays[134][a].active=true
                this.battle.overlayManager.overlays[134][a].activate([])
            }
        }
        if(this.world==3){
            //let list=[4,3,1,2]
            let list=game.diff>=26?[4,1,2,9,10,11]:[4,1,2]
            //let list=game.diff>=26?[9,10,11]:[4,1,2]
            let ticker=0
            for(let a=0,la=list.length;a<la;a++){
                //this.nodes.push(new node(this.layer,this.battle,this.layer.width/2,this.layer.height/2+a*100-150,0,a,game.allMap>=0?game.allMap:list[a]))
                this.nodes.push(new node(this.layer,this.battle,this.layer.width/2,this.layer.height/2-150+ticker,0,a,game.allMap>=0?game.allMap:list[a]))
                ticker+=list[a]==10?130:list[a]==2?120:100
                this.nodes[a].typeConstruct()
            }
            for(let a=0,la=this.nodes.length;a<la;a++){
                for(let b=0,lb=this.nodes.length;b<lb;b++){
                    if(this.nodes[a].tilePosition.y==this.nodes[b].tilePosition.y-1){
                        this.nodes[a].connections.push(b)
                    }
                }
            }
        }else if(variants.singlemap){
            let possibilities=game.ascend>=1||game.diff>=1?[0,0,0,0,0,1,1,1,3,3,3,4,4,5,5,5,5]:[0,0,0,0,0,0,1,1,3,3,3,4,4,5,5,5,5]
            this.unknownPossibilities=[5,5,5,5]
            //let length=(this.world>=2?21:22)-(variants.shortmap?9:0)-(variants.shortermap?13:0)
            let length=(this.world==1?21:20)-(variants.shortmap?8:0)-(variants.shortermap?13:0)
            for(let a=0,la=length;a<la;a++){
                this.nodes.push(new node(
                    this.layer,this.battle,this.layer.width/2,this.layer.height/2+a*100-150-min(3,a)*10,0,a,
                    game.allMap>=0?game.allMap:a<2?0:a==la-1?2:a==la-2?3:a==round(la/2)?6:a==round(la/4)&&this.world==1?7:possibilities[floor(random(0,possibilities.length))]
                ))
                this.nodes[a].typeConstruct()
            }
            for(let a=0,la=this.nodes.length;a<la;a++){
                for(let b=0,lb=this.nodes.length;b<lb;b++){
                    if(this.nodes[a].tilePosition.y==this.nodes[b].tilePosition.y-1){
                        this.nodes[a].connections.push(b)
                    }
                }
            }
        }else{
            let possibilities=[]
            //the comments below are because the game's total length was shortened from 69 nodes down to 66 and then to 64
            /*switch(this.world){
                case 0:
                    for(let a=0,la=game.ascend>=1?9:game.diff>=1?8:6;a<la;a++){
                        possibilities.push(1)
                    }
                    //for(let a=0,la=9;a<la;a++){
                    for(let a=0,la=6;a<la;a++){
                        possibilities.push(3)
                    }
                    for(let a=0,la=5;a<la;a++){
                        possibilities.push(4)
                    }
                    //for(let a=0,la=16;a<la;a++){
                    for(let a=0,la=15;a<la;a++){
                        possibilities.push(5)
                    }
                    for(let a=0,la=game.ascend>=1?27:game.diff>=1?28:30;a<la;a++){
                        possibilities.push(0)
                    }
                    //this.unknownPossibilities=game.ascend>=15||game.diff>=13?[0,0,1,1,3,4,5,5,5,5,5,5,5,5,5,5]:[0,0,0,1,3,4,5,5,5,5,5,5,5,5,5,5]
                    this.unknownPossibilities=game.ascend>=15||game.diff>=13?[0,0,1,1,3,4,5,5,5,5,5,5,5,5,5]:[0,0,0,1,3,4,5,5,5,5,5,5,5,5,5]
                break
                case 1: case 2:
                    for(let a=0,la=game.ascend>=1?9:game.diff>=1?8:6;a<la;a++){
                        possibilities.push(1)
                    }
                    //for(let a=0,la=9;a<la;a++){
                    for(let a=0,la=6;a<la;a++){
                        possibilities.push(3)
                    }
                    for(let a=0,la=5;a<la;a++){
                        possibilities.push(4)
                    }
                    //for(let a=0,la=16;a<la;a++){
                    for(let a=0,la=15;a<la;a++){
                        possibilities.push(5)
                    }
                    for(let a=0,la=game.ascend>=1?23:game.diff>=1?24:26;a<la;a++){
                        possibilities.push(0)
                    }
                    //this.unknownPossibilities=game.ascend>=15||game.diff>=13?[0,1,1,3,4,5,5,5,5,5,5,5,5,5,5,5]:[0,0,1,3,4,5,5,5,5,5,5,5,5,5,5,5]
                    this.unknownPossibilities=game.ascend>=15||game.diff>=13?[0,1,1,3,4,5,5,5,5,5,5,5,5,5,5]:[0,0,1,3,4,5,5,5,5,5,5,5,5,5,5]
                break
            }*/
            if(variants.shortmap){
                for(let a=0,la=game.diff>=1?3:2;a<la;a++){
                    possibilities.push(1)
                }
                for(let a=0,la=this.world!=1?6:3;a<la;a++){
                    possibilities.push(3)
                }
                for(let a=0,la=this.world!=1?3:2;a<la;a++){
                    possibilities.push(4)
                }
                for(let a=0,la=7;a<la;a++){
                    possibilities.push(5)
                }
                for(let a=0,la=game.diff>=1?11:12;a<la;a++){
                    possibilities.push(0)
                }
            }else{
                for(let a=0,la=game.diff>=1?7:5;a<la;a++){
                    possibilities.push(1)
                }
                for(let a=0,la=this.world!=1?9:6;a<la;a++){
                    possibilities.push(3)
                }
                for(let a=0,la=this.world!=1?5:4;a<la;a++){
                    possibilities.push(4)
                }
                for(let a=0,la=16;a<la;a++){
                    possibilities.push(5)
                }
                for(let a=0,la=game.diff>=1?25:27;a<la;a++){
                    possibilities.push(0)
                }
            }
            //this.unknownPossibilities=game.ascend>=15||game.diff>=13?[0,0,floor(random(0,2)),1,1,3,3,4,5,5,5,5,5,5,5,5]:[0,0,0,0,1,3,3,4,5,5,5,5,5,5,5,5]
            this.unknownPossibilities=game.ascend>=15||game.diff>=13?[0,0,1,1,3,4,5,5,5,5,5,5,5,5,5,5]:[0,0,0,1,3,4,5,5,5,5,5,5,5,5,5,5]
            if(this.battle.relicManager.hasRelic(870,-1)){
                this.unknownPossibilities[this.unknownPossibilities.indexOf(0)]=6
                this.unknownPossibilities[this.unknownPossibilities.indexOf(5)]=6
            }
            //let length=(this.world>=2?21:22)-(variants.shortmap?9:0)-(variants.shortermap?13:0)
            //let length=(this.world>=2?20:21)-(variants.shortmap?9:0)-(variants.shortermap?13:0)
            //let length=(this.world==1?21:20)-(variants.shortmap?8:0)-(variants.shortermap?13:0)
            let length=21-(variants.shortmap?8:0)-(variants.shortermap?13:0)
            //21 for the first 2 worlds and 20 for the third, note that slay the spire has 15, 14, and 13 respectively (it was previously 22/21)
            //because of this, as of 9/24/26, the 20,21,20,4 reform will be implemented
            //after all the reofrms, the number of elites ranges from 6-14 and the number of regular enemies from 30-34
            let empty=[]
            for(let a=0,la=length;a<la;a++){
                for(let b=0,lb=min(a+1,4,la-a);b<lb;b++){
                    let type=game.allMap>=0?game.allMap:
                        a<2?0://first 2 rows are normals
                        a==la-1?2://end boss
                        a==la-2?3://end rests
                        a==la-(variants.shortmap?6:9)?6://stash
                        a==5&&this.world==1?7://fortune
                        //a==round(la/2)?6://stash
                        //a==round(la/4)&&this.world==1?7://fortune
                        -1
                    //worlds 1 and 3 have 68 total nodes
                    //world 2 has 72 total nodes
                    //however, 10 nodes are eaten by the start, end, and stash and 4 in world 2 are occupied by fortune
                    //this means that every world has 58 functionally
                    //or a paltry 26 (nice) when playing on short map mode
                    /*if(type==-1){
                        let index=variants.sortmap?0:floor(random(0,possibilities.length))
                        type=possibilities[index]
                        possibilities.splice(index,1)
                    }*/
                    this.nodes.push(new node(this.layer,this.battle,this.layer.width/2+60-lb*60+b*120,this.layer.height/2+a*100-150-min(3,a)*10,b,a,type))
                    if(type==-1){
                        empty.push(this.nodes.length-1)
                    }else{
                        this.nodes[this.nodes.length-1].typeConstruct()
                    }
                }
            }
            let tick=0
            while(possibilities.length>0&&empty.length>0){
                let index=floor(random(0,empty.length))
                let target=empty[index]
                let adj=[]
                if(this.nodes[target].tilePosition.x>0){
                    adj.push(this.nodes[target-1])
                }
                if(this.nodes[target].tilePosition.x<4){
                    adj.push(this.nodes[target+1])
                }
                if(possibilities[0]==0||possibilities[0]==5&&tick%2==0||adj.every(node=>node.type!=possibilities[0])&&!(possibilities[0]==1&&this.nodes[target].tilePosition.y==1)){
                    this.nodes[target].type=possibilities[0]
                    this.nodes[target].typeConstruct()
                    possibilities.splice(0,1)
                    empty.splice(index,1)
                }
                tick++
            }
            let side=[floor(random(0,2)),floor(random(0,3)),floor(random(0,3)),floor(random(0,2))]
            for(let a=0,la=this.nodes.length;a<la;a++){
                for(let b=0,lb=this.nodes.length;b<lb;b++){
                    let posA=this.nodes[a].tilePosition
                    let posB=this.nodes[b].tilePosition
                    if(posA.y==posB.y-1&&(
                        posA.y==0||
                        posA.y==1&&(posB.x==posA.x*2||posB.x==1&&posA.x==side[0])||
                        posA.y==2&&(posB.x==posA.x*3/2||(posA.x==posB.x||posA.x==posB.x-1)&&[[0,2],[1,2],[1,3]][side[1]].includes(posA.x+posB.x-1))||
                        posA.y>=3&&posA.y<=length-5&&(posB.x==posA.x||abs(posB.x-posA.x)<=1&&floor(random(0,3))==0)||
                        posA.y==length-4&&(posB.x==posA.x*2/3||(posA.x==posB.x||posA.x==posB.x+1)&&[[0,2],[1,2],[1,3]][side[3]].includes(posB.x+posA.x-1))||
                        posA.y==length-3&&(posB.x==posA.x/2||posA.x==1&&posB.x==side[3])||
                        posA.y==length-2
                    )){
                        this.nodes[a].connections.push(b)
                    }else if(floor(random(0,5))==0&&posA.y==posB.y-1&&(
                        posA.y==0||
                        posA.y==1&&posB.x==1&&posA.x==1-side[0]||
                        posA.y==2&&(posA.x==posB.x||posA.x==posB.x-1)&&![[0,2],[1,2],[1,3]][side[1]].includes(posA.x+posB.x-1)||
                        posA.y>=3&&posA.y<=length-5&&abs(posB.x-posA.x)==1&&!this.nodes[a].connections.includes(b)||
                        posA.y==length-4&&(posA.x==posB.x||posA.x==posB.x+1)&&![[0,2],[1,2],[1,3]][side[3]].includes(posB.x+posA.x-1)||
                        posA.y==length-3&&posA.x==1&&posB.x==1-side[3]||
                        posA.y==length-2
                    )){
                        this.nodes[a].extraConnections.push(b)
                    }
                }
            }
        }
        this.edge.x=max(this.nodes.map(a=>a.tilePosition.x))
        this.edge.y=max(this.nodes.map(a=>a.tilePosition.y))
    }
    setupTutorialMap(){
        this.nodes=[]
        /*let list=[3,4,5,6]
        for(let a=0,la=4;a<la;a++){*/
        let list=[3,4,5,6,0,1,2]
        for(let a=0,la=list.length;a<la;a++){
            this.nodes.push(new node(this.layer,this.battle,this.layer.width/2,this.layer.height/2+a*100-150,0,a,game.allMap>=0?game.allMap:list[a]))
            this.nodes[a].typeConstruct()
        }
        for(let a=0,la=this.nodes.length;a<la;a++){
            for(let b=0,lb=this.nodes.length;b<lb;b++){
                if(this.nodes[a].tilePosition.y==this.nodes[b].tilePosition.y-1){
                    this.nodes[a].connections.push(b)
                }
            }
        }
    }
    scrollDown(scroll){
        this.nodes.forEach(node=>node.scroll+=scroll-this.scroll)
        this.scroll=scroll
    }
    emptyRead(){
        this.read.forEach(node=>node.readable=true)
        switch(transition.scene){
            case 'event':
                if(this.battle.players==1){
                    this.read.forEach(node=>node.combat=this.battle.eventManagers[0].event)
                }
            break
        }
        this.read=[]
    }
    enterNode(type,y,chain,args){
        if(type!=5){
            this.battle.relicManager.activate(7,[type])
        }
        this.battle.relicManager.activate(12,[type])
        this.battle.itemManager.activateNode()
        if(!chain){
            this.battle.stats.node[0]++
            this.battle.stats.node[1+type]++
            for(let a=0,la=this.battle.players;a<la;a++){
                this.battle.cardManagers[a].deck.allEffectArgs(55,['callNodeEffect',[type]])
                //this.battle.cardManagers[a].allEffect(0,62)
            }
            if(variants.terminal){
                for(let a=0,la=this.battle.players;a<la;a++){
                    this.battle.combatantManager.combatants[this.battle.combatantManager.getPlayerCombatantIndex(a)].loseMaxHP(1)
                }
            }
        }
        switch(type){
            case 0:
                transition.scene='battle'
                if(this.saveClass>=0){
                    let list=this.listing.static[this.world][this.saveClass]
                    let index=floor(random(0,list.length))
                    this.battle.setupBattle(types.encounter[list[index]])
                    list.splice(index,1)
                }else{
                    if(variants.selectCombat){
                        transition.trigger=false
                        this.battle.overlayManager.overlays[61][0].active=true
                        this.battle.overlayManager.overlays[61][0].activate([0,y])
                    }else{
                        this.battle.setupBattle(types.encounter[args[0]])
                    }
                }
            break
            case 1:
                transition.scene='battle'
                if(this.saveClass>=0){
                    let list=this.listing.static[this.world][this.saveClass]
                    let index=floor(random(0,list.length))
                    this.battle.setupBattle(types.encounter[list[index]])
                    list.splice(index,1)
                }else{
                    if(this.battle.modded(69)){
                        if(variants.selectCombat){
                            transition.trigger=false
                            this.battle.overlayManager.overlays[61][0].active=true
                            this.battle.overlayManager.overlays[61][0].activate([1,y])
                        }else{
                            let list=this.listing.static[this.world][y==0?4:y<3&&this.world==0?3:0]
                            let index=floor(random(0,list.length))
                            this.battle.setupBattle(types.encounter[list[index]])
                            list.splice(index,1)
                            this.battle.combatantManager.allEffect(24,[2])
                            this.battle.combatantManager.allEffect(3,[5])
                        }
                    }else{
                        if(variants.selectCombat){
                            transition.trigger=false
                            this.battle.overlayManager.overlays[61][0].active=true
                            this.battle.overlayManager.overlays[61][0].activate([2,y])
                        }else{
                            this.battle.setupBattle(types.encounter[args[0]])
                        }
                    }
                }
            break
            case 2:
                transition.scene='battle'
                if(this.battle.modded(188)){
                    if(variants.selectCombat){
                        transition.trigger=false
                        this.battle.overlayManager.overlays[61][0].active=true
                        this.battle.overlayManager.overlays[61][0].activate([2,y])
                    }else{
                        let list=this.listing.static[this.world][1]
                        let index=floor(random(0,list.length))
                        this.battle.setupBattle(types.encounter[list[index]])
                        list.splice(index,1)
                        this.battle.combatantManager.allEffect(24,[2])
                        this.battle.combatantManager.allEffect(3,[5])
                    }
                }else{
                    this.battle.setupBattle(types.encounter[args[0]])
                    this.saveBoss=-1
                }
            break
            case 3:
                if(this.battle.modded(161)&&floor(random(0,4))==0){
                    transition.scene='battle'
                    let list=this.listing.encounter[min(2,this.world)][0]
                    let index=floor(random(0,list.length))
                    this.battle.setupBattle(types.encounter[list[index]])
                    list.splice(index,1)
                }else{
                    for(let a=0,la=this.battle.players;a<la;a++){
                        this.battle.cardManagers[a].trueAllGroupEffectArgs(65,[7555])
                    }
                    transition.scene='rest'
                    this.battle.setupRest()
                }
            break
            case 4:
                if(this.battle.modded(161)&&floor(random(0,4))==0){
                    transition.scene='battle'
                    let list=this.listing.encounter[min(2,this.world)][0]
                    let index=floor(random(0,list.length))
                    this.battle.setupBattle(types.encounter[list[index]])
                    list.splice(index,1)
                }else{
                    transition.scene='shop'
                    this.battle.setupShop()
                }
            break
            case 5:
                if(this.battle.tutorialManager.active){
                    transition.scene='event'
                    this.battle.setupSpecificEvent(findName('Placeholder Event',types.event))
                }else{
                    if(args==undefined||args[1]==5){
                        this.battle.relicManager.activate(7,[type])
                        transition.scene='event'
                        this.battle.setupEvent()
                    }else{
                        this.enterNode(args[1],y,true,args)
                    }
                }
            break
            case 6:
                this.stashWorld=min(this.stashWorld,this.world)+1
                if((this.world==1&&game.ascend>=23||this.world==this.mimic&&game.diff>=18)){
                    this.enterNode(args[1],y,true,args)
                }else{
                    transition.scene='stash'
                    this.battle.setupStash()
                }
            break
            case 7:
                transition.scene='event'
                this.battle.setupSpecificEvent(findName('Fortune Teller',types.event))
            break
            case 9:
                transition.scene='event'
                this.battle.setupSpecificEvent(findName('The Last Chance',types.event))
            break
            case 10: case 11:
                transition.scene='battle'
                this.battle.setupBattle(types.encounter[args[0]])
                this.saveBoss=-1
            break
        }
    }
    display(){
        if(!this.battle.modded(215)){
            this.nodes.forEach(node=>node.displayConnections())
        }
        this.nodes.forEach(node=>node.display(this.battle.relicManager.hasRelic(282,-1)&&node.tilePosition.y>=this.tilePosition.y+4?8:undefined))
        this.layer.fill(200,this.fade)
        this.layer.noStroke()
        this.layer.ellipse(this.layer.width/2,25,40)
        this.layer.stroke(100,this.fade)
        this.layer.strokeWeight(2)
        this.layer.line(this.layer.width/2-10,36,this.layer.width/2+10,36)
        this.layer.line(this.layer.width/2-10,36,this.layer.width/2-10,30)
        this.layer.line(this.layer.width/2+10,36,this.layer.width/2+10,30)
        this.layer.line(this.layer.width/2-3,10,this.layer.width/2+3,10)
        this.layer.line(this.layer.width/2-3,10,this.layer.width/2-3,20)
        this.layer.line(this.layer.width/2-8,20,this.layer.width/2-3,20)
        this.layer.line(this.layer.width/2-8,20,this.layer.width/2,30)
        this.layer.line(this.layer.width/2+3,10,this.layer.width/2+3,20)
        this.layer.line(this.layer.width/2+8,20,this.layer.width/2+3,20)
        this.layer.line(this.layer.width/2+8,20,this.layer.width/2,30)
    }
    update(){
        for(let a=0,la=this.nodes.length;a<la;a++){
            let forced=this.forceX>=0&&this.nodes[a].tilePosition.x==this.forceX&&this.nodes[a].tilePosition.y==this.tilePosition.y+1
            this.nodes[a].update(
                forced||
                this.forceX==-1&&!(this.nodes[a].tilePosition.y==this.tilePosition.y&&this.nodes[a].complete)&&(
                    this.tilePosition.y==-1&&this.nodes[a].tilePosition.y==0||
                    this.tilePosition.y>=0&&this.nodes[this.getNodeIndex(this.tilePosition.x,this.tilePosition.y)].getConnections(1).includes(a)||
                    this.tilePosition.y>=0&&this.freeMove[0]>0&&this.nodes[a].tilePosition.y>=this.tilePosition.y&&this.nodes[a].tilePosition.y<=this.tilePosition.y+2||
                    this.tilePosition.y>=0&&(this.freeMove[1]>0||this.battle.relicManager.hasRelic(844,-1))&&this.nodes[a].tilePosition.y==this.tilePosition.y+1||
                    this.tilePosition.y>0&&(this.nodes[a].getConnections(1).includes(this.getNodeIndex(this.tilePosition.x,this.tilePosition.y))&&this.battle.relicManager.hasRelic(336,-1))
                ),
                forced||
                this.forceX==-1&&!(this.nodes[a].tilePosition.y==this.tilePosition.y&&this.nodes[a].complete)&&(
                    this.tilePosition.y==-1&&this.nodes[a].tilePosition.y<=(this.battle.relicManager.hasRelic(479,-1)?1:0)||
                    this.tilePosition.y>=0&&this.nodes[this.getNodeIndex(this.tilePosition.x,this.tilePosition.y)].getConnections(this.battle.relicManager.hasRelic(479,-1)?2:1).includes(a)||
                    this.tilePosition.y>=0&&this.freeMove[0]>0&&this.nodes[a].tilePosition.y>=this.tilePosition.y-(this.battle.relicManager.hasRelic(479,-1)?1:0)&&this.nodes[a].tilePosition.y<=(this.tilePosition.y+this.battle.relicManager.hasRelic(479,-1)?3:2)||
                    this.tilePosition.y>=0&&(this.freeMove[1]>0||this.battle.relicManager.hasRelic(844,-1))&&this.nodes[a].tilePosition.y>=this.tilePosition.y+1-(this.battle.relicManager.hasRelic(479,-1)?1:0)&&this.nodes[a].tilePosition.y<=(this.tilePosition.y+this.battle.relicManager.hasRelic(479,-1)?2:1)||
                    this.tilePosition.y>0&&(this.nodes[a].getConnections(this.battle.relicManager.hasRelic(479,-1)?2:1).includes(this.getNodeIndex(this.tilePosition.x,this.tilePosition.y))&&this.battle.relicManager.hasRelic(336,-1))
                ),
                this.nodes[a].tilePosition.y<this.tilePosition.y
            )
        }
    }
    onClick(){
        for(let a=0,la=this.nodes.length;a<la;a++){
            let forced=this.forceX>=0&&this.nodes[a].tilePosition.x==this.forceX&&this.nodes[a].tilePosition.y==this.tilePosition.y+1
            if(dist(inputs.rel.x,inputs.rel.y,this.nodes[a].position.x,this.nodes[a].position.y)<25&&!(this.nodes[a].tilePosition.y==this.tilePosition.y&&this.nodes[a].complete)&&(
                forced||
                this.forceX==-1&&(
                    this.tilePosition.y==-1&&this.nodes[a].tilePosition.y==0||
                    this.tilePosition.y>=0&&this.nodes[this.getNodeIndex(this.tilePosition.x,this.tilePosition.y)].getConnections(1).includes(a)||
                    this.tilePosition.y>=0&&this.freeMove[0]>0&&this.nodes[a].tilePosition.y>=this.tilePosition.y&&this.nodes[a].tilePosition.y<=this.tilePosition.y+2||
                    this.tilePosition.y>=0&&(this.freeMove[1]>0||this.battle.relicManager.hasRelic(844,-1))&&this.nodes[a].tilePosition.y==this.tilePosition.y+1||
                    this.tilePosition.y>0&&(this.nodes[a].getConnections(1).includes(this.getNodeIndex(this.tilePosition.x,this.tilePosition.y))&&this.battle.relicManager.hasRelic(336,-1))
                )
            )){
                this.total++
                if(this.nodes[a].tilePosition.y<this.tilePosition.y){
                    if(this.battle.relicManager.hasRelic(336,0)){
                        this.battle.relicManager.detail[336][0]++
                        if(this.battle.relicManager.detail[336][0]>=3*this.battle.relicManager.active[336][1]){
                            this.battle.relicManager.loseRelic(336,0)
                        }
                    }else if(this.battle.relicManager.hasRelic(336,1)){
                        this.battle.relicManager.detail[336][1]++
                        if(this.battle.relicManager.detail[336][1]>=3*this.battle.relicManager.active[336][2]){
                            this.battle.relicManager.loseRelic(336,1)
                        }
                    }
                }
                if(variants.mod&&this.total%6==0){
                    this.battle.overlayManager.overlays[42][0].active=true
                    this.battle.overlayManager.overlays[42][0].activate()
                }else{
                    this.scrollDown(this.nodes[a].base.position.y)
                    this.tilePosition.x=this.nodes[a].tilePosition.x
                    this.tilePosition.y=this.nodes[a].tilePosition.y
                    for(let a=0,la=this.freeMove.length;a<la;a++){
                        if(this.freeMove[a]>0){
                            this.freeMove[a]--
                        }
                    }
                    this.forceX=-1
                    if(!this.nodes[a].complete){
                        this.nodes[a].complete=true
                        this.read.push(this.nodes[a])
                        transition.trigger=true
                        this.enterNode(this.nodes[a].type,this.nodes[a].tilePosition.y,false,[this.nodes[a].combat,this.nodes[a].reality])
                    }
                }
                break
            }
        }
        if(dist(inputs.rel.x,inputs.rel.y,this.layer.width/2,25)<20){
            this.battle.overlayManager.overlays[144][0].active=true
            this.battle.overlayManager.overlays[144][0].activate()
        }
    }
    onKey(key,code){
        for(let a=0,la=this.nodes.length;a<la;a++){
            if((int(key)+9)%10==this.nodes[a].tilePosition.x&&!(this.nodes[a].tilePosition.y==this.tilePosition.y&&this.nodes[a].complete)&&(
                this.forceX>=0&&this.nodes[a].tilePosition.x==this.forceX&&this.nodes[a].tilePosition.y==this.tilePosition.y+1||
                this.forceX==-1&&(
                    this.tilePosition.y==-1&&this.nodes[a].tilePosition.y==0||
                    this.tilePosition.y>=0&&this.nodes[this.getNodeIndex(this.tilePosition.x,this.tilePosition.y)].connections.includes(a)||
                    this.tilePosition.y>=0&&(this.freeMove[0]>0||this.freeMove[1]>0||this.battle.relicManager.hasRelic(844,-1))&&this.nodes[a].tilePosition.y==this.tilePosition.y+1
                )
            )){
                this.total++
                if(this.nodes[a].tilePosition.y<this.tilePosition.y){
                    if(this.battle.relicManager.hasRelic(336,0)){
                        this.battle.relicManager.detail[336][0]++
                        if(this.battle.relicManager.detail[336][0]>=3*this.battle.relicManager.active[336][1]){
                            this.battle.relicManager.loseRelic(336,0)
                        }
                    }else if(this.battle.relicManager.hasRelic(336,1)){
                        this.battle.relicManager.detail[336][1]++
                        if(this.battle.relicManager.detail[336][1]>=3*this.battle.relicManager.active[336][2]){
                            this.battle.relicManager.loseRelic(336,1)
                        }
                    }
                }
                if(variants.mod&&this.total%6==0){
                    this.battle.overlayManager.overlays[42][0].active=true
                    this.battle.overlayManager.overlays[42][0].activate()
                }else{
                    this.scrollDown(this.nodes[a].base.position.y)
                    this.tilePosition.x=this.nodes[a].tilePosition.x
                    this.tilePosition.y=this.nodes[a].tilePosition.y
                    for(let a=0,la=this.freeMove.length;a<la;a++){
                        if(this.freeMove[a]>0){
                            this.freeMove[a]--
                        }
                    }
                    this.forceX=-1
                    if(!this.nodes[a].complete){
                        this.nodes[a].complete=true
                        this.read.push(this.nodes[a])
                        transition.trigger=true
                        this.enterNode(this.nodes[a].type,this.nodes[a].tilePosition.y,false,[this.nodes[a].combat,this.nodes[a].reality])
                    }
                }
                break
            }
        }
    }
}