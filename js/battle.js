class battle{
    constructor(layer,player){
        this.layer=layer
        this.player=player
        this.createBasic()
    }
    save(){
        let composite={
            game:{
                player:game.player,
                deck:game.deck,
                ascend:game.ascend,
                diff:game.diff,
                id:game.id,
                timer:game.timer,
                animRate:game.animRate,
                turnTime:game.turnTime,
                dev:game.dev
            },
            variants:{},
            currency:this.currency,
            energy:this.energy,
            stats:this.stats,
            lastEncounter:this.lastEncounter,
            combatantManager:this.combatantManager.save(),
            nodeManager:this.nodeManager.save(),
            purchaseManager:this.purchaseManager.save(),
            relicManager:this.relicManager.save(),
            itemManager:this.itemManager.save(),
            overlayManager:this.overlayManager.save(),
            modManager:this.modManager.save(),
            cardManagers:[],
            optionManagers:[],
            eventManagers:[],
        }
        this.cardManagers.forEach(cardManager=>composite.cardManagers.push(cardManager.save()))
        this.optionManagers.forEach(optionManager=>composite.optionManagers.push(optionManager.save()))
        this.eventManagers.forEach(eventManager=>composite.eventManagers.push(eventManager.save()))
        for(let a=0,la=variants.map.length;a<la;a++){
            composite.variants[variants.map[a]]=variants[variants.map[a]]
        }
        return composite
    }
    saveCol(){
        saveStrings([JSON.stringify(this.save())],'saveFile','json')
    }
    load(result){
        let composite=JSON.parse(result)
        let keys=Object.keys(composite.game)
        keys.forEach(key=>game[key]=composite.game[key])
        keys=Object.keys(composite.variants)
        keys.forEach(key=>variants[key]=composite.variants[key])
        this.menu.combatant=game.player
        this.menu.deck=game.deck
        this.startGame()
        if(this.menu.combatant.length==1){
            this.menu.combatant.push(1)
        }
        if(this.menu.deck.length==1){
            this.menu.deck.push(0)
        }
        transition.scene='map'
        this.currency=composite.currency
        this.energy=composite.energy
        this.stats=composite.stats
        this.lastEncounter=composite.lastEncounter
        this.combatantManager.load(composite.combatantManager)
        this.nodeManager.load(composite.nodeManager)
        this.purchaseManager.load(composite.purchaseManager)
        this.relicManager.load(composite.relicManager)
        this.itemManager.load(composite.itemManager)
        this.modManager.load(composite.modManager)
        for(let a=0,la=composite.cardManagers.length;a<la;a++){
            this.cardManagers[a].load(composite.cardManagers[a])
        }
        for(let a=0,la=composite.optionManagers.length;a<la;a++){
            this.optionManagers[a].load(composite.optionManagers[a])
        }
        for(let a=0,la=composite.eventManagers.length;a<la;a++){
            this.eventManagers[a].load(composite.eventManagers[a])
        }
    }
    loadStp(input){
        let file=input.files[0]
        let reader=new FileReader()
        reader.battle=this
        reader.readAsText(file)
        reader.onload=function(){
            this.battle.load(reader.result);
            //i know it says this.battle but DON"T replace this
        }
    }
    loadCol(){
        let input=document.createElement('input')
        input.type='file'
        input.battle=this
        input.click()
        input.addEventListener('change',()=>{
            this.loadStp(input)
        },false)
    }
    createBasic(){
        this.initialized=false
        this.initializedConstants=false
        this.menu={
            combatant:[1],deck:[0,0],
            anim:{
                combatant:[[],[]],deck:[[],[]],
                //ascend:[],ascendDesc:[],ascendSingle:0,
                diff:[],diffDesc:[],diffWon:[],diffSingle:0,
                animRate:[],turnTime:[],variants:[],prismrule:[],mtg:[]
            },
            mtg:{manaChoice:[],manaBase:[],manaOld:[],manaNew:[]},
            date:new Date().getDate(),
        }
        for(let a=0,la=constants.playerNumber;a<=la;a++){
            for(let b=0,lb=2;b<lb;b++){
                this.menu.anim.combatant[b].push(-1)
            }
        }
        for(let a=0,la=types.deckmode.length;a<=la;a++){
            for(let b=0,lb=2;b<lb;b++){
                this.menu.anim.deck[b].push(-1)
            }
        }
        /*for(let a=0,la=types.ascend.length;a<la;a++){
            this.menu.anim.ascend.push(-1)
            this.menu.anim.ascendDesc.push(-1)
        }*/
        for(let a=0,la=types.diff.length;a<la;a++){
            this.menu.anim.diff.push(-1)
            this.menu.anim.diffDesc.push(-1)
            this.menu.anim.diffWon.push(-1)
        }
        for(let a=0,la=4;a<la;a++){
            this.menu.anim.animRate.push(-1)
            this.menu.anim.turnTime.push(-1)
        }
        for(let a=0,la=variants.names.length;a<la;a++){
            this.menu.anim.variants.push(0)
        }
        for(let a=-9,la=constants.playerNumber+6;a<la;a++){
            this.menu.anim.prismrule.push(0)
            //if(a!=-6){
            variants.prismrule.push(a)
            //}
        }
        for(let a=0,la=2;a<la;a++){
            this.menu.anim.mtg.push(0)
            this.menu.mtg.manaChoice.push(0)
            this.menu.mtg.manaBase.push([])
            this.menu.mtg.manaOld.push([])
            this.menu.mtg.manaNew.push([])
        }
        this.proxyPlayer=new combatant(this.layer,this,0,0,0,0,0,0,0,0,0,0)
        this.tutorialManager=new tutorialManager(this.layer,this)
        this.collectionManager=new collectionManager(this.layer,this)
        //this.tierManager=new tierManager(this.layer,this)
    }
    startGame(){
        game.player=[this.menu.combatant[0]]
        game.deck=[this.menu.deck[0]]
        if(this.menu.combatant[1]>0){
            game.player.push(this.menu.combatant[1])
            game.deck.push(this.menu.deck[1])
        }
        this.player=game.player
        this.deck=game.deck
        transition.trigger=true
        transition.scene='pack'
        this.altPhase=false
        this.collectionManager.reset()
        this.create()
    }
    create(){
        graphics.combatant=[]

        game.tooltip=game.diff==0&&!game.dev
        //game.theme=0

        constants.collisionDamage=4
        constants.spikeDamage=10
        constants.disabledRelicManager=new disabledRelicManager()

        this.players=this.player.length
        this.initialGraphics()

        this.encounter={class:0,world:0,name:'',custom:[0,0],moneyMult:1,badApple:0}
        this.currency={money:[],ss:[]}
        this.energy={main:[],gen:[],base:[],originalBase:[],temp:[],lastSpend:[],crystal:[],crystalTotal:[]}
        this.stats={node:[0,0,0,0,0,0,0,0],killed:[],earned:[],damage:[],block:[],barrier:[],bounce:[],move:[],drawn:[],played:[],taken:[],card:[],relic:[],item:[]}
        this.lastEncounter=types.encounter[0]
        
        this.turn={main:0,swivel:floor(random(0,2)),total:0,time:0,accelerate:0,endReady:false,active:false,noDraw:false}
        this.counter={enemy:0,killed:0,turnKilled:0,tooltip:0}
        this.result={defeat:false,victory:false,noAnim:false,skipReward:[]}
        this.reinforce={back:[],front:[],assault:{back:[],front:[]}}
        this.first=true
        this.colorDetail=[]

        this.initialConstants()
        this.initialManagers()
        this.initializedConstants=true

        this.tileManager=new tileManager(this.layer,this)
        this.combatantManager=new combatantManager(this.layer,this)
        this.attackManager=new attackManager(this.layer,this)
        this.turnManager=new turnManager(this.layer,this)
        this.particleManager=new particleManager(this.layer,this)
        this.nodeManager=new nodeManager(this.layer,this)
        this.purchaseManager=new purchaseManager(this.layer,this)
        this.relicManager=new relicManager(this.layer,this)
        this.itemManager=new itemManager(this.layer,this)
        this.overlayManager=new overlayManager(this.layer,this,0)
        this.modManager=new modManager(this.layer,this)
        if(options.replay){
            this.replayManager=new replayManager(this.layer,this)
        }

        this.initialCombatants()
        this.initialManagersAfter()
        this.initialized=true
        
        this.initial()
    }
    initialConstants(){
        this.colorDetail=[]
        for(let a=0,la=this.players;a<la;a++){
            this.colorDetail.push(types.color.card[this.player[a]])

            this.currency.money.push(game.ascend>=22||game.diff>=17?0:100)
            this.currency.ss.push(0)

            this.energy.main.push(variants.mtg?[]:0)
            this.energy.gen.push(variants.mtg?[]:0)
            this.energy.base.push(variants.mtg?copyArray(this.menu.mtg.manaBase[a][this.menu.mtg.manaChoice[a]]):constants.startEnergy)
            this.energy.originalBase.push(variants.mtg?copyArray(this.menu.mtg.manaBase[a][this.menu.mtg.manaChoice[a]]):constants.startEnergy)
            this.energy.temp.push(0)
            this.energy.lastSpend.push(variants.mtg?[]:0)
            if(variants.mtg){
                this.energy.crystal.push([])
                this.energy.crystalTotal.push([0,0,0,0,0,0,0])
            }

            this.stats.killed.push(0)
            this.stats.earned.push(0)
            this.stats.damage.push(0)
            this.stats.block.push(0)
            this.stats.barrier.push(0)
            this.stats.bounce.push(0)
            this.stats.move.push(0)
            this.stats.drawn.push(0)
            this.stats.played.push([0,0,0,0,0,0,0,0,0,0,0,0])
            this.stats.taken.push([0,0,0])
            this.stats.card.push(0)
            this.stats.relic.push(0)
            this.stats.item.push(0)
        }
    }
    initialManagers(){
        this.cardManagers=[]
        this.packManagers=[]
        this.optionManagers=[]
        this.perkManagers=[]
        this.eventManagers=[]
        for(let a=0,la=this.players;a<la;a++){
            this.cardManagers.push(new cardManager(this.layer,this,a))
            this.packManagers.push(new packManager(this.layer,this,a))
            this.optionManagers.push(new optionManager(this.layer,this,a))
            this.perkManagers.push(new perkManager(this.layer,this,a))
            this.eventManagers.push(new eventManager(this.layer,this,a))
            //this.eventManagers[a].initial()
        }
        this.optionManagers.forEach(optionManager=>optionManager.assemble())
        this.perkManagers.forEach(perkManager=>perkManager.assemble())
    }
    initialCombatants(){
        this.combatantManager.clearCombatants()
        for(let a=0,la=this.players;a<la;a++){
            this.addCombatant({x:0,y:0},this.player[a],a+1,0,false)
        }
    }
    initialManagersAfter(){
        this.cardManagers.forEach(cardManager=>cardManager.initialDeck())
    }
    initial(){
        /*for(let a=0,la=100;a<la;a++){
            this.nodeManager.initialListing()
            this.nodeManager.setupMap()
        }*/
        this.nodeManager.initialListing()
        this.nodeManager.setupMap()
        this.resetAnim()
        if(variants.chaos){
            for(let a=0,la=types.card.length;a<la;a++){
                if(
                    types.card[a].name!='Strike'&&
                    types.card[a].name!='Defend'&&
                    types.card[a].name!='Step'&&
                    types.card[a].name!='Strike-'&&
                    types.card[a].name!='Defend-'&&
                    types.card[a].name!='Step-L'&&
                    types.card[a].name!='Step-R'&&
                    types.card[a].name!='Strike_'&&
                    types.card[a].name!='Defend_'&&
                    types.card[a].name!='Step_'&&
                    types.card[a].name!='Deckbuild\nDefend'&&
                    types.card[a].name!='Deckbuild\nDefend-'
                ){
                    for(let b=0,lb=types.card[a].levels.length;b<lb;b++){
                        if(types.card[a].levels[b].spec.includes(12)){
                            for(let c=0,lc=types.card[a].levels[b].effect.length;c<lc;c++){
                                for(let d=0,ld=types.card[a].levels[b].effect[c].length;d<ld;d++){
                                    if(!(types.card[a].levels[b].class[c]==3&&d==0)){
                                        types.card[a].levels[b].effect[c][d]=round(types.card[a].levels[b].effect[c][d]*(10**random(-1.6,0.8)))
                                    }
                                }
                            }
                        }else{
                            for(let c=0,lc=types.card[a].levels[b].effect.length;c<lc;c++){
                                if(!(types.card[a].levels[b].class==3&&c==0)){
                                    types.card[a].levels[b].effect[c]=round(types.card[a].levels[b].effect[c]*(10**random(-1.6,0.8)))
                                }
                            }
                        }
                    }
                }
            }
        }
        if(variants.mtg){
            this.cardManagers.forEach(cardManager=>cardManager.mtgListing())
        }
        this.packManagers.forEach(packManager=>packManager.assemble())
    }
    resetAnim(){
        this.anim={
            reserve:1,discard:1,exhaust:1,dictionary:1,endTurn:1,cancel:1,extra:[],turn:[],drop:[],
            deck:[],dictionaryMulti:[],sell:[],reroll:[],rerollActive:[],
            //deck:[],dictionaryMulti:[],sell:[],food:[],reroll:[],rerollActive:[],
            defeat:0,afford:1,upAfford:false,energyUp:0,energyDown:0
        }
        for(let a=0,la=this.players;a<la;a++){
            this.anim.extra.push(0)
            this.anim.turn.push(0)
            this.anim.drop.push(1)
            this.anim.deck.push(1)
            this.anim.dictionaryMulti.push(1)
            this.anim.sell.push(1)
            //this.anim.food.push(1)
            this.anim.reroll.push(1)
            this.anim.rerollActive.push(1)
        }
    }
    initialGraphics(){
        this.graphics={combatants:[]}
        let names=this.player.map(player=>types.combatant[player].name)
        for(let a=0,la=21;a<la;a++){
            if(
                a==0&&names.includes(`Lira`)||
                a==1&&names.includes(`Sakura`)||
                a==2&&names.includes(`Certes`)||
                a==3&&names.includes(`Setsuna`)||
                a==4&&names.includes(`Airi`)||
                a==5&&names.includes(`Shiru`)||
                a==6&&names.includes(`Daiyousei`)||
                a==7&&names.includes(`Sanae`)||
                a==8&&names.includes(`Shinmyoumaru`)||
                a==9&&names.includes(`Merlin`)||
                a==10&&names.includes(`Sagume`)||
                a==11&&names.includes(`Meri`)||
                a==12&&names.includes(`Menessa`)||
                a==20&&names.includes(`Ume`)
            ){
                setupCombatantGraphics(a)
            }else{
                graphics.combatant.push(-1)
            }
            /*if(a==21){
                break
            }*/
        }
        for(let a=0,la=options.preGen.length;a<la;a++){
            setupCombatantGraphics(options.preGen[a])
        }
        for(let a=0,la=graphics.backgroundCombatantGen;a<la;a++){
            this.graphics.combatants.push([[],[]])
            for(let b=0,lb=this.players;b<lb;b++){
                this.graphics.combatants[a][0].push(setupCombatantBackground(a,this.player,b,lb,[0],this.layer))
                if(options.damage){
                    this.graphics.combatants[a][1].push(setupCombatantBackground(a,this.player,b,lb,[1],this.layer))
                }
            }
        }
    }
    replay(){
        transition.trigger=true
        transition.scene='replay'
        transition.convert=true
        if(options.replay){
            this.replayManager.reset()
        }
    }
    sceneChange(past,post){
        this.collectionManager.execute()
        if(this.initialized){
            this.cardManagers.forEach(cardManager=>cardManager.sceneChange())
        }
        switch(past){
            case 'rest':
                this.optionManagers.forEach(optionManager=>optionManager.removeAfter())
            break
            case 'map':
                this.nodeManager.emptyRead()
            break
        }
        switch(post){
            case 'map': case 'rest': case 'shop': case 'event': case 'stash': case 'bossStash':
                this.combatantManager.resetCombatants(0)
            break
        }
    }
    convert(scene){
        switch(scene){
            case 'replay':
                this.combatantManager.proxyCombatants()
                this.setupBattle(this.lastEncounter,false)
                this.result.victory=true
                this.updateTargetting()
            break
            case 'battle':
                this.combatantManager.deproxyCombatants()
                this.updateTargetting()
            break
            case 'title':
                this.tutorialManager.active=false
            break
        }
    }
    endReplay(){
        transition.trigger=true
        transition.scene='battle'
        transition.convert=true
        this.overlayManager.closeElse([0])
    }
    simulateCombat(encounter){
        let result={}
        let possible=[]
        for(let a=0,la=types.encounter.length;a<la;a++){
            if(
                types.encounter[a].enemy.length+types.encounter[a].reinforce.length==encounter.enemy.length+encounter.reinforce.length
                &&!(types.encounter[a].name.includes('Tutorial'))
            ){
                possible.push(a)
            }
        }
        if(possible.length>0){
            let template=types.encounter[possible[floor(random(0,possible.length))]]
            result.level=copyArray(template.level)
            result.class=encounter.class
            result.world=encounter.world
            result.name=encounter.name
            result.player={position:copyArray(template.player.position)}
            result.enemy=[]
            result.reinforce=[]
            result.assaultReinforce=[]
            result.ally=[]
            let remaining=[]
            let entire=[]
            for(let a=0,la=encounter.enemy.length;a<la;a++){
                remaining.push(encounter.enemy[a].name)
                entire.push(encounter.enemy[a].name)
            }
            for(let a=0,la=encounter.reinforce.length;a<la;a++){
                remaining.push(encounter.reinforce[a].name)
                entire.push(encounter.reinforce[a].name)
            }
            for(let a=0,la=template.enemy.length;a<la;a++){
                let index=floor(random(0,remaining.length))
                result.enemy.push({position:template.enemy[a].position,name:remaining[index]})
                remaining.splice(index,1)
            }
            for(let a=0,la=template.reinforce.length;a<la;a++){
                let index=floor(random(0,remaining.length))
                result.reinforce.push({position:template.reinforce[a].position,name:remaining[index],turn:template.reinforce[a].turn})
                remaining.splice(index,1)
            }
            for(let a=0,la=template.assaultReinforce.length;a<la;a++){
                let index=floor(random(0,entire.length))
                result.assaultReinforce.push({position:template.assaultReinforce[a].position,name:entire[index],turn:template.assaultReinforce[a].turn})
            }
        }else{
            return encounter
        }
        return result
    }
    setupBattle(encounter,first=true){
        let effectiveEncounter=variants.randomCombat?this.simulateCombat(encounter):encounter
        this.lastEncounter=effectiveEncounter
        this.encounter.class=(game.ascend>=33||game.diff>=26)&&effectiveEncounter.class==4&&effectiveEncounter.world==3?2:effectiveEncounter.class
        if(this.encounter.class<=1){
            this.nodeManager.pastEncounters.push(effectiveEncounter)
        }
        this.encounter.world=effectiveEncounter.world
        this.encounter.name=effectiveEncounter.name
        for(let a=0,la=this.energy.base.length;a<la;a++){
            this.energy.gen[a]=variants.mtg?copyArray(this.energy.base[a]):this.energy.base[a]
        }
        this.turn={main:0,swivel:floor(random(0,2)),total:0,time:0,accelerate:0,active:false}
        this.counter={enemy:0,killed:0}
        this.result={defeat:false,victory:false,noAnim:false,skipReward:[]}
        this.reinforce={back:[],front:[],assault:{back:[],front:[]}}
        this.first=first

        game.collisionDamage=constants.collisionDamage*(this.modded(68)?5:1)
        game.spikeDamage=constants.spikeDamage

        this.tileManager.generateTiles(types.level[findName(effectiveEncounter.level[floor(random(0,effectiveEncounter.level.length))],types.level)])
        this.combatantManager.resetCombatants(1)
        
        this.resetAnim()
        let pivot=floor(random(0,2))
        for(let a=0,la=this.players;a<la;a++){
            this.result.skipReward.push(false)

            let playerCombatant=this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(a)]
            if(playerCombatant.life<=0){
                this.positionCombatant(playerCombatant,{x:-1,y:-1})
            }else{
                if(playerCombatant.dead){
                    playerCombatant.revive()
                }
                if(!this.modded(156)){
                    let index=la==1?0:(pivot+a)%2
                    this.positionCombatant(playerCombatant,{x:effectiveEncounter.player.position[la-1][index].x,y:effectiveEncounter.player.position[la-1][index].y})
                }
            }
        }
        for(let a=0,la=effectiveEncounter.enemy.length;a<la;a++){
            let effectiveName=effectiveEncounter.enemy[a].name
            if(effectiveName=='-h Traitor'){
                let summon=this.combatantManager.getRandomNonexistingPlayer()
                if(summon>=0){
                    effectiveName=types.combatant[summon].name
                }
            }
            if(this.modded(239)&&floor(random(0,10))==0){
                this.reinforce.back.push({position:{x:effectiveEncounter.enemy[a].position.x,y:effectiveEncounter.enemy[a].position.y},name:effectiveName,turn:1,minion:false})
                this.quickReinforce(effectiveEncounter.enemy[a].name)
                this.quickReinforce(effectiveEncounter.enemy[a].name)
            }else if(this.modded(1)&&floor(random(0,2))==0){
                this.reinforce.back.push({position:{x:effectiveEncounter.enemy[a].position.x,y:effectiveEncounter.enemy[a].position.y},name:effectiveName,turn:1,minion:false})
                this.quickReinforce(effectiveEncounter.enemy[a].name)
            }else{
                this.addCombatant(effectiveEncounter.enemy[a].position,findName(effectiveName,types.combatant),0,0,false)
            }
            if(effectiveName!='Prisoner Informant'&&effectiveName!='Gangster Machinegunner Informant'&&effectiveName!='Walker Driver Informant'){
                this.counter.enemy++
            }
        }
        if(effectiveEncounter.name=='Zenith'){
            let type=findName('Zenith Eye A',types.combatant)
            let shuffle=[0,1,2,3,4,5]
                .map(value=>({value,sort:random(0,1)}))
                .sort((a,b)=>a.sort-b.sort)
                .map(({value})=>value)
            for(let a=0,la=6;a<la;a++){
                let move=transformDirection(0,-150+shuffle[a]*60)
                this.addCombatant({x:1+move[0],y:1+move[1]},type+a,0,0,false)
                this.counter.enemy++
            }
        }
        for(let a=0,la=this.players;a<la;a++){
            let playerCombatant=this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(a)]
            if(playerCombatant.life>=0&&this.modded(156)){
                this.positionCombatant(playerCombatant,this.tileManager.getRandomTilePosition())
            }
        }
        for(let a=0,la=effectiveEncounter.reinforce.length;a<la;a++){
            this.reinforce.back.push({position:{x:effectiveEncounter.reinforce[a].position.x,y:effectiveEncounter.reinforce[a].position.y},name:effectiveEncounter.reinforce[a].name,turn:effectiveEncounter.reinforce[a].turn,minion:false})
            if(effectiveEncounter.reinforce[a].name!='Prisoner Informant'&&effectiveEncounter.reinforce[a].name!='Gangster Machinegunner Informant'&&effectiveEncounter.reinforce[a].name!='Walker Driver Informant'){
                this.counter.enemy++
            }
        }
        if(variants.assault){
            for(let a=0,la=effectiveEncounter.assaultReinforce.length;a<la;a++){
                this.reinforce.assault.back.push({position:{x:effectiveEncounter.assaultReinforce[a].position.x,y:effectiveEncounter.assaultReinforce[a].position.y},name:effectiveEncounter.assaultReinforce[a].name,turn:effectiveEncounter.assaultReinforce[a].turn,minion:false})
            }
        }
        for(let a=0,la=effectiveEncounter.ally.length;a<la;a++){
            this.addCombatantAbstract(effectiveEncounter.ally[a].position,findName(effectiveEncounter.ally[a].name,types.combatant),this.players+1,0,false,0)
            this.combatantManager.lastAlly()
        }
        for(let a=0,la=this.cardManagers.length;a<la;a++){
            this.cardManagers[a].reset()
            this.cardManagers[a].clear()
            this.cardManagers[a].copyAntiInnate(0,1,0,0)
            this.cardManagers[a].standardBase()
            this.cardManagers[a].shuffleStart(1)
            this.cardManagers[a].copyAntiInnate(0,1,1,0)
            if(variants.transcend){
                this.cardManagers[a].allGroupEffect(88)
            }
            if(variants.mtg){
                this.cardManagers[a].mtgLastColor=6
            }
        }
        this.combatantManager.deTargetCombatants()
        if(this.modded(21)&&this.encounter.class==0){
            this.combatantManager.equalize()
        }
        if(this.modded(33)&&this.encounter.class==0){
            this.combatantManager.allEffect(3,[this.counter.enemy])
        }
        if(this.modded(147)){
            this.combatantManager.allEffect(26,[])
        }
        if(this.modded(154)){
            this.combatantManager.randomEnemyEffect(12,[])
        }
        this.attackManager.clear()
        this.turnManager.clear()
        this.particleManager.clear()
        //if(this.encounter.class==0&&this.encounter.world!=-1&&effectiveEncounter.ally.length==0&&!this.modded(10)&&!this.tutorialManager.active){
        if((this.encounter.class==0||this.encounter.class==3)&&this.encounter.world!=-1&&effectiveEncounter.ally.length==0&&!this.modded(10)&&!this.tutorialManager.active){
            if(this.first){
                let tile=this.tileManager.getRandomTilePosition()
                let late=this.nodeManager.tilePosition.y>=this.nodeManager.edge.y-3
                this.encounter.custom=tile==-1?[0,0]:[constrain(floor(random(late?-2:-3,late?4:5)),0,4),tile]
            }
            if(this.encounter.custom[0]>0){
                //let list=['Medic','Smith','Navigator','Rich Kid']
                let list=['Medic','Smith','Rich Kid','Navigator']
                this.addCombatantAbstract(this.encounter.custom[1],findName(list[this.encounter.custom[0]-1],types.combatant),this.players+1,-30+floor(random(0,6))*60,false,0)
                this.combatantManager.recount()
            }
        }
        this.combatantManager.sendAllies()
        if(this.modded(51)){
            let tile=this.tileManager.getRandomTilePosition()
            if(tile!=-1){
                this.addCombatant(tile,findName('Sentry',types.combatant),0,0,false)
                this.counter.enemy++
                this.combatantManager.recount()
            }
        }
        if(this.modded(78)&&(this.encounter.class==1||this.encounter.class==2)){
            let tile=this.tileManager.getRandomTilePosition()
            if(tile!=-1){
                this.addCombatant(tile,findName('Bodyguard',types.combatant),0,0,false)
                this.counter.enemy++
                this.combatantManager.recount()
            }
        }
        this.combatantManager.reID()
        this.tileManager.activate()
        this.relicManager.activate(22,[])
        this.cardManagers.forEach(cardManager=>cardManager.allEffect(0,117))
        if(variants.adoration){
            this.combatantManager.fullAllEffect(15,[2])
        }
        this.overlayManager.overlays[193].forEach(overlay=>overlay.activate([1]))
        if(this.modded(63)&&floor(random(0,2))==0){
            this.sendReinforce()
            this.tileManager.fire()
            this.turnManager.loadEnemyTurns()
            if(options.replay){
                this.replayManager.list.push(new attack(-1005,this,0,[],0,0,0,0,0,0,0,0,0,{replay:1,direction:-999}))
            }
            this.combatantManager.enableCombatants()
            this.turn.main=this.players
        }else if(variants.initiative){
            this.turnManager.loadEnemyTurnsMove()
            this.turn.main=this.players
        }else{
            this.startTurn()
        }
        if(this.encounter.class==1&&this.nodeManager.harmElite>0){
            this.nodeManager.harmElite=0
        }
        if(this.encounter.class==2&&this.nodeManager.harmBoss>0){
            this.nodeManager.harmBoss=0
        }
        this.cardManagers.forEach(cardManager=>cardManager.allEffect(0,48))
    }
    setupRest(){
        this.optionManagers.forEach(optionManager=>optionManager.reset())
    }
    setupShop(){
        this.purchaseManager.setup(0)
        this.purchaseManager.rerollActive=[false,false]
    }
    setupStash(){
        this.relicManager.setupStash()
    }
    setupBossStash(){
        this.relicManager.setupBossStash()
    }
    setupEvent(){
        this.eventManagers.forEach(eventManager=>eventManager.pickEvent())
        this.eventManagers.forEach(eventManager=>eventManager.setup())
    }
    setupSpecificEvent(event){
        this.eventManagers.forEach(eventManager=>eventManager.event=event)
        this.eventManagers.forEach(eventManager=>eventManager.setup())
    }
    setupStats(){
        this.overlayManager.closeAll()
        this.overlayManager.overlays[11].forEach(overlay=>overlay.active=true)
    }
    nextWorld(){
        this.nodeManager.nextWorld()
    }
    addCombatant(position,type,team,direction,minion){
        let target=this.combatantManager.combatants.length<this.players?{tilePosition:{x:0,y:0}}:this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(floor(random(0,this.players)))]
        let truePosition=this.tileManager.getTilePosition(position.x,position.y)
        let relativePosition=this.tileManager.getTileRelativePosition(position.x,position.y)
        let dir=types.combatant[type].name=='Admiral-Manager'||types.combatant[type].name=='Asshole'?30:
            //direction==0?(this.tileManager.getTileRelativeDirection(position.x,position.y,round((this.tileManager.width-1)/2),round((this.tileManager.height-1)/2))+random(-10,10)):
            direction==0?(this.tileManager.getTileRelativeDirection(position.x,position.y,target.tilePosition.x,target.tilePosition.y)+random(-10,10)):
            direction
        return this.combatantManager.addCombatant(truePosition.x,truePosition.y,relativePosition.x,relativePosition.y,position.x,position.y,type,team,dir,minion)
    }
    addCombatantAbstract(position,type,team,direction,minion,spec){
        let target=this.combatantManager.combatants.length<this.players?{tilePosition:{x:0,y:0}}:this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(floor(random(0,this.players)))]
        let truePosition=this.tileManager.getTilePosition(position.x,position.y)
        let relativePosition=this.tileManager.getTileRelativePosition(position.x,position.y)
        let dir=types.combatant[type].name=='Admiral-Manager'||types.combatant[type].name=='Asshole'?30:
            //direction==0?(this.tileManager.getTileRelativeDirection(position.x,position.y,round((this.tileManager.width-1)/2),round((this.tileManager.height-1)/2))+random(-10,10)):
            direction==0?(this.tileManager.getTileRelativeDirection(position.x,position.y,target.tilePosition.x,target.tilePosition.y)+random(-10,10)):
            direction
        return this.combatantManager.addCombatantAbstract(truePosition.x,truePosition.y,relativePosition.x,relativePosition.y,position.x,position.y,type,team,dir,minion,spec)
    }
    positionCombatant(combatant,position){
        if(position.x==-1){
            combatant.position={x:this.layer.width/2,y:-100}
            combatant.relativePosition={x:this.layer.width/2,y:-100}
            combatant.anim.direction=30
        }else{
            combatant.position={x:this.tileManager.getTilePosition(position.x,position.y).x,y:this.tileManager.getTilePosition(position.x,position.y).y}
            combatant.relativePosition={x:this.tileManager.getTileRelativePosition(position.x,position.y).x,y:this.tileManager.getTileRelativePosition(position.x,position.y).y}
            combatant.anim.direction=round(this.tileManager.getTileRelativeDirection(position.x,position.y,round((this.tileManager.width-1)/2),round((this.tileManager.height-1)/2))/60-1/2)*60+30
        }
        combatant.tilePosition={x:position.x,y:position.y}
        combatant.goal.anim.direction=combatant.anim.direction
    }
    quickReinforce(name){
        let empty=this.tileManager.getEmptyTiles()
        if(empty.length>0){
            //this.counter.enemy++
            let index=empty[floor(random(0,empty.length))]
            this.reinforce.front.push({position:this.tileManager.tiles[index].tilePosition,name:name,minion:true})
            this.tileManager.tiles[index].reinforce=true
            this.counter.enemy++
        }
    }
    setReinforce(name,tilePosition){
        let index=this.tileManager.getTileIndex(tilePosition.x,tilePosition.y)
        if(index>=0){
            //this.counter.enemy++
            this.reinforce.front.push({position:{x:tilePosition.x,y:tilePosition.y},name:name,minion:true})
            this.tileManager.tiles[index].reinforce=true
            this.counter.enemy++
        }
    }
    longReinforce(name,time){
        let empty=this.tileManager.getEmptyTiles()
        if(empty.length>0){
            //this.counter.enemy++
            let index=empty[floor(random(0,empty.length))]
            this.reinforce.back.push({position:this.tileManager.tiles[index].tilePosition,name:name,turn:this.turn.total+time,minion:true})
            this.counter.enemy++
        }
    }
    quickReinforceCorner(name1,name2,amount,size){
        for(let a=0,la=amount;a<la;a++){
            let index=this.tileManager.getTileIndex(size*(1+transformDirection(0,a*60-150)[0]),size*(1+transformDirection(0,a*60-150)[1]))
            if(index>=0){
                //this.counter.enemy++
                this.reinforce.front.push({position:{x:size*(1+transformDirection(0,a*60-150)[0]),y:size*(1+transformDirection(0,a*60-150)[1])},name:floor(random(0,5))==0?name2:name1,minion:true})
                this.tileManager.tiles[index].reinforce=true
                this.counter.enemy++
            }
        }
    }
    clearReinforce(){
        this.counter.enemy-=this.reinforce.back.length+this.reinforce.front.length
        this.reinforce={back:[],front:[],assault:{back:[],front:[]}}
        this.tileManager.clearReinforce()
    }
    loadReinforce(){
        for(let a=0,la=this.reinforce.back.length;a<la;a++){
            if(this.turn.total+this.turn.accelerate>=this.reinforce.back[a].turn){
                this.reinforce.front.push({position:{x:this.reinforce.back[a].position.x,y:this.reinforce.back[a].position.y},name:this.reinforce.back[a].name,minion:this.reinforce.back[a].minion})
                this.tileManager.tiles[this.tileManager.getTileIndex(this.reinforce.back[a].position.x,this.reinforce.back[a].position.y)].reinforce=true
                this.reinforce.back.splice(a,1)
                a--
                la--
            }
        }
        if(variants.assault){
            for(let a=0,la=this.reinforce.assault.back.length;a<la;a++){
                if(this.turn.total+this.turn.accelerate>=this.reinforce.assault.back[a].turn){
                    this.reinforce.assault.front.push({position:{x:this.reinforce.assault.back[a].position.x,y:this.reinforce.assault.back[a].position.y},name:this.reinforce.assault.back[a].name,minion:this.reinforce.assault.back[a].minion})
                    this.tileManager.tiles[this.tileManager.getTileIndex(this.reinforce.assault.back[a].position.x,this.reinforce.assault.back[a].position.y)].reinforce=true
                    this.reinforce.assault.back.splice(a,1)
                    a--
                    la--
                }
            }
        }
    }
    sendReinforce(){
        for(let a=0,la=this.reinforce.front.length;a<la;a++){
            let tile=this.tileManager.tiles[this.tileManager.getTileIndex(this.reinforce.front[a].position.x,this.reinforce.front[a].position.y)]
            if(tile.occupied==0){
                let effectiveName=this.reinforce.front[a].name
                if(effectiveName=='-h Traitor'){
                    let summon=this.combatantManager.getRandomNonexistingPlayer()
                    if(summon>=0){
                        effectiveName=types.combatant[summon].name
                    }
                }
                let combatant=this.addCombatant(this.reinforce.front[a].position,findName(effectiveName,types.combatant),0,1,this.reinforce.front[a].minion)
                this.tileManager.activate()
                tile.reinforce=false
                this.activateTile(1,combatant.id)
                this.reinforce.front.splice(a,1)
                a--
                la--
            }else{
                tile.reinforce=false
                let empty=this.tileManager.getEmptyTiles()
                if(empty.length>0){
                    let tilePick=empty[floor(random(0,empty.length))]
                    this.reinforce.front[a].position={x:this.tileManager.tiles[tilePick].tilePosition.x,y:this.tileManager.tiles[tilePick].tilePosition.y}
                    this.tileManager.tiles[tilePick].reinforce=true
                }
            }
        }
        if(variants.assault){
            for(let a=0,la=this.reinforce.assault.front.length;a<la;a++){
                let tile=this.tileManager.tiles[this.tileManager.getTileIndex(this.reinforce.assault.front[a].position.x,this.reinforce.assault.front[a].position.y)]
                if(tile.occupied==0){
                    let effectiveName=this.reinforce.assault.front[a].name
                    if(effectiveName=='-h Traitor'){
                        let summon=this.combatantManager.getRandomNonexistingPlayer()
                        if(summon>=0){
                            effectiveName=types.combatant[summon].name
                        }
                    }
                    let combatant=this.addCombatant(this.reinforce.assault.front[a].position,findName(effectiveName,types.combatant),0,1,this.reinforce.assault.front[a].minion)
                    this.counter.enemy++
                    this.tileManager.activate()
                    this.activateTile(1,combatant.id)
                    tile.reinforce=false
                    this.reinforce.assault.front.splice(a,1)
                    a--
                    la--
                }else{
                    tile.reinforce=false
                    let empty=this.tileManager.getEmptyTiles()
                    if(empty.length>0){
                        let tilePick=empty[floor(random(0,empty.length))]
                        this.reinforce.assault.front[a].position={x:this.tileManager.tiles[tilePick].tilePosition.x,y:this.tileManager.tiles[tilePick].tilePosition.y}
                        this.tileManager.tiles[tilePick].reinforce=true
                    }
                }
            }
        }
    }
    activate(type,id){
        this.tileManager.activate()
        this.combatantManager.activateCombatants(type,id)
        this.tileManager.activateTiles(type,id)
        this.updateTargetting()
    }
    activateCombatant(type,id){
        this.tileManager.activate()
        this.combatantManager.activateCombatants(type,id)
        this.updateTargetting()
    }
    activateTile(type,id){
        this.tileManager.activate()
        this.tileManager.activateTiles(type,id)
        this.updateTargetting()
    }
    updateTargetting(){
        this.tileManager.unTargetTiles()
        this.tileManager.retargetTiles()
        this.combatantManager.targetCombatants()
    }
    drop(player,type,level,color){
        if(player<this.cardManagers.length){
            if(this.cardManagers[player].discard.add(type,level,color)){
                if(this.modded(70)&&!this.cardManagers[player].discard.cards[this.cardManagers[player].discard.cards.length-1].spec.includes(5)){
                    this.cardManagers[player].discard.cards[this.cardManagers[player].discard.cards.length-1].spec.push(5)
                }
            }
            this.cardManagers[player].drop.addDrop(type,level,color)
        }
    }
    dropAbstract(player,type,level,color,variant,args){
        if(player<this.cardManagers.length){
            if(this.cardManagers[player].discard.addAbstract(type,level,color,0,variant,args)){
                if(this.modded(70)&&!this.cardManagers[player].discard.cards[this.cardManagers[player].discard.cards.length-1].spec.includes(5)){
                    this.cardManagers[player].discard.cards[this.cardManagers[player].discard.cards.length-1].spec.push(5)
                }
            }
            this.cardManagers[player].drop.addDrop(type,level,color)
        }
    }
    dropDraw(player,type,level,color){
        if(player<this.cardManagers.length){
            if(this.cardManagers[player].reserve.add(type,level,color)){
                if(this.modded(70)&&!this.cardManagers[player].reserve.cards[this.cardManagers[player].reserve.cards.length-1].spec.includes(5)){
                    this.cardManagers[player].reserve.cards[this.cardManagers[player].reserve.cards.length-1].spec.push(5)
                }
            }
            this.cardManagers[player].drop.addDrop(type,level,color)
        }
    }
    dropDrawTop(player,type,level,color){
        if(player<this.cardManagers.length){
            if(this.cardManagers[player].reserve.add(type,level,color)){
                if(this.modded(70)&&!this.cardManagers[player].reserve.cards[this.cardManagers[player].reserve.cards.length-1].spec.includes(5)){
                    this.cardManagers[player].reserve.cards[this.cardManagers[player].reserve.cards.length-1].spec.push(5)
                }
                this.cardManagers[player].reserve.slideTop()
            }
            this.cardManagers[player].drop.addDrop(type,level,color)
        }
    }
    dropDrawShuffle(player,type,level,color,edition=0){
        if(player<this.cardManagers.length){
            if(this.cardManagers[player].reserve.addAbstract(type,level,color,edition,[5],[])){
                if(this.modded(70)&&!this.cardManagers[player].reserve.cards[this.cardManagers[player].reserve.cardShuffledIndex].spec.includes(5)){
                    this.cardManagers[player].reserve.cards[this.cardManagers[player].reserve.cardShuffledIndex].spec.push(5)
                }
            }
            this.cardManagers[player].drop.addDrop(type,level,color,edition)
        }
    }
    dropDrawShuffleAbstract(player,type,level,color,variant,args){
        if(player<this.cardManagers.length){
            if(this.cardManagers[player].reserve.addAbstract(type,level,color,0,variant.concat(5),args)){
                if(this.modded(70)&&!this.cardManagers[player].reserve.cards[this.cardManagers[player].reserve.cardShuffledIndex].spec.includes(5)){
                    this.cardManagers[player].reserve.cards[this.cardManagers[player].reserve.cardShuffledIndex].spec.push(5)
                }
            }
            this.cardManagers[player].drop.addDrop(type,level,color)
        }
    }
    dropHand(player,type,level,color){
        if(player<this.cardManagers.length){
            if(this.cardManagers[player].hand.add(type,level,color)){
                if(this.modded(70)&&!this.cardManagers[player].hand.cards[this.cardManagers[player].hand.cards.length-1].spec.includes(5)){
                    this.cardManagers[player].hand.cards[this.cardManagers[player].hand.cards.length-1].spec.push(5)
                }
            }
            this.cardManagers[player].drop.addDrop(type,level,color)
        }
    }
    dropAll(type,level,color){
        for(let a=0,la=this.cardManagers.length;a<la;a++){
            if(this.cardManagers[a].discard.add(type,level,color)){
                if(this.modded(70)&&!this.cardManagers[a].discard.cards[this.cardManagers[a].discard.cards.length-1].spec.includes(5)){
                    this.cardManagers[a].discard.cards[this.cardManagers[a].discard.cards.length-1].spec.push(5)
                }
            }
            this.cardManagers[a].drop.addDrop(type,level,color)
        }
    }
    dropAllDrawShuffle(type,level,color){
        for(let a=0,la=this.cardManagers.length;a<la;a++){
            if(this.cardManagers[a].reserve.addAbstract(type,level,color,0,[5],[])){
                if(this.modded(70)&&!this.cardManagers[a].reserve.cards[this.cardManagers[a].reserve.cardShuffledIndex].spec.includes(5)){
                    this.cardManagers[a].reserve.cards[this.cardManagers[a].reserve.cardShuffledIndex].spec.push(5)
                }
            }
            this.cardManagers[a].drop.addDrop(type,level,color)
        }
    }
    newTurn(){
        this.turn.active=false
        this.subTurn()
        this.turn.active=true
        this.cardManagers[this.turn.main].allEffect(3,39)
        if(variants.cyclicDraw||variants.blackjack){
            this.cardManagers[this.turn.main].regenDrops()
        }
        //this.relicManager.activate(2,[this.turn.total,this.turn.main,this.cardManagers[this.turn.main].hand.lastTurnPlayed])
        this.turn.time=game.turnTime
    }
    endTurn(){
        let combatant=this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(this.turn.main)]
        this.turn.endReady=false
        this.relicManager.activate(14,[this.turn.main,this.getEnergy(this.turn.main)])
        if(combatant.getStatus('Retain Hand')>0){
            combatant.status.main[findList('Retain Hand',combatant.status.name)]--
        }else{
            this.cardManagers[this.turn.main].allEffect(2,1)
        }
        this.cardManagers[this.turn.main].reset()
        this.relicManager.activate(9,[this.turn.total,this.turn.main])
        if(variants.mtg){
            this.cardManagers[this.turn.main].mtgLastColor=6
        }
        if(variants.hungry){
            combatant.loseHealth(2)
        }
        combatant.endTurn()
        let extra=false
        let noDraw=false
        if((combatant.getStatus('Extra Drawless Turn')>0||combatant.getStatus('Extra Turn')>0||combatant.getStatus('Extra Turn Play Limit Per Turn')>0&&combatant.interiorStatus[0]==0)&&combatant.getStatus('No Extra Turns')<=0){
            if(combatant.getStatus('Extra Drawless Turn')>0){
                combatant.status.main[findList('Extra Drawless Turn',combatant.status.name)]--
                noDraw=true
            }else if(combatant.getStatus('Extra Turn')>0){
                combatant.status.main[findList('Extra Turn',combatant.status.name)]--
            }else if(combatant.getStatus('Extra Turn Play Limit Per Turn')>0&&combatant.interiorStatus[0]==0){
                combatant.interiorStatus[0]=1
                combatant.statusEffect('Play Limit Next Turn',combatant.getStatus('Extra Turn Play Limit Per Turn'))
            }
            let lastEnergy=this.getEnergy(this.turn.main)
            combatant.extraTurn()
            this.baselineEnergy(this.turn.main,this.energy.gen[this.turn.main],combatant)
            if(!variants.mtg){
                this.addEnergy(max(0,(combatant.retainAllEnergy()?lastEnergy:this.relicManager.hasRelic(28,this.turn.main)&&this.turn.total>1?min(this.relicManager.active[28][this.turn.main+1],lastEnergy):0))-(this.modded(5)?max(3-this.turn.total,0):0),this.turn.main)
            }
            if(this.energy.temp[this.turn.main]>0){
                this.addEnergy(this.energy.temp[this.turn.main],this.turn.main)
            }else if(this.energy.temp[this.turn.main]<0){
                this.loseEnergy(-this.energy.temp[this.turn.main],this.turn.main)
            }
            this.energy.temp[this.turn.main]=0
            extra=true
        }else{
            combatant.interiorStatus[0]=0
            if(this.players==2){
                this.turn.main=this.turn.main==this.turn.swivel?1-this.turn.main:this.turn.main>=2?this.turn.main+1:2
            }else{
                this.turn.main++
            }
        }
        if(combatant.getStatus('No Extra Turns Next Turn')>0){
            combatant.statusEffect('No Extra Turns',combatant.getStatus('No Extra Turns Next Turn'))
            combatant.status.main[findList('No Extra Turns Next Turn',combatant.status.name)]=0
        }
        this.turn.noDraw=noDraw
        if(this.turn.main>=this.players){
            this.tileManager.activate()
            this.sendReinforce()
            this.tileManager.fire()
            this.turnManager.loadEnemyTurns()
            this.combatantManager.enableCombatants()
        }else{
            combatant=this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(this.turn.main)]
            if((combatant.life<=0||combatant.dead)&&this.turn.main<this.players){
                this.endTurn()
            }else if(combatant.getStatus('Distracted')>0){
                combatant.statusEffect('Distracted',-1)
                this.endTurn()
            }else{
                //combatant.tick()
                if(extra){
                    this.cardManagers[this.turn.main].bufferedTurn=30
                }else{
                    this.freshTurn()
                    this.newTurn()
                    this.freshTurnPost()
                }
            }
        }
        this.updateTargetting()
    }
    baselineEnergy(player,gen,combatant){
        let effectiveGen=variants.mtg?copyArray(gen):gen
        if(variants.mtg){
            if(combatant.retainAllEnergy()){
                for(let a=0,la=this.energy.crystal[player].length;a<la;a++){
                    effectiveGen.splice(0,0,this.energy.crystal[player][la-1-a][0])
                    this.energy.crystal[player].splice(la-1-a,1)
                    a--
                    la--
                }
            }else{
                if(this.relicManager.hasRelic(424,player)){
                    for(let a=0,la=this.relicManager.active[424][player+1];a<la;a++){
                        let index=-1
                        for(let b=0,lb=this.energy.crystal[player].length;b<lb;b++){
                            if(this.energy.crystal[player][b][0]==6){
                                index=b
                                b=lb
                            }
                        }
                        if(index>=0){
                            effectiveGen.splice(0,0,this.energy.crystal[player][index][0])
                            this.energy.crystal[player].splice(index,1)
                        }
                    }
                }
                if(this.relicManager.hasRelic(363,player)){
                    for(let a=0,la=this.relicManager.active[363][player+1];a<la;a++){
                        if(this.energy.crystal[player].length>0){
                            let index=floor(random(0,this.energy.crystal[player].length))
                            effectiveGen.splice(0,0,this.energy.crystal[player][index][0])
                            this.energy.crystal[player].splice(index,1)
                        }
                    }
                }
            }
            this.resetEnergyCrystal(player)
            this.energy.main[player]=[0,0,0,0,0,0,0]
            let cap=484
            for(let a=0,la=this.energy.crystal[player].length;a<la;a++){
                let goal=a==0?459:this.energy.crystal[player][a-1][1]-25
                cap=min(goal,cap)
            }
            for(let a=0,la=effectiveGen.length;a<la;a++){
                this.energy.main[player][effectiveGen[a]]++
                this.energy.crystalTotal[player][effectiveGen[a]]++
                cap-=25
                this.energy.crystal[player].push([effectiveGen[a],cap,0,true,false,false,true])
            }
        }else{
            this.energy.main[player]=gen
        }
    }
    singularBaselineEnergy(player){
        let effectiveGen=variants.mtg?copyArray(this.energy.gen[player]):this.energy.gen[player]
        if(variants.mtg){
            this.resetEnergyCrystal(player)
            this.energy.main[player]=[0,0,0,0,0,0,0]
            let cap=484
            for(let a=0,la=this.energy.crystal[player].length;a<la;a++){
                let goal=a==0?459:this.energy.crystal[player][a-1][1]-25
                cap=min(goal,cap)
            }
            for(let a=0,la=effectiveGen.length;a<la;a++){
                this.energy.main[player][effectiveGen[a]]++
                this.energy.crystalTotal[player][effectiveGen[a]]++
                cap-=25
                this.energy.crystal[player].push([effectiveGen[a],cap,0,true,false,false,true])
            }
        }else{
            this.energy.main[player]=gen
        }
    }
    setTurn(value){
        let reverses=0
        for(let a=0,la=this.players;a<la;a++){
            reverses+=this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(a)].getStatus('Turn Reversal')>0?1:0
        }
        let old=this.turn.total
        if(reverses%2==1){
            //this.turn.total=max(0,this.turn.total*2-value)
            this.turn.total=this.turn.total*2-value
        }else{
            this.turn.total=value
        }
        //this.cardManagers.forEach(cardManager=>cardManager.allEffect(2,63))
        this.cardManagers.forEach(cardManager=>cardManager.allEffectArgs(2,87,[old,value]))
    }
    freshTurn(){
        let combatant=this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(this.turn.main)]
        if(!this.tutorialManager.active&&combatant.life>0&&!combatant.dead){
            if(this.turn.total<=1+this.relicManager.active[448][this.turn.main+1]){
                if(!variants.initiative){
                    let level=this.relicManager.hasRelic(587,this.turn.main)?1:0
                    for(let a=0,la=1+(this.relicManager.hasRelic(141,this.turn.main)?-1:0)+(this.relicManager.hasRelic(107,this.turn.main)?1:0);a<la;a++){
                        if(this.modded(257)){
                            this.cardManagers[this.turn.main].hand.add(findName('Fatigue',types.card),level,constants.playerNumber+1)
                        }else{
                            this.cardManagers[this.turn.main].hand.add(findName('Initiative',types.card),level,0)
                        }
                    }
                }
            }
            if(this.turn.total==1){
                switch(this.encounter.name){
                    case 'Rewriter': case '-h Rewriter':
                        this.cardManagers[this.turn.main].hand.add(findName('Rewrite',types.card),0,0)
                    break
                    /*case 'Duck Hunt': case 'Duck Hunt Reverse':
                        for(let a=0,la=3;a<la;a++){
                            this.dropDrawShuffle(this.turn.main,findName('Hunting\nRifle',types.card),0,0)
                        }
                    break*/
                    /*case 'Shield Prison Guard':
                        this.cardManagers[this.turn.main].hand.add(findName('Handcuffed',types.card),0,constants.playerNumber+1)
                    break*/
                }
                this.cardManagers[this.turn.main].switchCheck()
                if(variants.witch){
                    this.cardManagers[this.turn.main].hand.add(findName('Slot\nShift',types.card),0,0)
                }
            }
        }
    }
    freshTurnPost(){
        this.relicManager.activate(2,[this.turn.total,this.turn.main,this.cardManagers[this.turn.main].hand.lastTurnPlayed])
    }
    subTurn(){
        let combatant=this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(this.turn.main)]
        combatant.tick()
        this.attackManager.deTarget()
        if(this.tutorialManager.active){
            this.cardManagers[this.turn.main].allEffect(2,103)
        }else if(combatant.life>0&&!combatant.dead){
            /*if(this.turn.total<=1+this.relicManager.active[448][this.turn.main+1]){
                if(!variants.initiative){
                    let level=this.relicManager.hasRelic(587,this.turn.main)?1:0
                    for(let a=0,la=1+(this.relicManager.hasRelic(141,this.turn.main)?-1:0)+(this.relicManager.hasRelic(107,this.turn.main)?1:0);a<la;a++){
                        if(this.modded(257)){
                            this.cardManagers[this.turn.main].hand.add(findName('Fatigue',types.card),level,constants.playerNumber+1)
                        }else{
                            this.cardManagers[this.turn.main].hand.add(findName('Initiative',types.card),level,0)
                        }
                    }
                }
            }
            if(this.turn.total==1){
                switch(this.encounter.name){
                    case 'Rewriter': case '-h Rewriter':
                        this.cardManagers[this.turn.main].hand.add(findName('Rewrite',types.card),0,0)
                    break
                    case 'Duck Hunt':
                        for(let a=0,la=3;a<la;a++){
                            this.dropDrawShuffle(this.turn.main,findName('Hunting\nRifle',types.card),0,0)
                        }
                    break
                    case 'Shield Prison Guard':
                        this.cardManagers[this.turn.main].hand.add(findName('Handcuffed',types.card),0,constants.playerNumber+1)
                    break
                }
                this.cardManagers[this.turn.main].switchCheck()
                if(variants.witch){
                    this.cardManagers[this.turn.main].hand.add(findName('Slot\nShift',types.card),0,0)
                }
            }*/
            if((this.turn.total==1||!variants.witch)&&!variants.blackjack){
                //this above if statement just deals with deprecated variants, in reality this always runs
                this.cardManagers[this.turn.main].allEffect(3,47)
                if(this.cardManagers[this.turn.main].reserve.cards.length+this.cardManagers[this.turn.main].discard.cards.length<this.cardManagers[this.turn.main].drawAmount&&this.cardManagers[this.turn.main].hand.cards.length>0&&this.cardManagers[this.turn.main].hand.numberAbstract(13,[])>0){
                    this.cardManagers[this.turn.main].bufferedTurn=30
                }else{
                    if(this.turn.noDraw){
                        this.turnDraw=false
                    }else{
                        this.cardManagers[this.turn.main].turnDraw(this.turn.total)
                    }
                    if(combatant.getStatus('No Draw Next Turn')>0){
                        combatant.status.main[findList('No Draw',combatant.status.name)]+=combatant.getStatus('No Draw Next Turn')
                        combatant.status.main[findList('No Draw Next Turn',combatant.status.name)]=0
                    }
                }
                if(variants.mtg){
                    this.cardManagers[this.turn.main].mtgLastColor=6
                }
            }else if(variants.witch){
                this.cardManagers[this.turn.main].allEffect(3,42)
            }
        }
        this.attackManager.clear()
    }
    startTurn(){
        this.turn.active=false
        if(this.modded(109)){
            this.combatantManager.allEffect(7,[this.counter.enemy-this.counter.killed-1])
        }
        if(this.modded(110)){
            this.combatantManager.allEffect(6,[2*(this.counter.enemy-this.counter.killed-1)])
        }
        if(this.modded(137)&&floor(random(0,20))==0){
            for(let a=0,la=this.nodeManager.world+1;a<la;a++){
                this.quickReinforce('Management Robot')
            }
        }
        this.turn.main=this.players==2?this.turn.swivel:0
        this.setTurn(this.turn.total+1)
        this.turn.time=game.turnTime
        this.counter.turnKilled=0
        let combatant
        for(let a=0,la=this.energy.gen.length;a<la;a++){
            combatant=this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(a)]
            let lastEnergy=this.getEnergy(this.turn.main)
            this.baselineEnergy(a,this.energy.gen[a],combatant)
            if(!variants.mtg){
                this.addEnergy(max(0,(combatant.retainAllEnergy()?lastEnergy:this.relicManager.hasRelic(28,this.turn.main)&&this.turn.total>1?min(this.relicManager.active[28][this.turn.main+1],lastEnergy):0))-(this.modded(5)?max(3-this.turn.total,0):0)+this.energy.temp[this.turn.main],this.turn.main)
            }
            this.energy.temp[a]=0
            //combatant.tick()
        }
        combatant=this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(this.turn.main)]
        this.combatantManager.setupCombatants()
        this.combatantManager.unmoveCombatants()
        this.combatantManager.enableCombatantsAlt()
        this.combatantManager.resetCombatantsAnim()
        this.tileManager.tick()
        this.tileManager.activate()
        this.combatantManager.tickPostTile()
        this.combatantManager.setTargets()
        this.combatantManager.activateCombatants(0,0)
        this.updateTargetting()
        this.turnManager.clear()
        /*this.subTurn()
        this.cardManagers[this.turn.main].allEffect(3,39)
        if(variants.cyclicDraw||variants.blackjack){
            this.cardManagers[0].regenDrops()
        }*/
        //this.relicManager.activate(2,[this.turn.total,this.turn.main,this.cardManagers[this.turn.main].hand.lastTurnPlayed])
        this.freshTurn()
        this.newTurn()
        this.freshTurnPost()
        this.relicManager.activate(0,[this.turn.total,this.encounter.class])
        this.loadReinforce()
        /*for(let a=0,la=this.energy.gen.length;a<la;a++){
            combatant=this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(a)]
            combatant2=this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(a)]
            //combatant.tick()
            //combatant2.tick()
        }*/
        if((combatant.life<=0||combatant.dead)&&this.turn.main<this.players){
            this.endTurn()
        }else if(combatant.getStatus('Distracted')>0){
            combatant.statusEffect('Distracted',-1)
            this.endTurn()
        }else{
            this.turn.active=true
        }
    }
    getXBoost(player){
        let userCombatant=this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)]
        return this.relicManager.active[121][player+1]*2+userCombatant.getStatus('X Cost Boost')+userCombatant.getStatus('All X Cost Boost')
    }
    standardColorize(card){
        return variants.mtg?(types.card[card].mtg!=undefined?copyArray(types.card[card].mtg.color):[0]):types.card[card].list
    }
    countCard(card,player,mode){
        let cardClass=card.spec.includes(12)?card.class[mode]:card.class
        this.cardManagers[player].hand.totalPlayed[0]++
        if(cardClass!=0){
            this.cardManagers[player].hand.totalPlayed[cardClass]++
        }
        this.cardManagers[player].hand.turnPlayed[0]++
        if(cardClass!=0){
            this.cardManagers[player].hand.turnPlayed[cardClass]++
            switch(cardClass){
                case 2:
                    this.cardManagers[player].discard.allEffectArgs(92,[[12669],this.cardManagers[player].hand.turnPlayed[cardClass]])
                    this.cardManagers[player].reserve.allEffectArgs(92,[[12669],this.cardManagers[player].hand.turnPlayed[cardClass]])
                break
                case 11:
                    this.cardManagers[player].discard.allEffectArgs(92,[[12639],this.cardManagers[player].hand.turnPlayed[cardClass]])
                    this.cardManagers[player].reserve.allEffectArgs(92,[[12639],this.cardManagers[player].hand.turnPlayed[cardClass]])
                break
            }
        }
        this.cardManagers[player].hand.turnPlayedEdition[card.edition]++
    }
    playCard(card,player,mode){
        let cardClass=card.spec.includes(12)?card.class[mode]:card.class
        let userCombatant=this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)]
        let spec=card.spec.includes(12)?card.reality[mode]:card.spec
        if(spec.includes(54)&&userCombatant.getStatus('Discus Flip Top')>0){
            for(let a=0,la=userCombatant.getStatus('Discus Flip Top');a<la;a++){
                if(this.cardManagers[player].discard.cards.length>a){
                    this.cardManagers[player].discard.send(this.cardManagers[player].hand.cards,this.cardManagers[player].discard.cards.length-1-a,this.cardManagers[player].discard.cards.length-a,1)
                }
            }
        }
        if(spec.includes(86)&&userCombatant.getStatus('Wheel Flip Top')>0){
            for(let a=0,la=userCombatant.getStatus('Wheel Flip Top');a<la;a++){
                if(this.cardManagers[player].discard.cards.length>a){
                    this.cardManagers[player].discard.send(this.cardManagers[player].hand.cards,this.cardManagers[player].discard.cards.length-1-a,this.cardManagers[player].discard.cards.length-a,1)
                }
            }
        }
        if(spec.includes(0)){
            this.cardManagers[player].fatigue()
        }
        if(spec.includes(16)){
            this.cardManagers[player].fatigue(true)
            this.cardManagers[player].fatigue(true)
        }
        if(spec.includes(14)){
            this.cardManagers[player].fatigue(true)
            this.cardManagers[player].fatigue(true)
            this.cardManagers[player].fatigue(true)
        }
        if(spec.includes(18)){
            for(let a=0,la=4;a<la;a++){
                this.cardManagers[player].fatigue(true)
            }
        }
        if(spec.includes(46)){
            for(let a=0,la=6;a<la;a++){
                this.cardManagers[player].fatigue(true)
            }
        }
        if(spec.includes(45)){
            for(let a=0,la=8;a<la;a++){
                this.cardManagers[player].fatigue(true)
            }
        }
        if(spec.includes(44)){
            for(let a=0,la=10;a<la;a++){
                this.cardManagers[player].fatigue(true)
            }
        }
        if(spec.includes(51)){
            for(let a=0,la=16;a<la;a++){
                this.cardManagers[player].fatigue(true)
            }
        }
        if(spec.includes(50)){
            for(let a=0,la=20;a<la;a++){
                this.cardManagers[player].fatigue(true)
            }
        }
        if(spec.includes(49)){
            for(let a=0,la=24;a<la;a++){
                this.cardManagers[player].fatigue(true)
            }
        }
        if(spec.includes(19)){
            this.cardManagers[player].heavyFatigue(true)
        }
        if(spec.includes(17)){
            for(let a=0,la=this.getEnergy(player);a<la;a++){
                this.cardManagers[player].fatigue(true)
            }
        }
        if(spec.includes(22)){
            this.cardManagers[player].draw(1)
        }
        if(spec.includes(24)){
            this.cardManagers[player].draw(2)
        }
        if(spec.includes(32)){
            this.quickReinforce('Inconsistent')
        }
        if(spec.includes(76)){
            this.cardManagers[player].hand.discard(1)
        }
        if(spec.includes(77)){
            userCombatant.addBlock(userCombatant.diceRoll(1,6))
        }
        if(spec.includes(78)){
            userCombatant.statusEffect('Cycle Skill',1)
        }
        if(this.modded(101)){
            this.cardManagers[player].hand.randomEffect(0)
            this.cardManagers[player].draw(1)
        }
        if(this.modded(225)){
            userCombatant.statusEffect('Temporary Strength',-1)
        }
        if(this.modded(242)){
            userCombatant.block=max(0,userCombatant.block-1)
        }
        if(variants.running){
            for(let a=0,la=this.cardManagers[player].hand.cards.length;a<la;a++){
                if(!this.cardManagers[player].hand.cards[a].deSize){
                    this.cardManagers[player].hand.cards[a].deSize=true
                    a=la
                }
            }
            this.cardManagers[player].draw(1)
        }
        this.stats.played[player][0]++
        this.stats.played[player][cardClass]++
        //mark edition
        if(this.modded(155)){
            switch(card.edition){
                case 1:
                    //if(this.relicManager.hasRelic(354,player)){
                    if(this.relicManager.hasRelic(746,player)){
                        //userCombatant.loseHealth(1+1*this.relicManager.active[354][player+1])
                        //this.combatantManager.allEffect(7,[1+1*this.relicManager.active[354][player+1]])
                        //this.combatantManager.allEffect(7,[1+this.relicManager.active[746][player+1]])
                        this.combatantManager.allEffect(7,[3+3*this.relicManager.active[746][player+1]])
                    }else{
                        //userCombatant.loseHealth(1)
                        //this.combatantManager.allEffect(7,[1])
                        this.combatantManager.allEffect(7,[3])
                    }
                break
                case 2:
                    if(this.relicManager.hasRelic(349,player)){
                        userCombatant.block=max(0,userCombatant.block-(5+5*this.relicManager.active[349][player+1]))
                    }else{
                        userCombatant.block=max(0,userCombatant.block-5)
                    }
                break
                case 3:
                    userCombatant.statusEffect('Temporary Strength',-2)
                break
                case 4:
                    this.loseEnergy(1,player)
                    if(this.relicManager.hasRelic(249,player)){
                        this.attackManager.editionCard(-6)
                    }
                break
                case 5:
                    this.cardManagers[player].hand.randomEffect(0,[])
                    this.cardManagers[player].hand.randomEffect(0,[])
                break
                case 6:
                    this.attackManager.editionCard(-6)
                    if(this.relicManager.hasRelic(249,player)){
                        this.loseEnergy(1,player)
                    }
                break
                case 7:
                    this.cardManagers[player].draw(1)
                break
                case 8:
                    this.cardManagers[player].hand.randomEffect(0,[])
                break
                case 9:
                    //this.loseCurrency(25,player)
                    this.loseCurrency(10,player)
                break
                case 10:
                    userCombatant.loseHealth(1)
                break
            }
        }else{
            switch(card.edition){
                case 1:
                    //if(this.relicManager.hasRelic(354,player)){
                    if(this.relicManager.hasRelic(746,player)){
                        //userCombatant.heal(1+1*this.relicManager.active[354][player+1])
                        //this.combatantManager.allEffect(19,[1+1*this.relicManager.active[354][player+1]])
                        //this.combatantManager.allEffect(19,[1+this.relicManager.active[746][player+1]])
                        this.combatantManager.allEffect(19,[3+3*this.relicManager.active[746][player+1]])
                    }else{
                        //userCombatant.heal(1)
                        //this.combatantManager.allEffect(19,[1])
                        this.combatantManager.allEffect(19,[3])
                    }
                break
                case 2:
                    if(this.relicManager.hasRelic(349,player)){
                        userCombatant.addBlock(5+5*this.relicManager.active[349][player+1])
                    }else{
                        userCombatant.addBlock(5)
                    }
                break
                case 3:
                    userCombatant.statusEffect('Temporary Strength',2)
                break
                case 4:
                    this.addSpecificEnergy(1,player,6)
                    if(this.relicManager.hasRelic(249,player)){
                        this.attackManager.editionCard(6)
                    }
                break
                case 5:
                    this.cardManagers[player].draw(2)
                break
                case 6:
                    this.attackManager.editionCard(6)
                    if(this.relicManager.hasRelic(249,player)){
                        this.addSpecificEnergy(1,player,6)
                    }
                break
                case 7:
                    this.cardManagers[player].hand.randomEffect(0,[])
                break
                case 8:
                    //this.cardManagers[player].addRandomAbstract(2,0,0,0,7,[],[3,[1]])
                    this.overlayManager.overlays[10][player].active=true
                    this.overlayManager.overlays[10][player].activate([card.level,[0,3],57,[],[]])
                break
                case 9:
                    //this.addCurrency(25,player)
                    this.addCurrency(10,player)
                break
                case 10:
                    userCombatant.heal(1)
                break
            }
        }
        if(userCombatant.name=='Daiyousei'){
            //userCombatant.vision++
            userCombatant.gainVision(userCombatant.elemental?-1:1)
        }
        if(userCombatant.fugue>0){
            userCombatant.fugue--
            this.addSpecificEnergy(1,player,6)
            this.cardManagers[player].draw(1)
        }
        let effectiveCost=variants.mtg?(card.specialCost?card.cost[0]:card.cost.length):card.cost
        //let xCost=variants.mtg?card.cost.includes(-3):card.cost==-1
        let xCost=card.getCost(4)
        switch(cardClass){
            case 1:
                if(userCombatant.getStatus('Must Attack or Take Damage')>0){
                    userCombatant.status.main[findList('Must Attack or Take Damage',userCombatant.status.name)]=0
                }
                if(userCombatant.getStatus('Attack Discover Attack')>0){
                    this.overlayManager.overlays[10][player].active=true
                    for(let a=0,la=userCombatant.getStatus('Attack Discover Attack');a<la;a++){
                        this.overlayManager.overlays[10][player].activate([0,[0,3],57,[],[[1,1]]])
                    }
                }
                if(effectiveCost>=2&&userCombatant.getStatus('2+ Cost Attack Energy')>0){
                    this.addEnergy(userCombatant.getStatus('2+ Cost Attack Energy'),player)
                }
                if(effectiveCost>=2&&userCombatant.getStatus('2+ Cost Attack (E)')>0){
                    this.addSpecificEnergy(userCombatant.getStatus('2+ Cost Attack (E)'),player,6)
                }
                if(this.cardManagers[player].hand.turnPlayed[1]==1&&userCombatant.getStatus('Bleed')>0){
                    userCombatant.takeDamage(userCombatant.getStatus('Bleed'),-1)
                }
                if(this.cardManagers[player].hand.turnPlayed[1]==1&&userCombatant.getStatus('Auto Follow-Up')>0){
                    this.cardManagers[player].reserve.sendAbstract(this.cardManagers[player].hand.cards,userCombatant.getStatus('Auto Follow-Up'),10,16,[71,72])
                }
                if(this.cardManagers[player].hand.lastPlayed[0].class==11&&userCombatant.getStatus('Skill to Attack Draw Skill')>0){
                    this.cardManagers[player].drawAbstract(userCombatant.getStatus('Skill to Attack Draw Skill'),0,0,[11])
                }
                if(card.name.includes('Cable')&&userCombatant.getStatus('Cable Claw Up')>0){
                    userCombatant.statusEffect('Claw Up',userCombatant.getStatus('Cable Claw Up'))
                }
            break
            case 2:
                if(userCombatant.getStatus('Defense Draw')>0){
                    this.cardManagers[player].draw(userCombatant.getStatus('Defense Draw'))
                }
                if(this.cardManagers[player].hand.lastPlayed[0].class==11&&userCombatant.getStatus('Skill to Defense Draw Skill')>0){
                    this.cardManagers[player].drawAbstract(userCombatant.getStatus('Skill to Defense Draw Skill'),0,0,[11])
                }
            break
            case 3:
                if(userCombatant.getStatus('Movement Draw')>0){
                    this.cardManagers[player].draw(userCombatant.getStatus('Movement Draw'))
                }
                if(userCombatant.getStatus('Double Damage Without Movement')>0){
                    userCombatant.statusEffect('Double Damage Without Movement',-1)
                }
                if(card.basic&&userCombatant.getStatus('Step Draw')>0){
                    this.cardManagers[player].draw(userCombatant.getStatus('Step Draw'))
                }
            break
            case 4:
                if(userCombatant.getStatus('Power Draw')>0){
                    this.cardManagers[player].draw(userCombatant.getStatus('Power Draw'))
                }
                if(userCombatant.getStatus('Power Basic Orb')>0){
                    for(let a=0,la=userCombatant.getStatus('Power Basic Orb');a<la;a++){
                        userCombatant.holdOrb(0)
                    }
                }
                if(userCombatant.getStatus('Double Damage Without Power')>0){
                    userCombatant.statusEffect('Double Damage Without Power',-1)
                }
                if(userCombatant.getStatus('Power Energy Next Turn')>0){
                    userCombatant.statusEffect('Energy Next Turn',userCombatant.getStatus('Power Energy Next Turn'))
                }
                if(userCombatant.getStatus('Power (N) Next Turn')>0){
                    userCombatant.statusEffect('(N) Next Turn',userCombatant.getStatus('Power (N) Next Turn'))
                }
                if(userCombatant.getStatus('Power Strength')>0){
                    userCombatant.statusEffect('Strength',userCombatant.getStatus('Power Strength'))
                }
                if(userCombatant.getStatus('Power Dexterity')>0){
                    userCombatant.statusEffect('Dexterity',userCombatant.getStatus('Power Dexterity'))
                }
                if(userCombatant.getStatus('Power Claw Up')>0){
                    userCombatant.statusEffect('Claw Up',userCombatant.getStatus('Power Claw Up'))
                }
                this.cardManagers[player].discard.allEffectArgs(44,[8722])
                this.cardManagers[player].reserve.allEffectArgs(44,[8722])
            break
            case 5:
                if(userCombatant.getStatus('Status Exhaust')>0){
                    this.cardManagers[player].hand.exhaust(userCombatant.getStatus('Status Exhaust'))
                }
            break
            case 9:
                if(!spec.includes(55)&&userCombatant.getStatus('Ally Block')>0){
                    userCombatant.addBlock(userCombatant.getStatus('Ally Block'))
                }
            break
            case 11:
                if(userCombatant.getStatus('Skill Temporary Strength')>0){
                    userCombatant.statusEffect('Temporary Strength',userCombatant.getStatus('Skill Temporary Strength'))
                }
                if(userCombatant.getStatus('Skill Temporary Dexterity')>0){
                    userCombatant.statusEffect('Temporary Dexterity',userCombatant.getStatus('Skill Temporary Dexterity'))
                }
                if(userCombatant.getStatus('Skill Draw')>0){
                    this.cardManagers[player].draw(userCombatant.getStatus('Skill Draw'))
                }
            break
            case 12:
                if(!spec.includes(60)&&userCombatant.getStatus('Wish Miracle')>0){
                    for(let a=0,la=userCombatant.getStatus('Wish Miracle');a<la;a++){
                        this.cardManagers[player].hand.add(findName('Miracle',types.card),0,0)
                    }
                }
            break
            case 13:
                if(userCombatant.getStatus('Quest Chain')>0){
                    this.cardManagers[player].hand.randomEffect(63,[userCombatant.getStatus('Quest Chain'),67])
                }
            break
        }
        if(userCombatant.getStatus('Card Play Block')>0){
            userCombatant.addBlock(userCombatant.getStatus('Card Play Block'))
        }
        if(userCombatant.getStatus('Card Play Radiation')>0){
            userCombatant.statusEffect('Radiation',userCombatant.getStatus('Card Play Radiation'))
        }
        if(effectiveCost>=2){
            if(userCombatant.getStatus('2+ Cost Energy')>0){
                this.addEnergy(userCombatant.getStatus('2+ Cost Energy'),player)
            }
            if(userCombatant.getStatus('2+ Cost (E)')>0){
                this.addSpecificEnergy(userCombatant.getStatus('2+ Cost (E)'),player,6)
            }
            if(userCombatant.getStatus('2+ Cost Draw')>0){
                this.cardManagers[player].draw(userCombatant.getStatus('2+ Cost Draw'))
            }
            if(userCombatant.getStatus('2+ Cost Strength')>0){
                userCombatant.statusEffect('Strength',userCombatant.getStatus('2+ Cost Strength'))
            }
            if(userCombatant.getStatus('2+ Cost Vigor')>0){
                userCombatant.statusEffect('Vigor',userCombatant.getStatus('2+ Cost Vigor'))
            }
            if(userCombatant.getStatus('2+ Cost Block')>0){
                userCombatant.addBlock(userCombatant.getStatus('2+ Cost Block'))
            }
            if(effectiveCost>=3){
                if(userCombatant.getStatus('3+ Cost Free Discus')>0){
                    for(let a=0,la=userCombatant.getStatus('3+ Cost Free Discus');a<la;a++){
                        this.cardManagers[player].hand.addAbstract(findName('Dual\nDiscus',types.card),0,0,0,[0])
                    }
                }
                if(userCombatant.getStatus('3+ Cost Free Upgraded Discus')>0){
                    for(let a=0,la=userCombatant.getStatus('3+ Cost Free Upgraded Discus');a<la;a++){
                        this.cardManagers[player].hand.addAbstract(findName('Dual\nDiscus',types.card),1,0,0,[0])
                    }
                }
                if(userCombatant.getStatus('3+ Cost Free Wheel')>0){
                    for(let a=0,la=userCombatant.getStatus('3+ Cost Free Wheel');a<la;a++){
                        this.cardManagers[player].hand.addAbstract(findName('Wheel\nGhost',types.card),0,0,0,[0])
                    }
                }
                if(userCombatant.getStatus('3+ Cost Free Upgraded Wheel')>0){
                    for(let a=0,la=userCombatant.getStatus('3+ Cost Free Upgraded Wheel');a<la;a++){
                        this.cardManagers[player].hand.addAbstract(findName('Wheel\nGhost',types.card),1,0,0,[0])
                    }
                }
                if(userCombatant.getStatus('3+ Cost Vigor')>0){
                    userCombatant.statusEffect('Vigor',userCombatant.getStatus('3+ Cost Vigor'))
                }
                if(userCombatant.getStatus('3+ Cost Block')>0){
                    userCombatant.addBlock(userCombatant.getStatus('3+ Cost Block'))
                }
                if(userCombatant.getStatus('3+ Cost Vitality')>0){
                    for(let a=0,la=userCombatant.getStatus('3+ Cost Vitality');a<la;a++){
                        this.dropDrawShuffle(player,findName('Vitality',types.card),0,0)
                    }
                }
            }else if(effectiveCost==2){
                if(userCombatant.getStatus('2 Cost Block')>0){
                    userCombatant.addBlock(userCombatant.getStatus('2 Cost Block'))
                }
            }
        }else if(effectiveCost==0){
            if(userCombatant.getStatus('0 Cost Vigor')>0){
                userCombatant.statusEffect('Vigor',userCombatant.getStatus('0 Cost Vigor'))
            }
            if(userCombatant.getStatus('0 Cost Block')>0){
                userCombatant.addBlock(userCombatant.getStatus('0 Cost Block'))
            }
            if(userCombatant.getStatus('0 Cost Temporary Strength')>0){
                userCombatant.statusEffect('Temporary Strength',userCombatant.getStatus('0 Cost Temporary Strength'))
            }
        }
        if(card.colorless()&&userCombatant.getStatus('Colorless Damage All')>0){
            this.combatantManager.allEffect(43,[userCombatant.getStatus('Colorless Damage All'),userCombatant.id])
        }
        if(card.rarity==0&&userCombatant.getStatus('Common Temporary Strength')>0){
            userCombatant.statusEffect('Temporary Strength',userCombatant.getStatus('Common Temporary Strength'))
        }
        if(spec.includes(25)){
            userCombatant.turnStatus[8]++
            if(userCombatant.getStatus('Gun Temporary Strength')>0){
                userCombatant.statusEffect('Temporary Strength',userCombatant.getStatus('Gun Temporary Strength'))
            }
            if(userCombatant.getStatus('Gun Block')>0){
                userCombatant.addBlock(userCombatant.getStatus('Gun Block'))
            }
            if(userCombatant.getStatus('Gun Draw')>0){
                this.cardManagers[player].draw(userCombatant.getStatus('Gun Draw'))
            }
        }
        if(userCombatant.getStatus('Play Limit')>0&&this.cardManagers[player].hand.turnPlayed[0]>=userCombatant.getStatus('Play Limit')){
            this.cardManagers[player].allEffect(2,2)
        }
        if(userCombatant.getStatus('Play Limit Combat')>0&&this.cardManagers[player].hand.turnPlayed[0]>=userCombatant.getStatus('Play Limit Combat')){
            this.cardManagers[player].allEffect(2,2)
        }
        if(spec.includes(20)&&userCombatant.getStatus('Claw Draw')>0){
            this.cardManagers[player].draw(userCombatant.getStatus('Claw Draw'))
        }
        if(spec.includes(35)&&userCombatant.getStatus('Countdown Chain')>0){
            this.cardManagers[player].hand.randomEffect(26,[userCombatant.getStatus('Countdown Chain')])
        }
        if(this.cardManagers[player].hand.totalPlayed[0]%5==0){
            if(userCombatant.getStatus('5 Card Energy')>0){
                this.addEnergy(userCombatant.getStatus('5 Card Energy'),player)
            }
            if(userCombatant.getStatus('5 Card Random Mana')>0){
                this.addSpecificEnergy(userCombatant.getStatus('5 Card Random Mana'),player,floor(random(0,7)))
            }
        }
        if(this.cardManagers[player].hand.totalPlayed[0]%13==0){
            if(userCombatant.getStatus('13 Card Block')>0){
                userCombatant.addBlock(userCombatant.getStatus('13 Card Block'))
            }
            if(userCombatant.getStatus('13 Card Draw')>0){
                this.cardManagers[player].draw(userCombatant.getStatus('13 Card Draw'))
            }
        }
        if(card.getBasic(-1)){
            if(userCombatant.getStatus('Basic Temporary Strength')>0){
                userCombatant.statusEffect('Temporary Strength',userCombatant.getStatus('Basic Temporary Strength'))
            }
            if(userCombatant.getStatus('Basic Temporary Dexterity')>0){
                userCombatant.statusEffect('Temporary Dexterity',userCombatant.getStatus('Basic Temporary Dexterity'))
            }
            if(userCombatant.getStatus('Basic Draw')>0){
                this.cardManagers[player].draw(userCombatant.getStatus('Basic Draw'))
            }
            if(userCombatant.getStatus('Basic Energy')>0){
                this.addEnergy(userCombatant.getStatus('Basic Energy'),player)
            }
            if(userCombatant.getStatus('Basic (E)')>0){
                this.addSpecificEnergy(userCombatant.getStatus('Basic (E)'),player,6)
            }
            if(card.getBasic(1)){
                //if((card.name=='Strike'||card.name=='Strike-'||card.name=='Strefend')&&userCombatant.getStatus('Strike Block')>0){
                if(userCombatant.getStatus('Strike Block')>0){
                    userCombatant.addBlock(userCombatant.getStatus('Strike Block'))
                }
                //if((card.name=='Strike'||card.name=='Strike-'||card.name=='Strefend')&&userCombatant.getStatus('Strike Lock On')>0){
                if(userCombatant.getStatus('Strike Lock On')>0){
                    switch(this.attackManager.attacks[this.attackManager.attacks.length-1].type){
                        case 1:
                            this.attackManager.attacks[this.attackManager.attacks.length-1].type=5117
                            this.attackManager.attacks[this.attackManager.attacks.length-1].effect.push(userCombatant.getStatus('Strike Lock On'))
                        break
                        case 5045:
                            this.attackManager.attacks[this.attackManager.attacks.length-1].type=5165
                            this.attackManager.attacks[this.attackManager.attacks.length-1].effect.push(userCombatant.getStatus('Strike Lock On'))
                        break
                    }
                }
            }
            if(card.getBasic(2)){
                if(userCombatant.getStatus('Defend Splash')>0){
                    this.combatantManager.areaAbstract(0,[userCombatant.getStatus('Defend Splash'),userCombatant.id,0],userCombatant.tilePosition,[3,userCombatant.id],[0,1],false,0)
                }
            }
        }
        if(userCombatant.getStatus('Card Delay Exhaust')>0){
            this.cardManagers[player].hand.exhaust(userCombatant.getStatus('Card Delay Exhaust'))
            userCombatant.status.main[findList('Card Delay Exhaust',userCombatant.status.name)]=0
        }
        if(userCombatant.getStatus('Card Delay Draw')>0){
            this.cardManagers[player].draw(userCombatant.getStatus('Card Delay Draw'))
            userCombatant.status.main[findList('Card Delay Draw',userCombatant.status.name)]=0
        }
        if(spec.includes(54)){
            if(userCombatant.getStatus('Discus Temporary Strength')>0){
                userCombatant.statusEffect('Temporary Strength',userCombatant.getStatus('Discus Temporary Strength'))
            }
            if(userCombatant.getStatus('Discus Temporary Dexterity')>0){
                userCombatant.statusEffect('Temporary Dexterity',userCombatant.getStatus('Discus Temporary Dexterity'))
            }
            if(userCombatant.getStatus('Discus Pure')>0){
                userCombatant.statusEffect('Pure',userCombatant.getStatus('Discus Pure'))
            }
            if(userCombatant.getStatus('Discus Draw')>0){
                this.cardManagers[player].draw(userCombatant.getStatus('Discus Draw'))
            }
        }
        if(spec.includes(86)){
            if(userCombatant.getStatus('Wheel Temporary Strength')>0){
                userCombatant.statusEffect('Temporary Strength',userCombatant.getStatus('Wheel Temporary Strength'))
            }
            if(userCombatant.getStatus('Wheel Temporary Dexterity')>0){
                userCombatant.statusEffect('Temporary Dexterity',userCombatant.getStatus('Wheel Temporary Dexterity'))
            }
            if(userCombatant.getStatus('Wheel Pure')>0){
                userCombatant.statusEffect('Pure',userCombatant.getStatus('Wheel Pure'))
            }
        }
        if(xCost){
            if(userCombatant.getStatus('X Cost Boost')>0){
                userCombatant.status.main[findList('X Cost Boost',userCombatant.status.name)]=0
            }
            if(userCombatant.getStatus('X Cost Vigor')>0){
                userCombatant.statusEffect('Vigor',userCombatant.getStatus('X Cost Vigor'))
            }
            if(userCombatant.getStatus('X Cost Block')>0){
                userCombatant.addBlock(userCombatant.getStatus('X Cost Block'))
            }
            if(userCombatant.getStatus('X Cost Energy')>0){
                this.addEnergy(userCombatant.getStatus('X Cost Energy'),player)
            }
            if(userCombatant.getStatus('X Cost (E)')>0){
                this.addSpecificEnergy(userCombatant.getStatus('X Cost (E)'),player,6)
            }
            if(userCombatant.getStatus('X Cost Chocolate Chip')>0){
                userCombatant.statusEffect('Chocolate Chip',userCombatant.getStatus('X Cost Chocolate Chip'))
            }
            if(userCombatant.getStatus('X Cost Strength')>0){
                userCombatant.statusEffect('Strength',userCombatant.getStatus('X Cost Strength'))
            }
        }
        switch(card.name){
            case 'Fatigue':
                if(userCombatant.getStatus('Fatigue Splash')>0){
                    this.combatantManager.areaAbstract(0,[userCombatant.getStatus('Fatigue Splash'),userCombatant.id,0],userCombatant.tilePosition,[3,userCombatant.id],[0,1],false,0)
                    this.particleManager.particlesBack.push(new particle(this.layer,userCombatant.position.x,userCombatant.position.y,93,[8]))
                }
                if(userCombatant.getStatus('Fatigue Splash Bleed')>0){
                    this.combatantManager.areaAbstract(2,['Bleed',userCombatant.getStatus('Fatigue Splash Bleed')],userCombatant.tilePosition,[3,userCombatant.id],[0,1],false,0)
                    this.particleManager.particlesBack.push(new particle(this.layer,userCombatant.position.x,userCombatant.position.y,93,[8]))
                }
            break
            case 'Token':
                if(userCombatant.getStatus('Token Draw')>0){
                    this.cardManagers[player].draw(userCombatant.getStatus('Token Draw'))
                }
                if(userCombatant.getStatus('Token Exhaust')>0){
                    this.cardManagers[player].hand.exhaust(userCombatant.getStatus('Token Exhaust'))
                }
                if(userCombatant.getStatus('Token Temporary Strength')>0){
                    userCombatant.statusEffect('Temporary Strength',userCombatant.getStatus('Token Temporary Strength'))
                }
            break
            case 'Dark\nMatter':
                if(userCombatant.getStatus('Dark Matter Fuel All')>0){
                    this.cardManagers[player].allEffectArgs(2,50,[userCombatant.getStatus('Dark Matter Fuel All')])
                }
                if(userCombatant.getStatus('Dark Matter Draw')>0){
                    this.cardManagers[player].draw(userCombatant.getStatus('Dark Matter Draw'))
                }
                if(userCombatant.getStatus('Dark Matter Block')>0){
                    userCombatant.addBlock(userCombatant.getStatus('Dark Matter Block'))
                }
            break
            case 'Pristine':
                if(userCombatant.getStatus('Pristine Draw')>0){
                    this.cardManagers[player].draw(userCombatant.getStatus('Pristine Draw'))
                }
            break
            case 'Smite': case 'Safety': case 'Insight':
                if(userCombatant.getStatus('Creation Block')>0){
                    userCombatant.addBlock(userCombatant.getStatus('Creation Block'))
                }
            break
        }
        if(spec.includes(70)&&userCombatant.getStatus('Shiv Block')>0){
            userCombatant.addBlock(userCombatant.getStatus('Shiv Block'))
        }
        if((card.name.includes('Silver')||spec.includes(52))){
            if(userCombatant.getStatus('Silver Block')>0){
                userCombatant.addBlock(userCombatant.getStatus('Silver Block'))
            }
            if(userCombatant.getStatus('Silver Draw')>0){
                this.cardManagers[player].draw(userCombatant.getStatus('Silver Draw'))
            }
            if(userCombatant.getStatus('Silver Vigor')>0){
                userCombatant.statusEffect('Vigor',userCombatant.getStatus('Silver Vigor'))
            }
            if(userCombatant.getStatus('Silver Temporary Strength')>0){
                userCombatant.statusEffect('Temporary Strength',userCombatant.getStatus('Silver Temporary Strength'))
            }
        }
        if(spec.includes(52)){
            if(userCombatant.getStatus('Mineral Block')>0){
                userCombatant.addBlock(userCombatant.getStatus('Mineral Block'))
            }
            if(userCombatant.getStatus('Mineral Draw')>0){
                this.cardManagers[player].draw(userCombatant.getStatus('Mineral Draw'))
            }
        }
        if(userCombatant.getStatus('Temporary Card Play Temporary Strength')>0){
            userCombatant.statusEffect('Temporary Strength',userCombatant.getStatus('Temporary Card Play Temporary Strength'))
        }
        if(spec.includes(84)){
            userCombatant.gainCaffeine(1)
            if(userCombatant.getStatus('Coffee Draw')>0){
                this.cardManagers[player].draw(userCombatant.getStatus('Coffee Draw'))
            }
            if(userCombatant.getStatus('Coffee Splash')>0){
                this.combatantManager.areaAbstract(0,[userCombatant.getStatus('Coffee Splash'),userCombatant.id,0],userCombatant.tilePosition,[3,userCombatant.id],[0,1],false,0)
            }
            if(userCombatant.getStatus('Coffee Temporary Strength')>0){
                userCombatant.statusEffect('Temporary Strength',userCombatant.getStatus('Coffee Temporary Strength'))
            }
            if(userCombatant.getStatus('Coffee Temporary Dexterity')>0){
                userCombatant.statusEffect('Temporary Dexterity',userCombatant.getStatus('Coffee Temporary Dexterity'))
            }
        }
        if(spec.includes(91)){
            if(userCombatant.getStatus('Process Draw')>0){
                this.cardManagers[player].draw(userCombatant.getStatus('Process Draw'))
            }
            if(userCombatant.getStatus('Process Block')>0){
                userCombatant.addBlock(userCombatant.getStatus('Process Block'))
            }
        }
        if(card.spec.includes(12)&&userCombatant.getStatus('Split Card Block')>0){
            userCombatant.addBlock(userCombatant.getStatus('Split Card Block'))
        }
        if(this.cardManagers[player].hand.turnPlayed[0]==5){
            if(userCombatant.getStatus('5 Card Turn Splash')>0){
                this.combatantManager.areaAbstract(0,[userCombatant.getStatus('5 Card Turn Splash'),userCombatant.id,0],userCombatant.tilePosition,[3,userCombatant.id],[0,1],false,0)
            }
        }
        this.combatantManager.playCardFront(cardClass,card)
        this.relicManager.activate(4,[cardClass,player,card,this.cardManagers[player].hand.turnPlayed])
        switch(this.encounter.badApple){
            case 0:
                if(card.name.replaceAll(`\n`,` `).split(` `).includes(`Bad`)){
                    this.encounter.badApple=1
                }
            break
            case 1:
                let splitted=card.name.replaceAll(`\n`,` `).split(` `)
                if(splitted.includes(`Apple`)){
                    this.encounter.badApple=2
                    window.open('https://www.youtube.com/watch?v=FtutLA63Cp8')
                }else if(!splitted.includes(`Bad`)){
                    this.encounter.badApple=0
                }
            break
        }
    }
    displayCurrency(){
        let outline=options.moneyOutline||stage.scene==`event`||stage.scene==`stash`
        this.layer.noStroke()
        if(outline){
            this.layer.stroke(0)
            this.layer.strokeWeight(0.4)
        }
        this.layer.fill(240,240,220)
        this.layer.ellipse(20,16,16)
        if(this.currency.money.length>1){
            this.layer.ellipse(this.layer.width-20,16,16)
        }
        if(outline){
            this.layer.noStroke()
        }
        this.layer.fill(220,220,200)
        this.layer.ellipse(20,16,10)
        if(this.currency.money.length>1){
            this.layer.ellipse(this.layer.width-20,16,10)
        }
        this.layer.fill(255,255,100)
        this.layer.ellipse(20,16,4)
        this.layer.triangle(19,13,21,13,20,9)
        this.layer.triangle(19,19,21,19,20,23)
        if(this.currency.money.length>1){
            this.layer.ellipse(this.layer.width-20,16,4)
            this.layer.triangle(this.layer.width-19,13,this.layer.width-21,13,this.layer.width-20,9)
            this.layer.triangle(this.layer.width-19,19,this.layer.width-21,19,this.layer.width-20,23)
        }
        this.layer.fill(230,230,210)
        if(outline){
            this.layer.stroke(0)
            this.layer.strokeWeight(1)
        }
        this.layer.textSize(16)
        this.layer.textAlign(LEFT,CENTER)
        //this.layer.text(this.currency.money[0],30,18)
        this.layer.text(this.currency.money[0],30,17.5)
        if(this.currency.money.length>1){
            this.layer.textAlign(RIGHT,CENTER)
            //this.layer.text(this.currency.money[1],this.layer.width-30,18)
            this.layer.text(this.currency.money[1],this.layer.width-30,17.5)
        }
        this.layer.textAlign(CENTER,CENTER)
    }
    addEnergy(amount,player){
        this.relicManager.activate(17,[amount,player])
        if(amount!=0&&player<this.players){
            //if(amount!=0){
            this.anim[amount>0?'energyUp':'energyDown']=1
            //}
            this.cardManagers[player].allEffectArgs(2,25,[amount])
            this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)].energyChange(amount)
            if(variants.mtg){
                this.energy.main[player][this.cardManagers[player].mtgLastColor]+=amount
            }else{
                this.energy.main[player]+=amount
            }
        }
    }
    addSpecificEnergy(amount,player,type,bypass=false){
        this.relicManager.activate(17,[amount,player])
        if(amount!=0&&player<this.players){
            //if(amount!=0){
            this.anim[amount>0?'energyUp':'energyDown']=1
            //}
            this.cardManagers[player].allEffectArgs(2,25,[amount])
            if(!bypass){
                this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)].energyChange(amount)
            }
            if(variants.mtg){
                if(type==-1){
                    for(let a=0,la=amount;a<la;a++){
                        let choice=floor(random(0,7))
                        this.energy.main[player][choice]+=amount
                        let cap=484
                        for(let a=0,la=this.energy.crystal[player].length;a<la;a++){
                            cap=min(a==0?459:this.energy.crystal[player][a-1][1]-25,cap)
                        }
                        cap-=25
                        this.energy.crystal[player].push([this.setupMtgManaChoice,cap,0,true,false,false,true])
                        this.energy.crystalTotal[player][this.setupMtgManaChoice]++
                    }
                }else{
                    this.energy.main[player][type]+=amount
                    for(let a=0,la=amount;a<la;a++){
                        let cap=484
                        for(let a=0,la=this.energy.crystal[player].length;a<la;a++){
                            cap=min(a==0?459:this.energy.crystal[player][a-1][1]-25,cap)
                        }
                        cap-=25
                        this.energy.crystal[player].push([type,cap,0,true,false,false,true])
                        this.energy.crystalTotal[player][type]++
                    }
                }
            }else{
                this.energy.main[player]+=amount
            }
        }
    }
    addEnergyGen(amount,player){
        if(player<this.players){
            if(amount!=0){
                this.anim[amount>0?'energyUp':'energyDown']=1
            }
            if(variants.mtg){
                for(let a=0,la=amount;a<la;a++){
                    this.energy.gen[player].push(6)
                }
            }else{
                this.energy.gen[player]+=amount
            }
        }
    }
    addSpecificEnergyGen(amount,player,type){
        if(player<this.players){
            if(amount!=0){
                this.anim[amount>0?'energyUp':'energyDown']=1
            }
            if(variants.mtg){
                for(let a=0,la=amount;a<la;a++){
                    this.energy.gen[player].push(type)
                }
            }else{
                this.energy.gen[player]+=amount
            }
        }
    }
    purify(amount,player){
        if(variants.mtg){
            for(let a=0,la=amount;a<la;a++){
                let cap=0
                for(let b=0,lb=this.energy.main[player].length;b<lb;b++){
                    if(b!=0&&b!=6){
                        cap=max(this.energy.main[player][b],cap)
                    }
                }
                if(cap>0){
                    let top=[]
                    for(let b=0,lb=this.energy.main[player].length;b<lb;b++){
                        if(b!=0&&b!=6&&cap==this.energy.main[player][b]){
                            top.push(b)
                        }
                    }
                    if(top.length>0){
                        let choice=top[floor(random(0,top.length))]
                        this.energy.main[player][choice]--
                        this.energy.main[player][0]++
                        this.energy.crystalTotal[player][choice]--
                        this.energy.crystalTotal[player][0]++
                        let crystals=[]
                        for(let b=0,lb=this.energy.crystal[player].length;b<lb;b++){
                            if(this.energy.crystal[player][b][0]==choice&&this.energy.crystal[player][b][3]){
                                crystals.push(b)
                            }
                        }
                        if(crystals.length>0){
                            let index=crystals[floor(random(0,crystals.length))]
                            this.energy.crystal[player][index][3]=false
                            this.energy.crystal[player][index][6]=false
                            this.energy.crystal[player].splice(index,0,[0,this.energy.crystal[player][index][1],0,true,this.energy.crystal[player][index][4],this.energy.crystal[player][index][5],true])
                        }
                    }
                }
            }
        }
    }
    loseEnergy(amount,player){
        this.relicManager.activate(17,[-amount,player])
        this.energy.lastSpend[player]=variants.mtg?[]:amount
        if(player<this.players){
            if(amount!=0){
                this.anim[amount>0?'energyDown':'energyUp']=1
            }
            this.cardManagers[player].allEffectArgs(2,25,[-amount])
            this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)].energyChange(-amount)
            if(variants.mtg){
                let available=[]
                for(let a=0,la=this.energy.main[player].length;a<la;a++){
                    for(let b=0,lb=this.energy.main[player][a];b<lb;b++){
                        available.push(a)
                    }
                }
                for(let a=0,la=amount;a<la;a++){
                    if(available.length>0){
                        let index=floor(random(0,available.length))
                        this.energy.main[player][available[index]]--
                        this.energy.lastSpend[player].push(available[index])
                        available.splice(index,1)
                    }
                }
            }else{
                this.energy.main[player]-=amount
            }
        }
    }
    loseSpecificEnergy(amount,player,type){
        this.relicManager.activate(17,[-amount,player])
        this.energy.lastSpend[player]=variants.mtg?[]:amount
        if(player<this.players){
            if(amount!=0){
                this.anim[amount>0?'energyDown':'energyUp']=1
            }
            this.cardManagers[player].allEffectArgs(2,25,[-amount])
            this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)].energyChange(-amount)
            if(type==6){
                let amountLeft=amount
                for(let a=0,la=amountLeft;a<la;a++){
                    for(let b=0,lb=this.energy.crystal[player].length;b<lb;b++){
                        if(this.energy.crystal[player][lb-1-b][3]&&this.energy.crystal[player][lb-1-b][0]!=6&&amountLeft>0){
                            this.energy.crystal[player][lb-1-b][3]=false
                            this.energy.crystalTotal[player][this.energy.crystal[player][lb-1-b][0]]--
                            this.energy.main[player][this.energy.crystal[player][lb-1-b][0]]--
                            this.energy.lastSpend[player].push(this.energy.crystal[player][lb-1-b][0])
                            b=lb
                            amountLeft--
                        }
                    }
                }
                if(amountLeft>0){
                    for(let a=0,la=amountLeft;a<la;a++){
                        for(let b=0,lb=this.energy.crystal[player].length;b<lb;b++){
                            if(this.energy.crystal[player][lb-1-b][3]&&amountLeft>0){
                                this.energy.crystal[player][lb-1-b][3]=false
                                this.energy.crystalTotal[player][this.energy.crystal[player][lb-1-b][0]]--
                                this.energy.main[player][this.energy.crystal[player][lb-1-b][0]]--
                                this.energy.lastSpend[player].push(this.energy.crystal[player][lb-1-b][0])
                                b=lb
                                amountLeft--
                            }
                        }
                    }
                }
            }else{
                let left=amount
                if(this.energy.main[player][type]>=left){
                    this.energy.main[player][type]-=left
                    for(let a=0,la=left;a<la;a++){
                        this.energy.lastSpend[player].push(type)
                    }
                    left=0
                }else if(this.energy.main[player][type]>0){
                    left-=this.energy.main[player][type]
                    for(let a=0,la=this.energy.main[player][type];a<la;a++){
                        this.energy.lastSpend[player].push(type)
                    }
                    this.energy.main[player][type]=0
                }
                if(left>0){
                    if(this.energy.main[player][6]>=left){
                        this.energy.main[player][6]-=left
                        for(let a=0,la=left;a<la;a++){
                            this.energy.lastSpend[player].push(6)
                        }
                        left=0
                    }else if(this.energy.main[player][6]>0){
                        left-=this.energy.main[player][6]
                        for(let a=0,la=this.energy.main[player][6];a<la;a++){
                            this.energy.lastSpend[player].push(6)
                        }
                        this.energy.main[player][6]=0
                    }
                }
            }
        }
    }
    mtgCountCost(cost,player,cards){
        let userCombatant=this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)]
        this.energy.lastSpend[player]=[]
        let costLeft=copyArray(cost)
        let effectiveEnergy=[0,0,0,0,0,0,0]
        for(let a=0,la=this.energy.crystal[player].length;a<la;a++){
            if(this.energy.crystal[player][a][4]){
                effectiveEnergy[this.energy.crystal[player][a][0]]+=(userCombatant.getStatus('Double Countdowns')>0?2:1)
            }
        }
        return mtgAutoCost(effectiveEnergy,costLeft,2,[cards],true)
    }
    mtgLose(player,energyPay){
        for(let a=0,la=energyPay.length;a<la;a++){
            if(this.energy.main[player][energyPay[a]]>0){
                this.energy.main[player][energyPay[a]]--
                this.energy.lastSpend[player].push(energyPay[a])
            }
        }
    }
    mtgCost(cost,player,cards,halving=false){
        let chainedEnergy=[]
        for(let a=0,la=this.energy.crystal[player].length;a<la;a++){
            chainedEnergy.push(this.energy.crystal[player][a][0])
        }
        this.attackManager.mtgEnergy=chainedEnergy
        this.energy.lastSpend[player]=[]
        let costLeft=copyArray(cost)
        let effectiveEnergy=[0,0,0,0,0,0,0]
        for(let a=0,la=this.energy.crystal[player].length;a<la;a++){
            if(this.energy.crystal[player][a][3]&&this.energy.crystal[player][a][4]){
                effectiveEnergy[this.energy.crystal[player][a][0]]++
            }
        }
        let result=mtgAutoCost(effectiveEnergy,costLeft,2,[cards],true)
        let energyPay=result[0]
        costLeft=result[1]
        if(halving){
            let last=-99
            for(let a=0,la=energyPay.length;a<la;a++){
                if(energyPay[a]==last){
                    energyPay.splice(a,1)
                    a--
                    la--
                    last=-99
                }else{
                    last=energyPay[a]
                }
            }
        }
        this.mtgLose(player,energyPay)
        energyPay=mtgAutoCost(this.energy.main[player],costLeft,3,[cards],true)
        if(halving){
            let last=-99
            for(let a=0,la=energyPay.length;a<la;a++){
                if(energyPay[a]==last){
                    energyPay.splice(a,1)
                    a--
                    la--
                    last=-99
                }else{
                    last=energyPay[a]
                }
            }
        }
        this.mtgLose(player,energyPay)
        let boost=this.getXBoost(player)
        this.attackManager.energy=this.energy.lastSpend[player].length+boost
        for(let a=0,la=boost;a<la;a++){
            this.energy.lastSpend[player].push(-1)
        }
        if(variants.mtg){
            this.attackManager.spendCard(this.energy.lastSpend[player],this.cardManagers[player].hand.cardInUse,player)
        }
    }
    mtgUnmark(player){
        for(let a=0,la=this.energy.crystal[player].length;a<la;a++){
            this.energy.crystal[player][a][4]=false
            this.energy.crystal[player][a][5]=false
        }
    }
    mtgMark(cost,player,cards){
        let costLeft=copyArray(cost)
        let effectiveEnergy=[0,0,0,0,0,0,0]
        for(let a=0,la=this.energy.crystal[player].length;a<la;a++){
            if(this.energy.crystal[player][a][5]){
                effectiveEnergy[this.energy.crystal[player][a][0]]++
            }else if(this.energy.crystal[player][a][4]&&!this.energy.crystal[player][a][5]){
                this.energy.crystal[player][a][4]=false
            }
        }
        let result=mtgAutoCost(effectiveEnergy,costLeft,2,[cards],true)
        costLeft=result[1]
        let energyPay=mtgAutoCost(this.energy.main[player],costLeft,1,[cards],true)
        let replace=[]
        for(let a=0,la=energyPay.length;a<la;a++){
            for(let b=0,lb=this.energy.crystal[player].length;b<lb;b++){
                if(this.energy.crystal[player][lb-1-b][0]==energyPay[a]&&this.energy.crystal[player][lb-1-b][3]&&!this.energy.crystal[player][lb-1-b][4]){
                    this.energy.crystal[player][lb-1-b][4]=true
                    replace.push(lb-1-b)
                    b=lb
                }
            }
        }
        replace=sortNumbers(replace)
        let totalMoved=0
        for(let a=0,la=replace.length;a<la;a++){
            let temp=this.energy.crystal[player][replace[a]-totalMoved]
            this.energy.crystal[player].splice(replace[a]-totalMoved,1)
            this.energy.crystal[player].push(temp)
            totalMoved++
        }
    }
    loseEnergyGen(amount,player){
        if(player<this.players){
            if(amount!=0){
                this.anim[amount>0?'energyDown':'energyUp']=1
            }
            if(variants.mtg){
                for(let a=0,la=amount;a<la;a++){
                    if(this.energy.gen[player].length>0){
                        this.energy.gen[player].splice(this.energy.gen[player].length-1,1)
                    }
                }
            }else{
                this.energy.gen[player]-=amount
            }
        }
    }
    loseRandomEnergyGen(amount,player){
        if(player<this.players){
            if(amount!=0){
                this.anim[amount>0?'energyDown':'energyUp']=1
            }
            if(variants.mtg){
                for(let a=0,la=amount;a<la;a++){
                    if(this.energy.gen[player].length>0){
                        this.energy.gen[player].splice(floor(random(0,this.energy.gen[player].length)),1)
                    }
                }
            }else{
                this.energy.gen[player]-=amount
            }
        }
    }
    setEnergy(amount,player){
        if(player<this.players){
            if(variants.mtg){
                if(amount!=total7(this.energy.main[player])){
                    this.anim[amount>total7(this.energy.main[player])?'energyUp':'energyDown']=1
                }
                this.relicManager.activate(17,[amount-total7(this.energy.main[player]),player])
                this.cardManagers[player].allEffectArgs(2,25,[amount-total7(this.energy.main[player])])
                this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)].energyChange(amount-total7(this.energy.main[player]))
                if(total7(this.energy.main[player])>amount){
                    this.loseEnergy(total7(this.energy.main[player])-amount,player)
                }else if(total7(this.energy.main[player])<amount){
                    this.addEnergy(amount-total7(this.energy.main[player]),player)
                }
            }else{
                if(amount!=this.energy.main[player]){
                    this.anim[amount>this.energy.main[player]?'energyUp':'energyDown']=1
                }
                this.relicManager.activate(17,[amount-this.energy.main[player],player])
                this.cardManagers[player].allEffectArgs(2,25,[amount-this.energy.main[player]])
                this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)].energyChange(amount-this.energy.main[player])
                this.energy.main[player]=amount
            }
        }
    }
    setSpecificEnergy(amount,player,type){
        if(player<this.players){
            if(variants.mtg){
                let total=type==6?total7(this.energy.main[player]):this.energy.main[player][type]+this.energy.main[player][6]
                if(amount!=total){
                    this.anim[amount>total?'energyUp':'energyDown']=1
                }
                this.relicManager.activate(17,[amount-total,player])
                this.cardManagers[player].allEffectArgs(2,25,[amount-total])
                this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)].energyChange(amount-total7(this.energy.main[player]))
                if(total7(this.energy.main[player])>amount){
                    this.loseSpecificEnergy(total-amount,player,type)
                }else if(total7(this.energy.main[player])<amount){
                    this.addSpecificEnergy(amount-total,player,type)
                }
            }else{
                if(amount!=this.energy.main[player]){
                    this.anim[amount>this.energy.main[player]?'energyUp':'energyDown']=1
                }
                this.relicManager.activate(17,[amount-this.energy.main[player],player])
                this.cardManagers[player].allEffectArgs(2,25,[amount-this.energy.main[player]])
                this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)].energyChange(amount-this.energy.main[player])
                this.energy.main[player]=amount
            }
        }
    }
    multiplyEnergy(amount,player){
        if(player<this.players){
            if(amount!=1){
                this.anim[amount>1?'energyUp':'energyDown']=1
            }
            if(variants.mtg){
                this.cardManagers[player].allEffectArgs(2,25,[(amount-1)*total7(this.energy.main[player])])
                this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)].energyChange((amount-1)*total7(this.energy.main[player]))
                for(let a=0,la=this.energy.crystal[player].length;a<la;a++){
                    if(this.energy.crystal[player][a][1]){
                        this.energy.crystal[player].splice(a,0,copyArray(this.energy.crystal[player][a]))
                        a++
                        la++
                    }
                }
            }else{
                this.cardManagers[player].allEffectArgs(2,25,[(amount-1)*this.energy.main[player]])
                this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)].energyChange((amount-1)*this.energy.main[player])
                this.energy.main[player]*=amount
            }
        }
    }
    getEnergy(player){
        return variants.mtg?total7(this.energy.main[player]):this.energy.main[player]
    }
    getActiveEnergy(player){
        if(variants.mtg){
            let total=0
            for(let a=0,la=this.energy.crystal[player].length;a<la;a++){
                if(this.energy.crystal[player][a][4]){
                    total++
                }
            }
            return total
        }else{
            return this.energy.main[player]
        }
    }
    getSpecificEnergy(player,type){
        return this.energy.main[player][type]+(type==6?this.energy.main[player][0]+this.energy.main[player][1]+this.energy.main[player][2]+this.energy.main[player][3]+this.energy.main[player][4]+this.energy.main[player][5]:this.energy.main[player][6])
    }
    getSingularEnergy(player,type){
        return this.energy.main[player][type]
    }
    getSplitEnergy(player){
        return this.energy.main[player]
    }
    getEnergyBase(player){
        return variants.mtg?this.energy.base[player].length:this.energy.base[player]
    }
    addEnergyBase(player){
        if(variants.mtg){
            this.overlayManager.overlays[64][player].active=true
            this.overlayManager.overlays[64][player].activate([])
        }else{
            this.energy.base[player]++
        }
    }
    loseEnergyBase(player){
        if(variants.mtg){
            this.overlayManager.overlays[120][player].active=true
            this.overlayManager.overlays[120][player].activate([])
        }else{
            this.energy.base[player]--
        }
    }
    addSpecificEnergyBase(player,type){
        if(variants.mtg){
            this.energy.base[player].push(type)
        }else{
            this.energy.base[player]++
        }
    }
    loseSpecificEnergyBase(player,type){
        if(variants.mtg){
            if(this.energy.base[player].includes(type)){
                for(let a=0,la=this.energy.base[player].length;a<la;a++){
                    if(this.energy.base[player][la-1-a]==type){
                        this.energy.base[player].splice(la-1-a,1)
                        a=la
                    }
                }
            }else{
                this.energy.base[player].splice(this.energy.base[player].length-1,1)
            }
            this.cardManagers[player].mtgListing()
        }else{
            this.energy.base[player]--
        }
    }
    setEnergyMainGen(player){
        if(variants.mtg){
            this.energy.main[player]=[0,0,0,0,0,0,0]
            for(let a=0,la=this.energy.gen[player].length;a<la;a++){
                this.energy.main[player][this.energy.gen[player][a]]++
            }
        }else{
            this.energy.main[player]=this.energy.gen[player]
        }
    }
    resetEnergyGeneral(player){
        if(variants.mtg){
            for(let a=0,la=this.energy.main[player].length;a<la;a++){
                this.energy.main[player][a]=0
            }
            this.resetEnergyCrystal(player)
        }else{
            this.energy.main[player]=0
        }
    }
    resetEnergyCrystal(player){
        this.energy.crystal[player]=[]
        this.energy.crystalTotal[player]=[0,0,0,0,0,0,0]
    }
    updateEnergyCrystal(){
        for(let a=0,la=this.players;a<la;a++){
            let cap=484
            for(let b=0,lb=this.energy.crystal[a].length;b<lb;b++){
                if(!this.energy.crystal[a][b][4]){
                    let goal=459
                    for(let c=1,lc=b+1;c<lc;c++){
                        if(this.energy.crystal[a][b-c][1]>this.energy.crystal[a][b][1]-25&&!this.energy.crystal[a][b-c][4]){
                            goal=this.energy.crystal[a][b-c][1]-(this.energy.crystal[a][b][6]?25:0)-(this.energy.crystal[a][b][4]&&!this.energy.crystal[a][b-c][4]?50:0)
                            c=lc
                        }
                    }
                    cap=min(goal,cap)
                }
            }
            let midcap=cap
            for(let b=0,lb=this.energy.crystal[a].length;b<lb;b++){
                if(this.energy.crystal[a][b][4]){
                    let goal=midcap-75
                    for(let c=1,lc=b+1;c<lc;c++){
                        if(this.energy.crystal[a][b-c][1]>this.energy.crystal[a][b][1]-25&&this.energy.crystal[a][b-c][4]){
                            goal=this.energy.crystal[a][b-c][1]-(this.energy.crystal[a][b][6]?25:0)-(this.energy.crystal[a][b][4]&&!this.energy.crystal[a][b-c][4]?50:0)
                            c=lc
                        }
                    }
                    cap=min(goal,cap)
                }
            }
            for(let b=0,lb=this.energy.crystalTotal[a].length;b<lb;b++){
                while(this.energy.crystalTotal[a][b]<this.energy.main[a][b]){
                    cap-=25
                    this.energy.crystal[a].push([b,cap,0,true,false,false,true])
                    this.energy.crystalTotal[a][b]++
                }
                while(this.energy.crystalTotal[a][b]>this.energy.main[a][b]){
                    let triggered=false
                    for(let c=0,lc=this.energy.crystal[a].length;c<lc;c++){
                        if(this.energy.crystal[a][lc-1-c][0]==b&&this.energy.crystal[a][lc-1-c][3]&&this.energy.crystal[a][lc-1-c][4]&&this.energy.crystalTotal[a][b]>this.energy.main[a][b]){
                            this.energy.crystal[a][lc-1-c][3]=false
                            this.energy.crystalTotal[a][b]--
                            triggered=true
                        }
                    }
                    if(!triggered){
                        for(let c=0,lc=this.energy.crystal[a].length;c<lc;c++){
                            if(this.energy.crystal[a][lc-1-c][0]==b&&this.energy.crystal[a][lc-1-c][3]&&this.energy.crystalTotal[a][b]>this.energy.main[a][b]){
                                this.energy.crystal[a][lc-1-c][3]=false
                                this.energy.crystalTotal[a][b]--
                                triggered=true
                            }
                        }
                        if(!triggered){
                            this.energy.crystalTotal[a][b]--
                        }
                    }
                }
            }
        }
    }
    manageEnergyCrystal(){
        for(let a=0,la=this.players;a<la;a++){
            let cap=484
            for(let b=0,lb=this.energy.crystal[a].length;b<lb;b++){
                if(!this.energy.crystal[a][b][4]){
                    let goal=459
                    for(let c=1,lc=b+1;c<lc;c++){
                        if(this.energy.crystal[a][b-c][1]>this.energy.crystal[a][b][1]-25&&!this.energy.crystal[a][b-c][4]){
                            goal=this.energy.crystal[a][b-c][1]-(this.energy.crystal[a][b][6]?25:0)-(this.energy.crystal[a][b][4]&&!this.energy.crystal[a][b-c][4]?50:0)
                            c=lc
                        }
                    }
                    cap=min(goal,cap)
                    if(this.energy.crystal[a][b][1]<goal-1){
                        this.energy.crystal[a][b][1]+=5
                    }else if(this.energy.crystal[a][b][1]>goal+1){
                        this.energy.crystal[a][b][1]-=5
                    }
                    this.energy.crystal[a][b][2]=smoothAnim(this.energy.crystal[a][b][2],this.energy.crystal[a][b][3],0,1,5)
                    if(this.energy.crystal[a][b][2]<=0&&!this.energy.crystal[a][b][3]){
                        this.energy.crystal[a].splice(b,1)
                        b--
                        lb--
                    }
                }
            }
            let midcap=cap
            for(let b=0,lb=this.energy.crystal[a].length;b<lb;b++){
                if(this.energy.crystal[a][b][4]){
                    let goal=midcap-75
                    for(let c=1,lc=b+1;c<lc;c++){
                        if(this.energy.crystal[a][b-c][1]>this.energy.crystal[a][b][1]-25&&this.energy.crystal[a][b-c][4]){
                            goal=this.energy.crystal[a][b-c][1]-(this.energy.crystal[a][b][6]?25:0)-(this.energy.crystal[a][b][4]&&!this.energy.crystal[a][b-c][4]?50:0)
                            c=lc
                        }
                    }
                    cap=min(goal,cap)
                    if(this.energy.crystal[a][b][1]<goal-1){
                        this.energy.crystal[a][b][1]+=5
                    }else if(this.energy.crystal[a][b][1]>goal+1){
                        this.energy.crystal[a][b][1]-=5
                    }
                    this.energy.crystal[a][b][2]=smoothAnim(this.energy.crystal[a][b][2],this.energy.crystal[a][b][3],0,1,5)
                    if(this.energy.crystal[a][b][2]<=0&&!this.energy.crystal[a][b][3]){
                        this.energy.crystal[a].splice(b,1)
                        b--
                        lb--
                    }
                }
            }
        }
        this.updateEnergyCrystal()
    }
    setupMtgManaChoice(player){
        this.menu.anim.mtg[player]=0
        this.menu.mtg.manaChoice[player]=0
        this.menu.mtg.manaBase[player]=mtgManaBase(this.menu.combatant[player])
        this.menu.mtg.manaOld[player]=copyArray(this.menu.mtg.manaNew[player])
        this.menu.mtg.manaNew[player]=copyArray(this.menu.mtg.manaBase[player][0])
    }
    addCurrency(amount,player){
        if(amount>0&&player>=0&&player<this.players&&this.initializedConstants){
            let multi=(this.relicManager.hasRelic(135,player)?max(0,1-0.5*this.relicManager.active[135][player+1]):1)*(this.relicManager.hasRelic(165,player)?1+0.25*this.relicManager.active[165][player+1]:1)*(this.relicManager.hasRelic(415,player)?1+0.25*this.relicManager.active[415][player+1]:1)
            let bonus=this.relicManager.active[119][player+1]*20+this.relicManager.active[698][player+1]*10
            this.stats.earned[player]+=round((amount+bonus)*multi)
            if(this.cardManagers[player].deck.hasCard(findName('Social\nSecurity Card',types.card))){
                this.currency.ss[player]+=round((amount+bonus)*multi/2)
                this.currency.money[player]+=round((amount+bonus)*multi/2)
            }else{
                this.currency.money[player]+=round((amount+bonus)*multi)
            }
            this.cardManagers[player].trueAllGroupEffectArgs(65,[[7243,10042],round((amount+bonus)*multi)])
            if(this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)].getStatus('Currency Block')>0){
                this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)].addBlock(this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)].getStatus('Currency Block')*amount)
            }
            this.relicManager.activate(25,[round((amount+bonus)*multi),player])
        }
    }
    loseCurrency(amount,player){
        if(amount>0&&player>=0&&player<this.players&&this.initializedConstants){
            /*if(this.currency.money[player]>=0&&this.currency.money[player]-round(amount)<0&&!this.relicManager.hasRelic(187,player)){
                this.cardManagers[player].deck.add(findName('Debt',types.card),0,constants.playerNumber+2)
            }*/
            this.currency.money[player]-=round(amount)
            this.cardManagers[player].trueAllGroupEffectArgs(65,[[7240,10039],round(amount)])
            this.relicManager.activate(26,[round(amount),player])
        }
    }
    getCurrency(player){
        return this.currency.money[player]*(1+this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(player)].getStatus('Currency Mult'))
    }
    modded(type){
        return !this.initialized?false:variants.mod?this.modManager.mods[type]:false
    }
    display(scene){
        switch(scene){
            case 'title':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                let prop=0.3
                let scalar=40
                let div=15
                let swivel=600
                this.layer.noFill()
                this.layer.strokeJoin(ROUND)
                this.layer.stroke(0)
                this.layer.push()
                this.layer.translate(this.layer.width/2-swivel,0)
                for(let a=0,la=31;a<la;a++){
                    let gradient=[new p5.LinearGradient(20,2400)]
                    gradient[0].colors(...range(0,constants.playerNumber).map(num=>[(num+9+game.timer*0.05)%constants.playerNumber/constants.playerNumber,color(...playerSymbolColor(constants.playerNumber-num),a==la-1?1:(a+1)/la*0.2)]).flat())
                    this.layer.strokeGradient(gradient[0])
                    this.layer.strokeWeight(44-a)
                    this.layer.beginShape()
                    this.layer.vertex(swivel+div*constants.sqrt3,this.layer.height*prop-scalar*2-div)
                    this.layer.vertex(swivel+div*constants.sqrt3,this.layer.height*prop+scalar*2+div)
                    this.layer.vertex(swivel+div*constants.sqrt3+scalar*constants.sqrt3,this.layer.height*prop+scalar+div)
                    this.layer.vertex(swivel+div*constants.sqrt3+scalar*constants.sqrt3,this.layer.height*prop-scalar-div)
                    this.layer.vertex(swivel+div*constants.sqrt3,this.layer.height*prop)
                    this.layer.endShape()
                    this.layer.beginShape()
                    this.layer.vertex(swivel-div*constants.sqrt3-scalar*constants.sqrt3,this.layer.height*prop-scalar-div)
                    this.layer.vertex(swivel-div*constants.sqrt3,this.layer.height*prop-scalar*2-div)
                    //this.layer.vertex(swivel-div*constants.sqrt3,this.layer.height*prop)
                    //this.layer.vertex(swivel-div*constants.sqrt3-scalar*constants.sqrt3,this.layer.height*prop)
                    this.layer.vertex(swivel-div*constants.sqrt3,this.layer.height*prop+scalar*0.1)
                    this.layer.vertex(swivel-div*constants.sqrt3-scalar*constants.sqrt3,this.layer.height*prop+scalar*0.1)
                    this.layer.vertex(swivel-div*constants.sqrt3-scalar*constants.sqrt3,this.layer.height*prop+scalar+div)
                    this.layer.vertex(swivel-div*constants.sqrt3,this.layer.height*prop+scalar*2+div)
                    this.layer.endShape()
                }
                if(this.menu.date==26){
                    //mark 26
                    let gradient=[new p5.LinearGradient(-40,600)]
                    gradient[0].colors(range(0,64).map(num=>[(num+game.timer*0.5)%64/64,color(255,255,255,num%8==3?0.25:num%8==2||num%8==4?0.1:0)]).flat())
                    this.layer.strokeGradient(gradient[0])
                    this.layer.strokeWeight(40)
                    this.layer.beginShape()
                    this.layer.vertex(swivel+div*constants.sqrt3,this.layer.height*prop-scalar*2-div)
                    this.layer.vertex(swivel+div*constants.sqrt3,this.layer.height*prop+scalar*2+div)
                    this.layer.vertex(swivel+div*constants.sqrt3+scalar*constants.sqrt3,this.layer.height*prop+scalar+div)
                    this.layer.vertex(swivel+div*constants.sqrt3+scalar*constants.sqrt3,this.layer.height*prop-scalar-div)
                    this.layer.vertex(swivel+div*constants.sqrt3,this.layer.height*prop)
                    this.layer.endShape()
                    this.layer.beginShape()
                    this.layer.vertex(swivel-div*constants.sqrt3-scalar*constants.sqrt3,this.layer.height*prop-scalar-div)
                    this.layer.vertex(swivel-div*constants.sqrt3,this.layer.height*prop-scalar*2-div)
                    this.layer.vertex(swivel-div*constants.sqrt3,this.layer.height*prop+scalar*0.1)
                    this.layer.vertex(swivel-div*constants.sqrt3-scalar*constants.sqrt3,this.layer.height*prop+scalar*0.1)
                    this.layer.vertex(swivel-div*constants.sqrt3-scalar*constants.sqrt3,this.layer.height*prop+scalar+div)
                    this.layer.vertex(swivel-div*constants.sqrt3,this.layer.height*prop+scalar*2+div)
                    this.layer.endShape()
                }
                this.layer.pop()
            break
            case 'menu':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                for(let a=0,la=constants.playerNumber;a<=la;a++){
                    if(this.menu.anim.combatant[0][a]>0&&a>0){
                        /*if(this.collectionManager.won.includes(a)){
                            this.layer.fill(255)
                            this.layer.ellipse(this.layer.width/2,this.layer.height*0.3+88.75,55)
                        }*/
                        //displayPlayerSymbol(this.layer,this.layer.width/2,this.layer.height*0.3+88.75,a,0,1,this.menu.anim.combatant[0][a])
                        displayPlayerSymbol(this.layer,this.layer.width/2,this.layer.height*0.3+88.75,a,0,1,1)
                        if(this.menu.anim.combatant[0][a]<1){
                            this.layer.fill(0,1-this.menu.anim.combatant[0][a])
                            this.layer.ellipse(this.layer.width/2,this.layer.height*0.3+88.75,60)
                        }
                    }
                }
                for(let a=0,la=constants.playerNumber;a<=la;a++){
                    if(this.menu.anim.combatant[0][a]>0){
                        this.layer.fill(240,this.menu.anim.combatant[0][a])
                        this.layer.textSize(types.combatant[a].name.length>=12?9:10)
                        this.layer.text(a==0?'000_BLANK':`0${a<10?`0`:``}${a}_${types.combatant[a].name.toUpperCase()}`,this.layer.width/2,this.layer.height*0.65)
                        this.layer.textSize(9)
                        this.layer.text(types.combatant[a].moniker.toUpperCase(),this.layer.width/2,this.layer.height*0.65+40)
                    }
                }
                for(let a=0,la=types.deckmode.length;a<=la;a++){
                    if(this.menu.anim.deck[0][a]>0){
                        this.layer.fill(240,this.menu.anim.deck[0][a])
                        this.layer.textSize(types.deckmode[a].name.length>18?7:10)
                        this.layer.text(types.deckmode[a].name.toUpperCase(),this.layer.width/2,this.layer.height*0.65+80)
                    }
                }
                //this.layer.fill(240,this.menu.anim.ascendSingle)
                this.layer.fill(240,this.menu.anim.diffSingle)
                this.layer.textSize(16)
                this.layer.text('Difficulty Options',this.layer.width/2,30)
                this.layer.textSize(10)
                //this.layer.text('Mouseover 0-33 to Learn More',this.layer.width/2,62.5)
                this.layer.text(`Mouseover 0-${types.diff.length-1} to Learn More`,this.layer.width/2,62.5)
                /*for(let a=0,la=types.ascend.length;a<la;a++){
                    if(this.menu.anim.ascend[a]>0){
                        this.layer.fill(255,0,0,this.menu.anim.ascend[a])
                        this.layer.ellipse(12.5+(this.layer.width-25)*(0.5+a)/la,102.5,10)
                    }
                    if(this.menu.anim.ascendDesc[a]>0){
                        this.layer.fill(240,this.menu.anim.ascendDesc[a])
                        this.layer.textSize(16)
                        this.layer.text(types.ascend[a].name,this.layer.width/2,30)
                        this.layer.textSize(10)
                        this.layer.text(types.ascend[a].desc,this.layer.width/2,62.5)
                    }
                }*/
                for(let a=0,la=types.diff.length;a<la;a++){
                    if(this.menu.anim.diffWon[a]>0){
                        this.layer.fill(125,this.menu.anim.diffWon[a])
                        this.layer.ellipse(12.5+(this.layer.width-25)*(0.5+a)/la,102.5,5)
                    }
                    if(this.menu.anim.diff[a]>0){
                        this.layer.fill(255,0,0,this.menu.anim.diff[a])
                        this.layer.ellipse(12.5+(this.layer.width-25)*(0.5+a)/la,102.5,10)
                    }
                    if(this.menu.anim.diffDesc[a]>0){
                        this.layer.fill(240,this.menu.anim.diffDesc[a])
                        this.layer.textSize(16)
                        this.layer.text(types.diff[a].name,this.layer.width/2,30)
                        this.layer.textSize(10)
                        this.layer.text(types.diff[a].desc,this.layer.width/2,62.5)
                    }
                }
                for(let a=0,la=this.menu.anim.animRate.length;a<la;a++){
                    if(this.menu.anim.animRate[a]>0){
                        this.layer.fill(255,0,0,this.menu.anim.animRate[a])
                        this.layer.rect(this.layer.width/2-287.5+a*75,this.layer.height-30,67.5,4)
                    }
                }
                for(let a=0,la=this.menu.anim.turnTime.length;a<la;a++){
                    if(this.menu.anim.turnTime[a]>0){
                        this.layer.fill(255,0,0,this.menu.anim.turnTime[a])
                        this.layer.rect(this.layer.width/2+62.5+a*75,this.layer.height-30,67.5,4)
                    }
                }
                if(variants.mtg){
                    this.layer.fill(120)
                    this.layer.rect(this.layer.width/2-140,this.layer.height*0.5-5,42.5,142.5)
                    this.layer.rect(this.layer.width/2-140,this.layer.height*0.5-100,37.5,37.5)
                    this.layer.rect(this.layer.width/2-140,this.layer.height*0.5+90,37.5,37.5)
                    this.layer.fill(0)
                    this.layer.rect(this.layer.width/2-140,this.layer.height*0.5-5,30,130)
                    this.layer.rect(this.layer.width/2-140,this.layer.height*0.5-100,25,25)
                    this.layer.rect(this.layer.width/2-140,this.layer.height*0.5+90,25,25)
                    this.layer.fill(120)
                    regTriangle(this.layer,this.layer.width/2-140,this.layer.height*0.5-98.75,10,10,60)
                    regTriangle(this.layer,this.layer.width/2-140,this.layer.height*0.5+88.75,10,10,0)
                    for(let a=0,la=this.menu.mtg.manaOld[0].length;a<la;a++){
                        displayMtgManaSymbol(this.layer,this.layer.width/2-140,this.layer.height*0.5+45-a*25,this.menu.mtg.manaOld[0][a],0,1-this.menu.anim.mtg[0],1)
                    }
                    for(let a=0,la=this.menu.mtg.manaNew[0].length;a<la;a++){
                        displayMtgManaSymbol(this.layer,this.layer.width/2-140,this.layer.height*0.5+45-a*25,this.menu.mtg.manaNew[0][a],0,this.menu.anim.mtg[0],1)
                    }
                }
            break
            case 'menu2':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                for(let a=0,la=constants.playerNumber;a<=la;a++){
                    for(let b=0,lb=2;b<lb;b++){
                        if(this.menu.anim.combatant[b][a]>0&&a>0){
                            displayPlayerSymbol(this.layer,this.layer.width/4+b*this.layer.width/2,this.layer.height*0.3+88.75,a,0,1,this.menu.anim.combatant[b][a])
                        }
                    }
                }
                for(let a=0,la=constants.playerNumber;a<=la;a++){
                    for(let b=0,lb=2;b<lb;b++){
                        if(this.menu.anim.combatant[b][a]>0){
                            this.layer.fill(240,this.menu.anim.combatant[b][a])
                            this.layer.textSize(types.combatant[a].name.length>=12?9:10)
                            this.layer.text(a==0?'000_BLANK':`0${a<10?`0`:``}${a}_${types.combatant[a].name.toUpperCase()}`,this.layer.width/4+b*this.layer.width/2,this.layer.height*0.65)
                            this.layer.textSize(9)
                            this.layer.text(types.combatant[a].moniker.toUpperCase(),this.layer.width/4+b*this.layer.width/2,this.layer.height*0.65+40)
                        }
                    }
                }
                for(let a=0,la=types.deckmode.length;a<=la;a++){
                    for(let b=0,lb=2;b<lb;b++){
                        if(this.menu.anim.deck[b][a]>0){
                            this.layer.fill(240,this.menu.anim.deck[b][a])
                            this.layer.textSize(types.deckmode[a].name.length>20?8:10)
                            this.layer.text(types.deckmode[a].name.toUpperCase(),this.layer.width/4+b*this.layer.width/2,this.layer.height*0.65+80)
                        }
                    }
                }
                //this.layer.fill(240,this.menu.anim.ascendSingle)
                this.layer.fill(240,this.menu.anim.diffSingle)
                this.layer.textSize(16)
                this.layer.text('Difficulty Options',this.layer.width/2,30)
                this.layer.textSize(10)
                //this.layer.text('Mouseover 0-33 to Learn More',this.layer.width/2,62.5)
                this.layer.text(`Mouseover 0-${types.diff.length-1} to Learn More`,this.layer.width/2,62.5)
                /*for(let a=0,la=types.ascend.length;a<la;a++){
                    if(this.menu.anim.ascend[a]>0){
                        this.layer.fill(255,0,0,this.menu.anim.ascend[a])
                        this.layer.ellipse(12.5+(this.layer.width-25)*(0.5+a)/la,102.5,10)
                    }
                    if(this.menu.anim.ascendDesc[a]>0){
                        this.layer.fill(240,this.menu.anim.ascendDesc[a])
                        this.layer.textSize(16)
                        this.layer.text(types.ascend[a].name,this.layer.width/2,30)
                        this.layer.textSize(10)
                        this.layer.text(types.ascend[a].desc,this.layer.width/2,62.5)
                    }
                }*/
                for(let a=0,la=types.diff.length;a<la;a++){
                    if(this.menu.anim.diff[a]>0){
                        this.layer.fill(255,0,0,this.menu.anim.diff[a])
                        this.layer.ellipse(12.5+(this.layer.width-25)*(0.5+a)/la,102.5,10)
                    }
                    if(this.menu.anim.diffDesc[a]>0){
                        this.layer.fill(240,this.menu.anim.diffDesc[a])
                        this.layer.textSize(16)
                        this.layer.text(types.diff[a].name,this.layer.width/2,30)
                        this.layer.textSize(10)
                        this.layer.text(types.diff[a].desc,this.layer.width/2,62.5)
                    }
                }
                for(let a=0,la=this.menu.anim.animRate.length;a<la;a++){
                    if(this.menu.anim.animRate[a]>0){
                        this.layer.fill(255,0,0,this.menu.anim.animRate[a])
                        this.layer.rect(this.layer.width/2-287.5+a*75,this.layer.height-30,67.5,4)
                    }
                }
                for(let a=0,la=this.menu.anim.turnTime.length;a<la;a++){
                    if(this.menu.anim.turnTime[a]>0){
                        this.layer.fill(255,0,0,this.menu.anim.turnTime[a])
                        this.layer.rect(this.layer.width/2+62.5+a*75,this.layer.height-30,67.5,4)
                    }
                }
                if(variants.mtg){
                    for(let a=0,la=2;a<la;a++){
                        this.layer.fill(120)
                        this.layer.rect(this.layer.width/4+140+(this.layer.width/2-280)*a,this.layer.height*0.5-5,42.5,142.5)
                        this.layer.rect(this.layer.width/4+140+(this.layer.width/2-280)*a,this.layer.height*0.5-100,37.5,37.5)
                        this.layer.rect(this.layer.width/4+140+(this.layer.width/2-280)*a,this.layer.height*0.5+90,37.5,37.5)
                        this.layer.fill(0)
                        this.layer.rect(this.layer.width/4+140+(this.layer.width/2-280)*a,this.layer.height*0.5-5,30,130)
                        this.layer.rect(this.layer.width/4+140+(this.layer.width/2-280)*a,this.layer.height*0.5-100,25,25)
                        this.layer.rect(this.layer.width/4+140+(this.layer.width/2-280)*a,this.layer.height*0.5+90,25,25)
                        this.layer.fill(120)
                        regTriangle(this.layer,this.layer.width/4+140+(this.layer.width/2-280)*a,this.layer.height*0.5-98.75,10,10,60)
                        regTriangle(this.layer,this.layer.width/4+140+(this.layer.width/2-280)*a,this.layer.height*0.5+88.75,10,10,0)
                        for(let b=0,lb=this.menu.mtg.manaOld[a].length;b<lb;b++){
                            displayMtgManaSymbol(this.layer,this.layer.width/4+140+(this.layer.width/2-280)*a,this.layer.height*0.5+45-b*25,this.menu.mtg.manaOld[a][b],0,1-this.menu.anim.mtg[a],1)
                        }
                        for(let b=0,lb=this.menu.mtg.manaNew[a].length;b<lb;b++){
                            displayMtgManaSymbol(this.layer,this.layer.width/4+140+(this.layer.width/2-280)*a,this.layer.height*0.5+45-b*25,this.menu.mtg.manaNew[a][b],0,this.menu.anim.mtg[a],1)
                        }
                    }
                }
            break
            case 'variants':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                for(let a=0,la=this.menu.anim.variants.length;a<la;a++){
                    this.layer.fill(240*this.menu.anim.variants[a])
                    //this.layer.rect(this.layer.width/2-325+a%5*162.5,this.layer.height/2-110+floor(a/5)*40,135,22.5)
                    this.layer.rect(this.layer.width/2-243.75+a%4*162.5,this.layer.height/2-70+floor(a/4)*40,135,22.5)
                    this.layer.fill(240*(1-this.menu.anim.variants[a]))
                    //this.layer.textSize(a==10?9:10)
                    this.layer.textSize(a==7?9:10)
                    //this.layer.text(variants.names[a].toUpperCase(),this.layer.width/2-325+a%5*162.5,this.layer.height/2-110+floor(a/5)*40)
                    this.layer.text(variants.names[a].toUpperCase(),this.layer.width/2-243.75+a%4*162.5,this.layer.height/2-70+floor(a/4)*40)
                    /*if(this.menu.anim.variants[a]>0){
                        this.layer.fill(240,this.menu.anim.variants[a])
                        this.layer.ellipse(this.layer.width/2-215+a%4*190,this.layer.height/2-125+floor(a/4)*40,10)
                    }*/
                }
            break
            case 'custom':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                //let names2=['COLORLESS','STATUS','CURSE','PARTNER','ARCANA','SPECTRAL','JUNKYARD','SUBCARD','EVENT','DEVELOPER','REMOVED','BASIC','PACK','MISC']
                let names2=['COLORLESS','STATUS','CURSE','PARTNER','ARCANA','SPECTRAL','SUBCARD','EVENT','RESERVE','DEVELOPER','REMOVED','BASIC','PACK','MISC']
                this.layer.textSize(10)
                for(let a=0,la=40;a<la;a++){
                    this.layer.fill(240*this.menu.anim.prismrule[a])
                    this.layer.rect(this.layer.width/2-325+a%5*162.5,this.layer.height/2-195+floor(a/5)*40,135,22.5)
                    this.layer.fill(240*(1-this.menu.anim.prismrule[a]))
                    this.layer.text(a>=constants.playerNumber?names2[a-constants.playerNumber]:types.combatant[a+1].name.toUpperCase(),this.layer.width/2-325+a%5*162.5,this.layer.height/2-195+floor(a/5)*40)
                    /*if(this.menu.anim.prismrule[a]>0){
                        this.layer.fill(240,this.menu.anim.prismrule[a])
                        this.layer.ellipse(this.layer.width/2-215+a%4*190,this.layer.height/2-225+floor(a/4)*40,10)
                    }*/
                }
            break
            case 'tutorial':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
            break
            case 'collection':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                this.collectionManager.display('collection')
            break
            case 'query':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                this.collectionManager.display('query')
            break
            case 'listQuery':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                this.collectionManager.display('listQuery')
            break
            case 'battle':
                this.encounter.tooltip=0
                this.layer.background(110,115,120)
                for(let a=0,la=this.players;a<la;a++){
                    this.layer.fill(this.colorDetail[a].fill)
                    this.layer.stroke(this.colorDetail[a].stroke)
                    if(!this.relicManager.hasRelic(243,a)){
                        this.layer.strokeWeight(3*this.anim.reserve)
                        this.layer.rect(-74+this.anim.turn[a]*100,496,32*this.anim.reserve,20*this.anim.reserve,5*this.anim.reserve)
                        this.layer.strokeWeight(3*this.anim.discard)
                        this.layer.rect(-74+this.anim.turn[a]*100,524,32*this.anim.discard,20*this.anim.discard,5*this.anim.discard)
                        this.layer.strokeWeight(3*this.anim.exhaust)
                        this.layer.rect(-74+this.anim.turn[a]*100,552,32*this.anim.exhaust,20*this.anim.exhaust,5*this.anim.exhaust)
                    }
                    this.layer.strokeWeight(3*this.anim.endTurn)
                    this.layer.rect(-74+this.anim.turn[a]*100,580,32*this.anim.endTurn,20*this.anim.endTurn,5*this.anim.endTurn)
                    this.layer.strokeWeight(3*this.anim.dictionary)
                    this.layer.rect(-34+this.anim.turn[a]*100,580,32*this.anim.dictionary,20*this.anim.dictionary,5*this.anim.dictionary)
                    this.layer.strokeWeight(3*this.anim.cancel)
                    this.layer.rect(-74+this.anim.extra[a]*(variants.mtg?150:100),414,32*this.anim.cancel,20*this.anim.cancel,5*this.anim.endTurn)
                    if(game.turnTime>0){
                        if(variants.cyclicDraw||variants.blackjack){
                            this.layer.strokeWeight(3*this.anim.drop[a])
                            this.layer.rect(106,680-this.anim.turn[a]*100,32*this.anim.drop[a],20*this.anim.drop[a],5*this.anim.drop[a])
                            this.layer.strokeWeight(3)
                            this.layer.rect(136+game.turnTime/9,680-this.anim.turn[a]*100,game.turnTime/4.5+12,16,5)
                            this.layer.fill(0)
                            this.layer.noStroke()
                            this.layer.rect(136+game.turnTime/9,680-this.anim.turn[a]*100,game.turnTime/4.5,4,2)
                            this.layer.fill(this.colorDetail[a].active)
                            this.layer.rect(136+this.turn.time/9,680-this.anim.turn[a]*100,this.turn.time/4.5,4,2)
                        }else{
                            this.layer.strokeWeight(3)
                            this.layer.rect(98+game.turnTime/9,680-this.anim.turn[a]*100,game.turnTime/4.5+12,16,5)
                            this.layer.fill(0)
                            this.layer.noStroke()
                            this.layer.rect(98+game.turnTime/9,680-this.anim.turn[a]*100,game.turnTime/4.5,4,2)
                            this.layer.fill(this.colorDetail[a].active)
                            this.layer.rect(98+this.turn.time/9,680-this.anim.turn[a]*100,this.turn.time/4.5,4,2)
                        }
                    }else if(variants.cyclicDraw||variants.blackjack){
                        this.layer.strokeWeight(3*this.anim.drop[a])
                        this.layer.rect(106,680-this.anim.turn[a]*100,32*this.anim.drop[a],20*this.anim.drop[a],5*this.anim.drop[a])
                    }
                    if(variants.mtg){
                        this.layer.stroke(mergeColor([200,255,255],[255,0,0],this.anim.afford))
                        this.layer.strokeWeight(3)
                        this.layer.line(-90+this.anim.turn[a]*100,474,-58+this.anim.turn[a]*100,474)
                        this.layer.line(-90+this.anim.turn[a]*100,474,-90+this.anim.turn[a]*100,374)
                        this.layer.line(-58+this.anim.turn[a]*100,474,-58+this.anim.turn[a]*100,374)
                        for(let b=0,lb=this.energy.crystal[a].length;b<lb;b++){
                            displayMtgManaSymbol(this.layer,-74+this.anim.turn[a]*100,this.energy.crystal[a][b][1],this.energy.crystal[a][b][0],0,this.energy.crystal[a][b][2],1,3,[this.energy.crystal[a][b][5]])
                        }
                    }else{
                        this.layer.noStroke()
                        let merge=mergeColor([225,255,255],[255,0,0],this.anim.afford)
                        if(this.anim.energyUp){
                            this.layer.fill(...merge,this.anim.energyUp)
                            this.layer.triangle(-90+this.anim.turn[a]*100,454,-74+this.anim.turn[a]*100,394+this.anim.energyUp*40,-58+this.anim.turn[a]*100,454)
                        }
                        if(this.anim.energyDown){
                            this.layer.fill(...merge,this.anim.energyDown)
                            this.layer.triangle(-90+this.anim.turn[a]*100,454,-74+this.anim.turn[a]*100,514-this.anim.energyDown*40,-58+this.anim.turn[a]*100,454)
                        }
                        this.layer.fill(...merge)
                        this.layer.stroke(...merge)
                        this.layer.strokeWeight(3)
                        this.layer.quad(-90+this.anim.turn[a]*100,454,-74+this.anim.turn[a]*100,434,-58+this.anim.turn[a]*100,454,-74+this.anim.turn[a]*100,474)
                    }
                    this.layer.fill(0)
                    this.layer.noStroke()
                    if(!this.relicManager.hasRelic(243,a)){
                        this.layer.textSize(8*this.anim.reserve)
                        this.layer.text('Draw',-74+this.anim.turn[a]*100,496-4*this.anim.reserve)
                        this.layer.text('('+this.cardManagers[a].reserve.cards.length+')',-74+this.anim.turn[a]*100,496+4*this.anim.reserve)
                        this.layer.textSize(8*this.anim.discard)
                        this.layer.text('Discard',-74+this.anim.turn[a]*100,524-4*this.anim.discard)
                        this.layer.text('('+this.cardManagers[a].discard.cards.length+')',-74+this.anim.turn[a]*100,524+4*this.anim.discard)
                        this.layer.textSize(8*this.anim.exhaust)
                        this.layer.text('Exhaust',-74+this.anim.turn[a]*100,552-4*this.anim.exhaust)
                        this.layer.text('('+this.cardManagers[a].exhaust.cards.length+')',-74+this.anim.turn[a]*100,552+4*this.anim.exhaust)
                    }
                    this.layer.textSize(7*this.anim.endTurn)
                    this.layer.text('End Turn',-74+this.anim.turn[a]*100,580-4*this.anim.endTurn)
                    this.layer.text(`(Turn ${this.turn.total})`,-74+this.anim.turn[a]*100,580+4*this.anim.endTurn)
                    this.layer.textSize(7*this.anim.dictionary)
                    this.layer.text('Dictionary',-34+this.anim.turn[a]*100,580)
                    this.layer.textSize(8*this.anim.cancel)
                    this.layer.text('Stop',-74+this.anim.extra[a]*(variants.mtg?150:100),414)
                    if(variants.cyclicDraw){
                        this.layer.textSize(7*this.anim.drop[a])
                        this.layer.text('Drop First',106,680-this.anim.turn[a]*100-4*this.anim.drop[a])
                        this.layer.text('('+this.cardManagers[a].drops+' Left)',106,680-this.anim.turn[a]*100+4*this.anim.drop[a])
                    }else if(variants.blackjack){
                        this.layer.textSize(7*this.anim.drop[a])
                        this.layer.text('Hit',106,680-this.anim.turn[a]*100-4*this.anim.drop[a])
                        this.layer.text(this.cardManagers[a].drops+'/'+this.cardManagers[a].baseDrops,106,680-this.anim.turn[a]*100+4*this.anim.drop[a])
                    }
                    if(!variants.mtg){
                        this.layer.textSize(14-min(floor(max(this.energy.main[a],this.energy.base[a])/10)*2,3))
                        this.layer.text((this.relicManager.hasRelic(234,a)?'?':this.energy.main[a])+'/'+this.energy.base[a],-74+this.anim.turn[a]*100,454)
                    }
                }
                this.tileManager.display(scene)
                this.particleManager.display('back')
                this.combatantManager.display(scene)
                for(let a=0,la=this.cardManagers.length;a<la;a++){
                    this.cardManagers[a].display(scene,[this.anim.turn[a]])
                }
                this.tileManager.displayCoordinate()
                this.particleManager.display('front')
                this.relicManager.display(stage.scene)
                this.itemManager.display(stage.scene)
                if(!game.infoOff){
                    this.combatantManager.displayInfo(scene)
                }
                this.relicManager.display('info')
                this.itemManager.display('info')
                this.overlayManager.display()
                this.modManager.display()
                this.displayCurrency()
                if(this.anim.defeat>0){
                    this.layer.fill(0,this.anim.defeat)
                    this.layer.noStroke()
                    this.layer.rect(this.layer.width/2,this.layer.height/2,this.layer.width,this.layer.height)
                }
                /*if(game.theme>0){
                    switch(game.theme){
                        case 1:
                            this.layer.fill(255,0,0,0.1)
                        break
                        case 2:
                            this.layer.fill(150,0,255,0.1)
                        break
                        case 3:
                            this.layer.fill(255,255,0,0.1)
                        break
                    }
                    this.layer.noStroke()
                    for(let a=0,la=10;a<la;a++){
                        for(let b=0,lb=4;b<lb;b++){
                            this.layer.triangle(this.layer.width*(b%2),this.layer.height*floor(b/2),3+3*a+(this.layer.width-6-6*a)*(b%2),this.layer.height*floor(b/2),this.layer.width*(b%2),3+3*a+(this.layer.height-6-6*a)*floor(b/2))
                        }
                    }
                }*/
            break
            case 'replay':
                this.layer.background(110,115,120)
                this.tileManager.display(scene)
                this.particleManager.display('back')
                this.combatantManager.display(scene)
                this.particleManager.display('front')
            break
            case 'map':
                this.layer.background(70,75,80)
                for(let a=0,la=this.colorDetail.length;a<la;a++){
                    this.layer.fill(this.colorDetail[a].fill)
                    this.layer.stroke(this.colorDetail[a].stroke)
                    this.layer.strokeWeight(3*this.anim.deck[a])
                    this.layer.rect(26+a*(this.layer.width-52),494,32*this.anim.deck[a],20*this.anim.deck[a],5*this.anim.deck[a])
                    this.layer.strokeWeight(3*this.anim.dictionaryMulti[a])
                    this.layer.rect(26+a*(this.layer.width-52),522,32*this.anim.dictionaryMulti[a],20*this.anim.dictionaryMulti[a],5*this.anim.dictionaryMulti[a])
                    this.layer.fill(0)
                    this.layer.noStroke()
                    this.layer.textSize(8*this.anim.deck[a])
                    this.layer.text('Deck',26+a*(this.layer.width-52),494-4*this.anim.deck[a])
                    this.layer.text('('+this.cardManagers[a].deck.cards.length+')',26+a*(this.layer.width-52),494+4*this.anim.deck[a])
                    this.layer.textSize(7*this.anim.dictionaryMulti[a])
                    this.layer.text('Dictionary',26+a*(this.layer.width-52),522)
                }
                this.combatantManager.displayInfo(stage.scene)
                this.nodeManager.display()
                this.relicManager.display(stage.scene)
                this.itemManager.display(stage.scene)
                this.overlayManager.display()
                this.modManager.display()
                this.displayCurrency()
            break
            case 'rest':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                for(let a=0,la=this.players;a<la;a++){
                    let variant=!options.damage?0:this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(a)].trigger.display.extra.damage?1:0
                    this.graphics.combatants[3][variant][a].time++
                    this.graphics.combatants[3][variant][a].display()
                }
			    this.layer.image(graphics.overlays[0],0,0,this.layer.width,this.layer.height)
                for(let a=0,la=this.colorDetail.length;a<la;a++){
                    this.layer.fill(this.colorDetail[a].fill)
                    this.layer.stroke(this.colorDetail[a].stroke)
                    this.layer.strokeWeight(3*this.anim.deck[a])
                    this.layer.rect(26+a*(this.layer.width-52),494,32*this.anim.deck[a],20*this.anim.deck[a],5*this.anim.deck[a])
                    this.layer.strokeWeight(3*this.anim.dictionaryMulti[a])
                    this.layer.rect(26+a*(this.layer.width-52),522,32*this.anim.dictionaryMulti[a],20*this.anim.dictionaryMulti[a],5*this.anim.dictionaryMulti[a])
                    this.layer.fill(0)
                    this.layer.noStroke()
                    this.layer.textSize(8*this.anim.deck[a])
                    this.layer.text('Deck',26+a*(this.layer.width-52),494-4*this.anim.deck[a])
                    this.layer.text('('+this.cardManagers[a].deck.cards.length+')',26+a*(this.layer.width-52),494+4*this.anim.deck[a])
                    this.layer.textSize(7*this.anim.dictionaryMulti[a])
                    this.layer.text('Dictionary',26+a*(this.layer.width-52),522)
                }
                this.combatantManager.displayInfo(stage.scene)
                this.optionManagers.forEach(optionManager=>optionManager.display())
                this.overlayManager.display()
                this.displayCurrency()
            break
            case 'shop':
                this.layer.background(110,115,120)
                for(let a=0,la=this.colorDetail.length;a<la;a++){
                    this.layer.fill(this.colorDetail[a].fill)
                    this.layer.stroke(this.colorDetail[a].stroke)
                    this.layer.strokeWeight(3*this.anim.deck[a])
                    //this.layer.rect(152+a*(this.layer.width-304),580,32*this.anim.deck[a],20*this.anim.deck[a],5*this.anim.deck[a])
                    this.layer.rect(110+a*(this.layer.width-304),580,32*this.anim.deck[a],20*this.anim.deck[a],5*this.anim.deck[a])
                    this.layer.strokeWeight(3*this.anim.dictionaryMulti[a])
                    //this.layer.rect(110+a*(this.layer.width-220),580,32*this.anim.dictionaryMulti[a],20*this.anim.dictionaryMulti[a],5*this.anim.dictionaryMulti[a])
                    this.layer.rect(68+a*(this.layer.width-220),580,32*this.anim.dictionaryMulti[a],20*this.anim.dictionaryMulti[a],5*this.anim.dictionaryMulti[a])
                    this.layer.strokeWeight(3*this.anim.sell[a])
                    //this.layer.rect(68+a*(this.layer.width-136),580,32*this.anim.sell[a],20*this.anim.sell[a],5*this.anim.sell[a])
                    this.layer.rect(26+a*(this.layer.width-136),580,32*this.anim.sell[a],20*this.anim.sell[a],5*this.anim.sell[a])
                    /*this.layer.strokeWeight(3*this.anim.food[a])
                    this.layer.rect(26+a*(this.layer.width-52),580,32*this.anim.food[a],20*this.anim.food[a],5*this.anim.food[a])*/
                    if(this.relicManager.hasRelic(191,a)||this.relicManager.hasRelic(887,a)){
                        this.layer.strokeWeight(3*this.anim.reroll[a])
                        //this.layer.rect(194+a*(this.layer.width-388),630-50*this.anim.rerollActive[a],32*this.anim.reroll[a],20*this.anim.reroll[a],5*this.anim.reroll[a])
                        this.layer.rect(152+a*(this.layer.width-388),630-50*this.anim.rerollActive[a],32*this.anim.reroll[a],20*this.anim.reroll[a],5*this.anim.reroll[a])
                    }
                    this.layer.fill(0)
                    this.layer.noStroke()
                    this.layer.textSize(8*this.anim.deck[a])
                    /*this.layer.text('Deck',152+a*(this.layer.width-304),580-4*this.anim.deck[a])
                    this.layer.text('('+this.cardManagers[a].deck.cards.length+')',152+a*(this.layer.width-304),580+4*this.anim.deck[a])*/
                    this.layer.text('Deck',110+a*(this.layer.width-304),580-4*this.anim.deck[a])
                    this.layer.text('('+this.cardManagers[a].deck.cards.length+')',110+a*(this.layer.width-304),580+4*this.anim.deck[a])
                    this.layer.textSize(7*this.anim.dictionaryMulti[a])
                    //this.layer.text('Dictionary',110+a*(this.layer.width-220),580)
                    this.layer.text('Dictionary',68+a*(this.layer.width-220),580)
                    this.layer.textSize(8*this.anim.sell[a])
                    /*this.layer.text('Sell',68+a*(this.layer.width-136),580-4*this.anim.sell[a])
                    this.layer.text('Relic',68+a*(this.layer.width-136),580+4*this.anim.sell[a])*/
                    this.layer.text('Sell',26+a*(this.layer.width-136),580-4*this.anim.sell[a])
                    this.layer.text('Relic',26+a*(this.layer.width-136),580+4*this.anim.sell[a])
                    /*this.layer.textSize(8*this.anim.food[a])
                    this.layer.text('Food',26+a*(this.layer.width-52),580)*/
                    if(this.relicManager.hasRelic(191,a)||this.relicManager.hasRelic(887,a)){
                        this.layer.textSize(8*this.anim.reroll[a])
                        //this.layer.text('Reroll',194+a*(this.layer.width-388),630-50*this.anim.rerollActive[a]-4*this.anim.reroll[a])
                        this.layer.text('Reroll',152+a*(this.layer.width-388),630-50*this.anim.rerollActive[a]-4*this.anim.reroll[a])
                        this.layer.textSize(6*this.anim.reroll[a])
                        //this.layer.text('50 Currency',194+a*(this.layer.width-388),630-50*this.anim.rerollActive[a]+4*this.anim.reroll[a])
                        this.layer.text('50 Currency',152+a*(this.layer.width-388),630-50*this.anim.rerollActive[a]+4*this.anim.reroll[a])
                    }
                }
                this.purchaseManager.display()
                this.itemManager.display(stage.scene)
                this.overlayManager.display()
                this.displayCurrency()
            break
            case 'victory':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                for(let a=0,la=this.players;a<la;a++){
                    let variant=!options.damage?0:this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(a)].trigger.display.extra.damage?1:0
                    this.graphics.combatants[2][variant][a].time++
                    this.graphics.combatants[2][variant][a].display()
                }
                for(let a=0,la=this.colorDetail.length;a<la;a++){
                    this.layer.fill(this.colorDetail[a].fill)
                    this.layer.stroke(this.colorDetail[a].stroke)
                    this.layer.strokeWeight(3*this.anim.deck[a])
                    this.layer.rect(26+a*(this.layer.width-52),494,32*this.anim.deck[a],20*this.anim.deck[a],5*this.anim.deck[a])
                    this.layer.strokeWeight(3*this.anim.dictionaryMulti[a])
                    this.layer.rect(26+a*(this.layer.width-52),522,32*this.anim.dictionaryMulti[a],20*this.anim.dictionaryMulti[a],5*this.anim.dictionaryMulti[a])
                    this.layer.fill(0)
                    this.layer.noStroke()
                    this.layer.textSize(8*this.anim.deck[a])
                    this.layer.text('Deck',26+a*(this.layer.width-52),494-4*this.anim.deck[a])
                    this.layer.text('('+this.cardManagers[a].deck.cards.length+')',26+a*(this.layer.width-52),494+4*this.anim.deck[a])
                    this.layer.textSize(7*this.anim.dictionaryMulti[a])
                    this.layer.text('Dictionary',26+a*(this.layer.width-52),522)
                }
                this.combatantManager.displayInfo(stage.scene)
                this.overlayManager.display()
            break
            case 'defeat':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                for(let a=0,la=this.players;a<la;a++){
                    let variant=!options.damage?0:this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(a)].trigger.display.extra.damage?1:0
                    this.graphics.combatants[1][variant][a].display()
                }
                for(let a=0,la=this.colorDetail.length;a<la;a++){
                    this.layer.fill(this.colorDetail[a].fill)
                    this.layer.stroke(this.colorDetail[a].stroke)
                    this.layer.strokeWeight(3*this.anim.deck[a])
                    this.layer.rect(26+a*(this.layer.width-52),494,32*this.anim.deck[a],20*this.anim.deck[a],5*this.anim.deck[a])
                    this.layer.strokeWeight(3*this.anim.dictionaryMulti[a])
                    this.layer.rect(26+a*(this.layer.width-52),522,32*this.anim.dictionaryMulti[a],20*this.anim.dictionaryMulti[a],5*this.anim.dictionaryMulti[a])
                    this.layer.fill(0)
                    this.layer.noStroke()
                    this.layer.textSize(8*this.anim.deck[a])
                    this.layer.text('Deck',26+a*(this.layer.width-52),494-4*this.anim.deck[a])
                    this.layer.text('('+this.cardManagers[a].deck.cards.length+')',26+a*(this.layer.width-52),494+4*this.anim.deck[a])
                    this.layer.textSize(7*this.anim.dictionaryMulti[a])
                    this.layer.text('Dictionary',26+a*(this.layer.width-52),522)
                }
                this.combatantManager.displayInfo(stage.scene)
                this.overlayManager.display()
            break
            case 'stash':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                for(let a=0,la=this.colorDetail.length;a<la;a++){
                    this.layer.fill(this.colorDetail[a].fill)
                    this.layer.stroke(this.colorDetail[a].stroke)
                    this.layer.strokeWeight(3*this.anim.deck[a])
                    this.layer.rect(26+a*(this.layer.width-52),494,32*this.anim.deck[a],20*this.anim.deck[a],5*this.anim.deck[a])
                    this.layer.strokeWeight(3*this.anim.dictionaryMulti[a])
                    this.layer.rect(26+a*(this.layer.width-52),522,32*this.anim.dictionaryMulti[a],20*this.anim.dictionaryMulti[a],5*this.anim.dictionaryMulti[a])
                    this.layer.fill(0)
                    this.layer.noStroke()
                    this.layer.textSize(8*this.anim.deck[a])
                    this.layer.text('Deck',26+a*(this.layer.width-52),494-4*this.anim.deck[a])
                    this.layer.text('('+this.cardManagers[a].deck.cards.length+')',26+a*(this.layer.width-52),494+4*this.anim.deck[a])
                    this.layer.textSize(7*this.anim.dictionaryMulti[a])
                    this.layer.text('Dictionary',26+a*(this.layer.width-52),522)
                }
                for(let a=0,la=this.players;a<la;a++){
                    let variant=!options.damage?0:this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(a)].trigger.display.extra.damage?1:0
                    this.graphics.combatants[4][variant][a].time++
                    this.graphics.combatants[4][variant][a].display()
                }
                this.relicManager.display(stage.scene)
                this.overlayManager.display()
                this.displayCurrency()
            break
            case 'bossstash':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                for(let a=0,la=this.colorDetail.length;a<la;a++){
                    this.layer.fill(this.colorDetail[a].fill)
                    this.layer.stroke(this.colorDetail[a].stroke)
                    this.layer.strokeWeight(3*this.anim.deck[a])
                    this.layer.rect(26+a*(this.layer.width-52),494,32*this.anim.deck[a],20*this.anim.deck[a],5*this.anim.deck[a])
                    this.layer.strokeWeight(3*this.anim.dictionaryMulti[a])
                    this.layer.rect(26+a*(this.layer.width-52),522,32*this.anim.dictionaryMulti[a],20*this.anim.dictionaryMulti[a],5*this.anim.dictionaryMulti[a])
                    this.layer.fill(0)
                    this.layer.noStroke()
                    this.layer.textSize(8*this.anim.deck[a])
                    this.layer.text('Deck',26+a*(this.layer.width-52),494-4*this.anim.deck[a])
                    this.layer.text('('+this.cardManagers[a].deck.cards.length+')',26+a*(this.layer.width-52),494+4*this.anim.deck[a])
                    this.layer.textSize(7*this.anim.dictionaryMulti[a])
                    this.layer.text('Dictionary',26+a*(this.layer.width-52),522)
                }
                for(let a=0,la=this.players;a<la;a++){
                    let variant=!options.damage?0:this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(a)].trigger.display.extra.damage?1:0
                    this.graphics.combatants[6][variant][a].time++
                    this.graphics.combatants[6][variant][a].display()
                }
                this.relicManager.display(stage.scene)
                this.overlayManager.display()
                this.displayCurrency()
            break
            case 'pack':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                for(let a=0,la=this.players;a<la;a++){
                    let variant=!options.damage?0:this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(a)].trigger.display.extra.damage?1:0
                    this.graphics.combatants[7][variant][a].time++
                    this.graphics.combatants[7][variant][a].display()
                }
                this.packManagers.forEach(packManager=>packManager.display(0))
                this.packManagers.forEach(packManager=>packManager.display(1))
                this.overlayManager.display()
            break
            case 'perk':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                for(let a=0,la=this.players;a<la;a++){
                    let variant=!options.damage?0:this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(a)].trigger.display.extra.damage?1:0
                    this.graphics.combatants[0][variant][a].time++
                    this.graphics.combatants[0][variant][a].display()
                }
                this.perkManagers.forEach(perkManager=>perkManager.display())
                this.overlayManager.display()
            break
            case 'event':
                this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                for(let a=0,la=this.players;a<la;a++){
                    let variant=!options.damage?0:this.combatantManager.combatants[this.combatantManager.getPlayerCombatantIndex(a)].trigger.display.extra.damage?1:0
                    this.graphics.combatants[5][variant][a].time++
                    this.graphics.combatants[5][variant][a].display()
                }
                this.displayCurrency()
                for(let a=0,la=this.colorDetail.length;a<la;a++){
                    this.layer.fill(this.colorDetail[a].fill)
                    this.layer.stroke(this.colorDetail[a].stroke)
                    this.layer.strokeWeight(3*this.anim.deck[a])
                    this.layer.rect(26+a*(this.layer.width-52),494,32*this.anim.deck[a],20*this.anim.deck[a],5*this.anim.deck[a])
                    this.layer.strokeWeight(3*this.anim.dictionaryMulti[a])
                    this.layer.rect(26+a*(this.layer.width-52),522,32*this.anim.dictionaryMulti[a],20*this.anim.dictionaryMulti[a],5*this.anim.dictionaryMulti[a])
                    this.layer.fill(0)
                    this.layer.noStroke()
                    this.layer.textSize(8*this.anim.deck[a])
                    this.layer.text('Deck',26+a*(this.layer.width-52),494-4*this.anim.deck[a])
                    this.layer.text('('+this.cardManagers[a].deck.cards.length+')',26+a*(this.layer.width-52),494+4*this.anim.deck[a])
                    this.layer.textSize(7*this.anim.dictionaryMulti[a])
                    this.layer.text('Dictionary',26+a*(this.layer.width-52),522)
                }
                this.combatantManager.displayInfo(stage.scene)
                this.eventManagers.forEach(eventManager=>eventManager.display())
                this.overlayManager.display()
            break
            case 'graphic':
                if(graphics.test<0){
                    this.layer.clear()
                    graphics.staticBackground.clear()
                    if(-1-graphics.test>=this.graphics.combatants.length){
                        let model=setupCombatantBackground(-1-graphics.test,this.player,0,1,[0],graphics.staticBackground)
                        model.position.x=this.layer.width
                        model.position.y=this.layer.height+450
                        model.time++
                        model.size=10
                        model.anim.direction=30
                        model.display()
                        this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                        noLoop()
                    }else{
                        let id=-1-graphics.test
                        for(let a=0,la=this.graphics.combatants[id][0].length;a<la;a++){
                            let model=this.graphics.combatants[id][0][a]
                            model.position.x=this.layer.width+even(a,la)*graphics.staticBackground.width/la
                            model.position.y=this.layer.height+450
                            //this.graphics.combatants[0][0][0].anim.direction=150
                            if(game.timer%30==0){
                                //this.graphics.combatants[0][0][0].anim.direction+=15
                            }
                            model.time++
                            model.size=10/sqrt(la)
                            model.layer=graphics.staticBackground
                            model.display()
                        }
                        this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                        if(this.graphics.combatants[id][0].length>=2){
                            noLoop()
                        }
                    }
                }else{
                    this.layer.image(graphics.staticBackground,0,0,this.layer.width,this.layer.height)
                    for(let a=0,la=this.players;a<la;a++){
                        this.graphics.combatants[graphics.test][0][a].time++
                        this.graphics.combatants[graphics.test][0][a].display()
                    }
                }
            break
            case 'tier':
                this.tierManager.display()
                this.overlayManager.display()
            break
            case 'histogram':
                this.layer.background(200)
                let margin=50
                let thick=3
                let set
                let total
                let overTotal
                let overPos
                let mean
                let variance
                let data
                let names3=['Colorless','Status','Curse','Partner','Arcana','Spectral','Subcard','Event','Reserve','Developer','Disband','Basic','Pack','Misc']
                let q=(num)=>{return num==constants.playerNumber+10?100:num}
                let seriesTotal=13
                /*
                0 - Card Listing by Series (Legacy)
                1 - Card Listing by Class (Legacy)
                2 - Attack Damage Over Series (1 Cost)
                3 - Defense Block Over Series (1 Cost)
                4 - Card Listing by Series
                5 - Card Listing by Series (Ignoring Disband)
                6 - Card Listing by Series (Only Character)
                7 - Card Listing by Series (Ignoring Disband and Character)
                8 - Card Listing by Series (Smooth)
                9 - Card Listing by Series (Smooth, Ignoring Disband)
                10 - Card Listing by Series (Smooth, Only Character)
                11 - Card Listing by Class
                12 - Card Listing by Class (Scaled)
                13 - Attack Damage Over Series
                14 - Defense Block Over Series
                15 - Characters by MTG Color Wheel
                16 - Characters by Max HP
                17 - Characters by Attack Damage (1 Cost)
                18 - Characters by Defense Block (1 Cost)
                */
                switch(graphics.test){
                    case 0: case 1:
                        this.layer.noStroke()
                        //let set=[[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]
                        set=[[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[]]
                        total=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
                        types.card.forEach(card=>{
                            //card.levels.forEach(level=>set[card.list==-8?1:0][floor(level.attack/1000)]++)
                            //card.mtg.levels.forEach(level=>set[card.list==-8?1:0][floor(level.attack/1000)]++)
                            //if(card.list!=-8){
                            card.levels.forEach(level=>{
                                let series=[
                                    //floor((card.levels[0].attack.length==2?max(card.levels[0].attack[0],card.levels[0].attack[1]):card.levels[0].attack)/1000),
                                    floor((level.attack.length==2?max(level.attack[0],level.attack[1]):level.attack)/1000),
                                    level.class.length==2?level.class[0]:level.class,
                                ][graphics.test]
                                let res=this.collectionManager.overListing(card)
                                //if(series>=0&&card.levels[0].attack<5000){
                                if(series>=0){
                                    total[series]+=1/3
                                    if(set[series]==undefined){
                                        print(card)
                                    }
                                    if(set[series].some(chunk=>chunk.list[1]==res[1])){
                                        set[series].filter(chunk=>chunk.list[1]==res[1])[0].num+=1/3
                                    }else{
                                        set[series].push({list:res,num:1/3})
                                    }
                                }
                            })
                            //}
                        })
                        for(let a=0,la=graphics.test==1?15:seriesTotal;a<la;a++){
                            let barWidth=600/la
                            //let names3=['Colorless','Status','Curse','Partner','Arcana','Spectral','Junkyard','Subcard','Event','Developer','Disband','Basic','Pack','Misc']
                            set[a].sort((a,b)=>q(b.list[0])-q(a.list[0]))
                            //set[a].sort((a,b)=>a.list-b.list)
                            //set[a]=set[a].filter(group=>group.list[1]!=constants.playerNumber+12)
                            //let prop=set[0][a]/(set[0][a]+set[1][a])
                            let pos=this.layer.height-margin
                            this.layer.fill(100)
                            this.layer.rect(margin+(this.layer.width-margin*2)*(a+0.5)/la,pos-(this.layer.height-margin*2+5)*0.5,barWidth+10,this.layer.height-margin*2+5)
                            for(let b=0,lb=set[a].length;b<lb;b++){
                                let prop=set[a][b].num/total[a]
                                this.layer.fill(...(
                                    set[a][b].list[1]==constants.playerNumber+1?[125,125,125]:
                                    set[a][b].list[1]==constants.playerNumber+2?[75,75,75]:
                                    set[a][b].list[1]==constants.playerNumber+3?[255,150,150]:
                                    set[a][b].list[1]==constants.playerNumber+4?[160,160,140]:
                                    set[a][b].list[1]==constants.playerNumber+5?[125,145,180]:
                                    set[a][b].list[1]==constants.playerNumber+6?[140,140,140]:
                                    set[a][b].list[1]==constants.playerNumber+7?[220,220,220]:
                                    set[a][b].list[1]==constants.playerNumber+8?[200,200,200]:
                                    set[a][b].list[1]==constants.playerNumber+9?[20,20,20]:
                                    set[a][b].list[1]==constants.playerNumber+10?[50,60,70]:
                                    set[a][b].list[1]==constants.playerNumber+11?[180,180,180]:
                                    //set[a][b].list[1]==constants.playerNumber+12?[160,160,160]:
                                    set[a][b].list[1]==constants.playerNumber+13?[160,160,160]:
                                    playerSymbolColor(set[a][b].list[1]>constants.playerNumber?set[a][b].list[1]:set[a][b].list[1]==constants.playerNumber?0:set[a][b].list[1]+1)
                                ))
                                this.layer.rect(margin+(this.layer.width-margin*2)*(a+0.5)/la,pos-(this.layer.height-margin*2)*prop*0.5,barWidth*(graphics.test==1?1:total[a]/1000),(this.layer.height-margin*2)*prop)
                                if(set[a][b].list[1]==constants.playerNumber+9){
                                    this.layer.fill(255,255,50)
                                    this.layer.rect(margin+(this.layer.width-margin*2)*(a+0.5)/la-barWidth*0.4*(graphics.test==1?1:total[a]/1000),pos-(this.layer.height-margin*2)*prop*0.5,2,(this.layer.height-margin*2)*prop)
                                    this.layer.rect(margin+(this.layer.width-margin*2)*(a+0.5)/la+barWidth*0.4*(graphics.test==1?1:total[a]/1000),pos-(this.layer.height-margin*2)*prop*0.5,2,(this.layer.height-margin*2)*prop)
                                }
                                this.layer.fill(set[a][b].list[1]==constants.playerNumber+9?240:0)
                                this.layer.textSize(min(10,prop*500))
                                this.layer.text(`${set[a][b].list[1]>=constants.playerNumber?names3[set[a][b].list[1]-constants.playerNumber]:types.combatant[set[a][b].list[1]+1].name}`,margin+(this.layer.width-margin*2)*(a+0.5)/la,pos-(this.layer.height-margin*2)*prop*0.5)
                                pos-=(this.layer.height-margin*2)*prop
                            }
                            /*this.layer.fill(margin)
                            this.layer.rect(margin+(this.layer.width-margin*2)*(a+0.5)/la,this.layer.height-margin-(this.layer.height-margin*2)*prop*0.5,60,(this.layer.height-margin*2)*prop)
                            this.layer.fill(200,margin,margin)
                            this.layer.rect(margin+(this.layer.width-margin*2)*(a+0.5)/la,margin+(this.layer.height-margin*2)*(1-prop)*0.5,60,(this.layer.height-margin*2)*(1-prop))*/
                            this.layer.fill(0)
                            let name=graphics.test==0?`${a*1000}s`:[`None`,`Attack`,`Defense`,`Movement`,`Power`,`Status`,`Curse`,`Blueprint`,`Condition`,`Ally`,`Classless`,`Skill`,`Wish`,`Quest`,`Grand Quest`][a]
                            this.layer.textSize(graphics.test==0?(a>=10?18:20):barWidth/name.length+5)
                            this.layer.text(name,margin+(this.layer.width-margin*2)*(a+0.5)/la,this.layer.height-margin+25)
                            this.layer.textSize(20)
                            this.layer.text(round(total[a]),margin+(this.layer.width-margin*2)*(a+0.5)/la,margin-25)
                            /*this.layer.textSize(15)
                            this.layer.text(`${floor(set[1][a]/6)}/${floor(set[0][a]/6+set[1][a]/6)}`,margin+(this.layer.width-margin*2)*(a+0.5)/la,80)*/
                        }
                        this.layer.stroke(0)
                        this.layer.strokeWeight(thick*2)
                        this.layer.line(margin,this.layer.height-margin+thick,this.layer.width-margin,this.layer.height-margin+thick)
                    break
                    case 2: case 3: case 13: case 14:
                        let part=1000
                        let char=15 
                        let allData=[]
                        //let specData=[]
                        let active=types.card.filter(card=>
                            card.levels[0].class==(graphics.test>=13?graphics.test-12:graphics.test-1)&&
                            (card.levels[0].cost==1||graphics.test>=13)&&
                            card.levels[0].effect.length>0&&card.levels[0].effect[0]<=(graphics.test>=13?60:50)
                        )
                        let maximum=[
                            active.reduce((acc,card)=>max(acc,card.levels[0].attack),0),
                            active.reduce((acc,card)=>max(acc,card.levels[0].effect[0]),0),
                        ]
                        //let set1=range(0,ceil(maximum[0]/part)).map(a=>[0,0])
                        let set1=range(0,ceil(maximum[0]/part)).map(a=>[0,[]])
                        active.forEach(card=>{
                            let series=floor((card.levels[0].attack.length==2?max(card.levels[0].attack[0],card.levels[0].attack[1]):card.levels[0].attack)/part)
                            set1[series][0]++
                            //set1[series][1]+=card.levels[0].effect[0]
                            set1[series][1].push(card.levels[0].effect[0])
                            allData.push(card.levels[0].effect[0])
                            /*if(card.list==char){
                                specData.push(card.levels[0].effect[0])
                                //data on a specific char, currently unused
                            }*/
                        })
                        /*let window=new deque(20)
                        let maxIndex=new deque(20)
                        let maxims=[]
                        for(let a=0,la=active.length;a<la;a++){
                            window.pushBack(active[a].levels[0].effect[0])
                            maxIndex.pushBack(window.length-1)
                            if(window.length>10){
                                window.popFront()
                                maxIndex.popFront()
                            }
                            let max=window.get(maxIndex.getBack())
                            for(let b=maxIndex.length-1;b>=0;b--){
                                if(window.get(maxIndex.get(b))<max){
                                    maxIndex.popBack()
                                }else{
                                    break
                                }
                            }
                            maxims.push(max)
                        }
                        for(let a=0,la=maxims;a<la;a++){
                            active[a].local=active[a].levels[0].effect[0]==maxims[a]
                        }
                        this didn't work for some reason*/
                        /*let window=[]
                        for(let a=0,la=active.length;a<la;a++){
                            window.push(active[a].levels[0].effect[0])
                            if(window.length>51){
                                window.shift()
                            }
                            if(a>25&&window.every((a,i)=>a<=window[25]||a>window[25]+3||i==25)){
                                active[a-25].local=true
                            }
                        }
                        this did work but it looked bad*/
                        //let pos=range(0,graphics.test>=13?61:51).map(a=>0)
                        let pos=new Map()
                        this.layer.textAlign(LEFT,CENTER)
                        active.forEach((a,i,arr)=>{
                            if(a.levels[0].attack.length==2){
                                arr[i].levels[0].attack=max(a.levels[0].attack[0],a.levels[0].attack[1])
                            }
                        })
                        active=active.sort((a,b)=>a.levels[0].attack-b.levels[0].attack)
                        data=[[],[],[],[]]
                        let noSpecial=true
                        active.forEach(card=>{
                            let prop=[
                                card.levels[0].attack/maximum[0],
                                card.levels[0].effect[0]/maximum[1],
                            ]
                            let x=margin+prop[0]*(this.layer.width-margin*2)
                            let y=this.layer.height-margin-prop[1]*(this.layer.height-margin*2)
                            if(card.levels[0].cost>=0&&card.levels[0].cost<=3&&!specialCost(card.levels[0])){
                                data[card.levels[0].cost].push({x:x,y:y})
                            }
                            let special=false//card.levels[0].cost==0&&!specialCost(card.levels[0])
                            data.push(x,y)
                            this.layer.stroke(100)
                            if(special){
                                this.layer.stroke(200,0,0)
                            }
                            this.layer.strokeWeight(3)
                            this.layer.point(x,y)
                            //if(prop[1]>0.5){
                            //if(card.local){
                            //if(margin+prop[0]*(this.layer.width-margin*2)>pos[card.levels[0].effect[0]]){
                            if(margin+prop[0]*(this.layer.width-margin*2)>(pos.has(card.levels[0].effect[0])?pos.get(card.levels[0].effect[0]):0)&&(special||noSpecial)){
                                this.layer.fill(special?200:0,0,0)
                                this.layer.noStroke()
                                this.layer.textSize(6)
                                //this.layer.text(card.name.replaceAll(`\n`,` `),margin+prop[0]*(this.layer.width-margin*2),this.layer.height-margin-prop[1]*(this.layer.height-margin*2)+10)
                                let name=card.name.replaceAll(`\n`,` `)
                                this.layer.text(name,x,y-4)
                                //pos[card.levels[0].effect[0]]=margin+prop[0]*(this.layer.width-margin*2)+textWidth(name)*0.6
                                //pos[card.levels[0].effect[0]]=margin+prop[0]*(this.layer.width-margin*2)+this.layer.textWidth(name)
                                pos.set(card.levels[0].effect[0],margin+prop[0]*(this.layer.width-margin*2)+this.layer.textWidth(name)+2)
                            }
                        })
                        this.layer.textAlign(CENTER,CENTER)
                        this.layer.fill(0,0,200)
                        this.layer.strokeWeight(3)
                        this.layer.textSize(10)
                        for(let a=0,la=4;a<la;a++){
                            let denom=data[a].length*data[a].reduce((a,b)=>a+b.x**2,0)-data[a].reduce((a,b)=>a+b.x,0)**2
                            let lineA=(data[a].reduce((a,b)=>a+b.y,0)*data[a].reduce((a,b)=>a+b.x**2,0)-data[a].reduce((a,b)=>a+b.x,0)*data[a].reduce((a,b)=>a+b.x*b.y,0))/denom
                            let lineB=(data[a].length*data[a].reduce((a,b)=>a+b.x*b.y,0)-data[a].reduce((a,b)=>a+b.x,0)*data[a].reduce((a,b)=>a+b.y,0))/denom
                            this.layer.stroke(0,0,200)
                            this.layer.line(margin,lineA+lineB*margin,this.layer.width-margin,lineA+lineB*(this.layer.width-margin))
                            this.layer.noStroke()
                            this.layer.text(`${a} Cost`,margin-22.5,lineA+lineB*margin)
                            this.layer.text(round(-lineB*maximum[1]*(this.layer.width-margin*2)/(this.layer.height-margin*2)*100)/100,this.layer.width-margin+15,lineA+lineB*(this.layer.width-margin))
                        }
                        /*this.layer.stroke(255,0,0)
                        this.layer.strokeWeight(3)
                        this.layer.noFill()
                        this.layer.beginShape()
                        for(let a=0,la=set1.length;a<la;a++){
                            set1[a][1].sort((a,b)=>a-b)
                            let prop=[
                                part*a/maximum[0],
                                set1[a][1][floor(set1[a][1].length/2)]/maximum[1]
                                //set1[a][1]/set1[a][0]/maximum[1],
                            ]
                            this.layer.vertex(margin+prop[0]*(this.layer.width-margin*2),this.layer.height-margin-prop[1]*(this.layer.height-margin*2))
                        }
                        this.layer.endShape()*/
                        this.layer.stroke(0)
                        this.layer.strokeWeight(thick*2)
                        this.layer.line(margin-thick,this.layer.height-margin+thick,this.layer.width-margin,this.layer.height-margin+thick)
                        this.layer.line(margin-thick,this.layer.height-margin+thick,margin-thick,margin-thick)
                        this.layer.fill(0)
                        this.layer.noStroke()
                        this.layer.textSize(20)
                        for(let a=0,la=set1.length;a<la;a++){
                            let prop=[
                                part*a/maximum[0],
                                set1[a][1]/set1[a][0]/maximum[1],
                            ]
                            this.layer.text(`${a*part}`,margin+prop[0]*(this.layer.width-margin*2),this.layer.height-margin+25)
                        }
                        //for(let a=0,la=ceil(maximum[1]/10);a<la;a++){
                        for(let a=0,la=floor(maximum[1]/10)+1;a<la;a++){
                            this.layer.text(`${a*10}`,margin-20,this.layer.height-margin-(this.layer.height-margin*2)*a*10/maximum[1])
                        }
                        mean=allData.reduce((a,b)=>a+b,0)/allData.length
                        variance=allData.reduce((a,b)=>a+(b-mean)**2,0)/allData.length
                        this.layer.text(`Mean: ${round(mean*100)/100}\nVariance: ${round(variance*100)/100}\nn: ${allData.length}`,this.layer.width-100,100)
                        /*mean=specData.reduce((a,b)=>a+b,0)/specData.length
                        variance=specData.reduce((a,b)=>a+(b-mean)**2,0)/specData.length
                        this.layer.text(`${types.combatant[char].name.toUpperCase()}:\nMean: ${round(mean*100)/100}\nVariance: ${round(variance*100)/100}\nn: ${specData.length}`,this.layer.width-100,200)*/
                    break
                    case 4: case 5: case 6: case 7: case 11: case 12:
                        /*
                        4-all
                        5-no disband
                        6-only character
                        */
                        this.layer.noStroke()
                        set=[[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[]]
                        total=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
                        overTotal=0
                        types.card.forEach(card=>{
                            if(
                                graphics.test==4||
                                graphics.test==5&&card.list!=-8&&card.list!=-10||
                                graphics.test==6&&card.rarity>=0&&card.list>0&&card.list<=constants.playerNumber||
                                graphics.test==7&&card.list!=-8&&card.list!=-10&&!(card.rarity>=0&&card.list>0&&card.list<=constants.playerNumber)||
                                graphics.test==11||
                                graphics.test==12
                            ){
                                card.levels.forEach(level=>{
                                    let series=graphics.test==11||graphics.test==12?
                                        level.class.length==2?level.class[0]:level.class:
                                        floor((level.attack.length==2?max(level.attack[0],level.attack[1]):level.attack)/1000)
                                    let res=this.collectionManager.overListing(card)
                                    if(series>=0){
                                        overTotal++
                                        total[series]++
                                        if(set[series]==undefined){
                                            print(card)
                                        }
                                        if(set[series].some(chunk=>chunk.list[1]==res[1])){
                                            set[series].filter(chunk=>chunk.list[1]==res[1])[0].num++
                                        }else{
                                            set[series].push({list:res,num:1})
                                        }
                                    }
                                })
                            }
                        })
                        overPos=margin
                        for(let a=0,la=graphics.test==11||graphics.test==12?15:seriesTotal;a<la;a++){
                            set[a].sort((a,b)=>q(b.list[1])-q(a.list[1]))
                            let overProp=(graphics.test==11?1/la:total[a]/overTotal)*(this.layer.width-margin*2)
                            let pos=margin
                            for(let b=0,lb=set[a].length;b<lb;b++){
                                let prop=set[a][b].num/total[a]*(this.layer.height-margin*2)
                                let x=overPos+overProp*0.5
                                let y=pos+prop*0.5
                                this.layer.fill(...playerSymbolColor(set[a][b].list[1]>constants.playerNumber?set[a][b].list[1]:set[a][b].list[1]==constants.playerNumber?0:set[a][b].list[1]+1))
                                this.layer.rect(x,y,overProp+0.5,prop+0.5)
                                /*if(set[a][b].list[1]==constants.playerNumber+9){
                                    this.layer.fill(255,255,50)
                                    this.layer.rect(x-overProp*0.4,y,2,prop)
                                    this.layer.rect(x+overProp*0.4,y,2,prop)
                                }*/
                                //displayPlayerSymbol(this.layer,x,y,set[a][b].list[1]>constants.playerNumber?set[a][b].list[1]:set[a][b].list[1]==constants.playerNumber?0:set[a][b].list[1]+1,0,min(overProp*15,prop*10),1)
                                pos+=prop
                            }
                            overPos+=overProp
                        }
                        overPos=margin
                        for(let a=0,la=graphics.test==11||graphics.test==12?15:seriesTotal;a<la;a++){
                            let overProp=(graphics.test==11?1/la:total[a]/overTotal)*(this.layer.width-margin*2)
                            let pos=margin
                            let x=overPos+overProp*0.5
                            switch(graphics.test){
                                case 4: case 5: case 6: case 7:
                                    this.layer.push()
                                    this.layer.translate(x,this.layer.height-45)
                                    this.layer.rotate(-90)
                                    this.layer.textAlign(RIGHT,CENTER)
                                    this.layer.fill(0)
                                    this.layer.textSize(10)
                                    this.layer.text(`${a*1000}s`,0,0)
                                    this.layer.pop()
                                break
                                case 11:
                                    this.layer.fill(0)
                                    this.layer.textSize(10)
                                    this.layer.text([`None`,`Attack`,`Defense`,`Movement`,`Power`,`Status`,`Curse`,`Blueprint`,`Condition`,`Ally`,`Classless`,`Skill`,`Wish`,`Quest`,`Grand Quest`][a],x,this.layer.height-30)
                                break
                                case 12:
                                    this.layer.push()
                                    this.layer.translate(x,this.layer.height-45)
                                    this.layer.rotate(-90)
                                    this.layer.textAlign(RIGHT,CENTER)
                                    this.layer.fill(0)
                                    this.layer.textSize(min(overProp,8))
                                    this.layer.text([`None`,`Attack`,`Defense`,`Movement`,`Power`,`Status`,`Curse`,`Blueprint`,`Condition`,`Ally`,`Classless`,`Skill`,`Wish`,`Quest`,`Grand Quest`][a],0,0)
                                    this.layer.pop()
                                break
                            }
                            for(let b=0,lb=set[a].length;b<lb;b++){
                                let prop=set[a][b].num/total[a]*(this.layer.height-margin*2)
                                let y=pos+prop*0.5
                                if(playerSymbolColor(set[a][b].list[1]>constants.playerNumber?set[a][b].list[1]:set[a][b].list[1]==constants.playerNumber?0:set[a][b].list[1]+1).some(a=>a!=120)){
                                    displayPlayerSymbol(this.layer,x,y,set[a][b].list[1]>constants.playerNumber?set[a][b].list[1]:set[a][b].list[1]==constants.playerNumber?0:set[a][b].list[1]+1,0,min(overProp/50,prop/50),1)
                                }else{
                                    this.layer.fill(set[a][b].list[1]==constants.playerNumber+9?240:0)
                                    this.layer.textSize(min(10,prop))
                                    this.layer.text(`${set[a][b].list[1]>=constants.playerNumber?names3[set[a][b].list[1]-constants.playerNumber]:types.combatant[set[a][b].list[1]+1].name}`,x,pos+prop*0.5+min(10,prop)*0.15)
                                }
                                pos+=prop
                            }
                            overPos+=overProp
                        }
                    break
                    case 8: case 9: case 10:
                        this.layer.noStroke()
                        set=[[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[]]
                        total=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
                        overTotal=0
                        types.card.forEach(card=>{
                            if(
                                graphics.test==8||
                                graphics.test==9&&card.list!=-8&&card.list!=-10||
                                graphics.test==10&&card.rarity>=0&&card.list>0&&card.list<=constants.playerNumber
                            ){
                                card.levels.forEach(level=>{
                                    let series=floor((level.attack.length==2?max(level.attack[0],level.attack[1]):level.attack)/1000)
                                    let res=this.collectionManager.overListing(card)
                                    if(series>=0){
                                        overTotal+=(series==0||series==seriesTotal-1?0.5:1)
                                        total[series]++
                                        if(set[series]==undefined){
                                            print(card)
                                        }
                                        if(set[series].some(chunk=>chunk.list[1]==res[1])){
                                            set[series].filter(chunk=>chunk.list[1]==res[1])[0].num++
                                        }else{
                                            set[series].push({list:res,num:1})
                                        }
                                    }
                                })
                            }
                        })
                        for(let a=0,la=set.length;a<la;a++){
                            for(let b=0,lb=constants.playerNumber+14;b<lb;b++){
                                if(!set[a].some(chunk=>chunk.list[1]==b)){
                                    set[a].push({list:[0,b],num:0})
                                }
                            }
                            set[a].sort((a,b)=>q(b.list[1])-q(a.list[1]))
                        }
                        let overHold=[]
                        overPos=margin
                        for(let a=0,la=seriesTotal-1;a<la;a++){
                            let overProp=(total[a]+total[a+1])*0.5/overTotal*(this.layer.width-margin*2)
                            let pos=[margin,margin]
                            for(let b=0,lb=set[a].length;b<lb;b++){
                                let prop=[
                                    set[a][b].num/total[a]*(this.layer.height-margin*2),
                                    set[a+1][b].num/total[a+1]*(this.layer.height-margin*2)
                                ]
                                this.layer.fill(...playerSymbolColor(set[a][b].list[1]>constants.playerNumber?set[a][b].list[1]:set[a][b].list[1]==constants.playerNumber?0:set[a][b].list[1]+1))
                                this.layer.quad(overPos-0.5,pos[0]+prop[0],overPos-0.5,pos[0],overPos+overProp,pos[1],overPos+overProp,pos[1]+prop[1])
                                pos[0]+=prop[0]
                                pos[1]+=prop[1]
                            }
                            overPos+=overProp
                            overHold.push(overPos)
                        }
                        for(let a=0,la=constants.playerNumber+14;a<la;a++){
                            let maximal=[0,0]
                            for(let b=1,lb=seriesTotal-1;b<lb;b++){
                                if(set[b][a].num/total[b]>maximal[0]){
                                    maximal[0]=set[b][a].num/total[b]
                                    maximal[1]=b
                                }
                            }
                            if(maximal[0]>0){
                                let loc=margin
                                for(let b=0,lb=a;b<lb;b++){
                                    loc+=set[maximal[1]][b].num/total[maximal[1]]*(this.layer.height-margin*2)
                                }
                                let list=set[maximal[1]][a].list[1]
                                loc+=set[maximal[1]][a].num/total[maximal[1]]*(this.layer.height-margin*2)*0.5
                                displayPlayerSymbol(this.layer,overHold[maximal[1]-1],loc,list>constants.playerNumber?list:list==constants.playerNumber?0:list+1,0,maximal[0]*8,1,false)
                            }
                        }
                    break
                    case 15:
                        set=[0,1,2,4,3]
                        let totals=[]
                        let lists=[]
                        for(let a=0,la=constants.playerNumber+14;a<la;a++){
                            totals.push(0)
                            lists.push([0,0,0,0,0,0])
                        }
                        types.card.forEach(card=>{
                            let list=this.collectionManager.overListing(card)[1]
                            totals[list]++
                            card.mtg.color.forEach(color=>{
                                if(color>=0){
                                    lists[list][color]+=1/card.mtg.color.length
                                }
                            })
                        })
                        this.layer.translate(this.layer.width/2,this.layer.height/2)
                        this.layer.stroke(0,0.25)
                        this.layer.strokeWeight(3)
                        for(let a=0,la=5;a<la;a++){
                            this.layer.line(0,0,250*lsin(a/la*360),-250*lcos(a/la*360))
                            this.layer.line(250*lsin(a/la*360),-250*lcos(a/la*360),250*lsin((a+1)/la*360),-250*lcos((a+1)/la*360))
                        }
                        displayMtgManaSymbol(this.layer,0,0,0,0,1,1,-1,[])
                        for(let a=0,la=5;a<la;a++){
                            displayMtgManaSymbol(this.layer,250*lsin(set[a]/la*360),-250*lcos(set[a]/la*360),a+1,0,1,1,-1,[])
                        }
                        this.layer.noStroke()
                        let mult=3
                        //for(let a=0,la=totals.length;a<la;a++){
                        for(let a=0,la=constants.playerNumber;a<la;a++){
                            let x=0
                            let y=0
                            for(let b=0,lb=5;b<lb;b++){
                                x+=lsin(set[b]/lb*360)*lists[a][b+1]*mult
                                y-=lcos(set[b]/lb*360)*lists[a][b+1]*mult
                            }
                            displayPlayerSymbol(this.layer,x,y,a>constants.playerNumber?a:a==constants.playerNumber?0:a+1,0,0.5,1)
                        }
                    break
                    case 16: case 17: case 18:
                        let stat=graphics.test==16?range(1,constants.playerNumber+1).map(a=>types.combatant[a].life):[]
                        switch(graphics.test){
                            case 17: case 18:
                                let total=range(0,constants.playerNumber).map(a=>0)
                                let count=range(0,constants.playerNumber).map(a=>0)
                                types.card.forEach(card=>{
                                    if(
                                        !card.levels[0].spec.includes(12)&&
                                        card.levels[0].class==graphics.test-16&&
                                        card.list>0&&card.list<=constants.playerNumber&&
                                        card.levels[0].effect.length>0&&
                                        card.levels[0].cost>0
                                    ){
                                        total[card.list-1]++
                                        count[card.list-1]+=card.levels[0].effect[0]/card.levels[0].cost
                                    }
                                })
                                stat=range(0,constants.playerNumber).map(a=>count[a]/total[a])
                            break
                        }
                        //range(1,constants.playerNumber+1).map(a=>int(types.combatant[a].age=='Unknown'?0:types.combatant[a].age))
                        let max16=stat.reduce((a,c)=>max(a,c),0)
                        data=[[],[],[],[],[]]
                        /*let mean=[]
                        let varX=[]
                        let varY=[]
                        let cov=[]
                        let corr=[]
                        this does nothing*/
                        /*this.layer.stroke(100)
                        this.layer.strokeWeight(1)
                        for(let a=0,la=constants.playerNumber;a<la;a++){
                            this.layer.line(margin,this.layer.height-margin-(this.layer.height-margin*2)*stat[a]/max16,this.layer.width-margin,this.layer.height-margin-(this.layer.height-margin*2)*stat[a]/max16)
                        }
                        this.layer.noStroke()
                        this shows lines for each hp value*/
                        for(let a=0,la=constants.playerNumber;a<la;a++){
                            let x=margin+(this.layer.width-margin*2)*(a+0.5)/la
                            let y=this.layer.height-margin-(this.layer.height-margin*2)*stat[a]/max16
                            switch(types.combatant[a+1].identifier[1]){
                                case 'Mister':
                                    data[0].push({x:x,y:y})
                                    this.layer.fill(0,0,200)
                                break
                                case 'Miss':
                                    data[1].push({x:x,y:y})
                                    this.layer.fill(255,100,200)
                                break
                                case 'Duck':
                                    data[2].push({x:x,y:y})
                                    this.layer.fill(255,225,0)
                                break
                                default:
                                    data[3].push({x:x,y:y})
                                    this.layer.fill(255)
                                break
                            }
                            data[4].push({x:x,y:y})
                            this.layer.ellipse(x,y,30)
                            displayPlayerSymbol(this.layer,x,y,a+1,0,0.5,1)
                        }
                        /*data.forEach(set=>{
                            mean.push(set.reduce((a,b)=>a+b,0)/set.length)
                            varX.push(set.length**2/12)
                            varY.push(set.reduce((a,b)=>a+(b-last(mean))**2,0)/set.length)
                            cov.push(set.map((a,i)=>(a-last(mean))*(i-set.length/2+0.5)).reduce((a,b)=>a+b,0))
                            corr.push(last(cov)/last(varX)/last(varY))
                        })*/
                        this.layer.textAlign(RIGHT,CENTER)
                        this.layer.strokeWeight(3)
                        this.layer.textSize(10)
                        for(let a=0,la=5;a<la;a++){
                            let denom=data[a].length*data[a].reduce((a,b)=>a+b.x**2,0)-data[a].reduce((a,b)=>a+b.x,0)**2
                            let lineA=(data[a].reduce((a,b)=>a+b.y,0)*data[a].reduce((a,b)=>a+b.x**2,0)-data[a].reduce((a,b)=>a+b.x,0)*data[a].reduce((a,b)=>a+b.x*b.y,0))/denom
                            let lineB=(data[a].length*data[a].reduce((a,b)=>a+b.x*b.y,0)-data[a].reduce((a,b)=>a+b.x,0)*data[a].reduce((a,b)=>a+b.y,0))/denom
                            this.layer.stroke(...[[0,0,200],[255,100,200],[255,225,0],[255,255,255],[0,0,0]][a])
                            this.layer.line(margin,lineA+lineB*margin,this.layer.width-margin,lineA+lineB*(this.layer.width-margin))
                            this.layer.fill(...[[0,0,200],[255,100,200],[255,225,0],[255,255,255],[0,0,0]][a])
                            this.layer.noStroke()
                            this.layer.text(['Men','Women','Ducks','Other','All'][a],margin-8,lineA+lineB*margin)
                            /*this.layer.line(
                                margin,
                                this.layer.height-margin-(this.layer.height-margin*2)*(mean[a]-corr[a]*varY[a])/max16,
                                this.layer.width-margin,
                                this.layer.height-margin-(this.layer.height-margin*2)*(mean[a]+corr[a]*varY[a])/max16
                            )*/
                        }
                        let bar=graphics.test==16?[['StS1/2',74]]:[]
                        bar.forEach(a=>{
                            let y=this.layer.height-margin-(this.layer.height-margin*2)*a[1]/max16
                            this.layer.stroke(100)
                            this.layer.line(margin,y,this.layer.width-margin,y)
                            this.layer.fill(100)
                            this.layer.noStroke()
                            this.layer.text(a[0],margin-8,y)
                        })
                        this.layer.stroke(0)
                        this.layer.strokeWeight(thick*2)
                        this.layer.line(margin-thick,this.layer.height-margin+thick,this.layer.width-margin,this.layer.height-margin+thick)
                        this.layer.line(margin-thick,this.layer.height-margin+thick,margin-thick,margin-thick)
                        this.layer.noStroke()
                        this.layer.fill(0)
                        bar=max16>=20?10:1
                        for(let a=0,la=floor(max16/bar)+1;a<la;a++){
                            this.layer.text(`${a*bar}`,margin-8,this.layer.height-margin-(this.layer.height-margin*2)*a*bar/max16)
                        }
                        this.layer.textAlign(CENTER,CENTER)
                    break
                    //mark histogram
                }
                noLoop()
            break
        }
        if(this.initialized&&this.modded(150)){
            this.layer.noStroke()
            for(let a=0,la=45;a<la;a++){
                for(let b=0,la=4;b<lb;b++){
                    this.layer.fill((a*6+3)*(b*34+9)%240,255,255)
                    this.layer.rect(10+a*20,530+b*20,20,20)
                }
            }
        }
        this.tutorialManager.display()
    }
    update(scene){
        switch(scene){
            case 'menu':
                for(let a=0,la=constants.playerNumber;a<=la;a++){
                    this.menu.anim.combatant[0][a]=smoothAnim(this.menu.anim.combatant[0][a],this.menu.combatant[0]==a,-1,1,5)
                }
                for(let a=0,la=types.deckmode.length;a<=la;a++){
                    this.menu.anim.deck[0][a]=smoothAnim(this.menu.anim.deck[0][a],this.menu.deck[0]==a,-1,1,5)
                }
                /*for(let a=0,la=types.ascend.length;a<=la;a++){
                    this.menu.anim.ascend[a]=smoothAnim(this.menu.anim.ascend[a],game.ascend==a,0,1,5)
                    this.menu.anim.ascendDesc[a]=smoothAnim(this.menu.anim.ascendDesc[a],pointInsideBox({position:inputs.rel},{position:{x:12.5+(this.layer.width-25)*(0.5+a)/la,y:102.5},width:(this.layer.width-25)/la-6.25,height:17.5}),-1,1,5)
                }*/
                for(let a=0,la=types.diff.length;a<=la;a++){
                    this.menu.anim.diff[a]=smoothAnim(this.menu.anim.diff[a],game.diff==a,0,1,5)
                    this.menu.anim.diffDesc[a]=smoothAnim(this.menu.anim.diffDesc[a],pointInsideBox({position:inputs.rel},{position:{x:12.5+(this.layer.width-25)*(0.5+a)/la,y:102.5},width:(this.layer.width-25)/la-6.25,height:17.5}),-1,1,5)
                    this.menu.anim.diffWon[a]=smoothAnim(this.menu.anim.diffWon[a],this.collectionManager.won[this.menu.combatant[0]]>=a,0,1,5)
                }
                for(let a=0,la=this.menu.anim.animRate.length;a<la;a++){
                    this.menu.anim.animRate[a]=smoothAnim(this.menu.anim.animRate[a],game.animRate==a+1,0,1,5)
                }
                for(let a=0,la=this.menu.anim.turnTime.length;a<la;a++){
                    this.menu.anim.turnTime[a]=smoothAnim(this.menu.anim.turnTime[a],game.turnTime==[0,900,1800,3600][a],0,1,5)
                }
                //this.menu.anim.ascendSingle=smoothAnim(this.menu.anim.ascendSingle,inputs.rel.y>=120,0,1,5)
                this.menu.anim.diffSingle=smoothAnim(this.menu.anim.diffSingle,inputs.rel.y>=120,0,1,5)
                if(variants.mtg&&this.menu.anim.mtg[0]<1){
                    this.menu.anim.mtg[0]=min(1,this.menu.anim.mtg[0]+0.2)
                }
            break
            case 'menu2':
                for(let a=0,la=constants.playerNumber;a<=la;a++){
                    for(let b=0,lb=2;b<lb;b++){
                        this.menu.anim.combatant[b][a]=smoothAnim(this.menu.anim.combatant[b][a],this.menu.combatant[b]==a,-1,1,5)
                    }
                }
                for(let a=0,la=types.deckmode.length;a<=la;a++){
                    for(let b=0,lb=2;b<lb;b++){
                        this.menu.anim.deck[b][a]=smoothAnim(this.menu.anim.deck[b][a],this.menu.deck[b]==a,-1,1,5)
                    }
                }
                /*for(let a=0,la=types.ascend.length;a<=la;a++){
                    this.menu.anim.ascend[a]=smoothAnim(this.menu.anim.ascend[a],game.ascend==a,0,1,5)
                    this.menu.anim.ascendDesc[a]=smoothAnim(this.menu.anim.ascendDesc[a],pointInsideBox({position:inputs.rel},{position:{x:12.5+(this.layer.width-25)*(0.5+a)/la,y:102.5},width:(this.layer.width-25)/la-6.25,height:17.5}),-1,1,5)
                }*/
                for(let a=0,la=types.diff.length;a<=la;a++){
                    this.menu.anim.diff[a]=smoothAnim(this.menu.anim.diff[a],game.diff==a,0,1,5)
                    this.menu.anim.diffDesc[a]=smoothAnim(this.menu.anim.diffDesc[a],pointInsideBox({position:inputs.rel},{position:{x:12.5+(this.layer.width-25)*(0.5+a)/la,y:102.5},width:(this.layer.width-25)/la-6.25,height:17.5}),-1,1,5)
                    this.menu.anim.diffWon[a]=smoothAnim(this.menu.anim.diffWon[a],this.collectionManager.won[this.menu.combatant[0]]>=a&&this.collectionManager.won[this.menu.combatant[1]]>=a,0,1,5)
                }
                for(let a=0,la=this.menu.anim.animRate.length;a<la;a++){
                    this.menu.anim.animRate[a]=smoothAnim(this.menu.anim.animRate[a],game.animRate==a+1,0,1,5)
                }
                for(let a=0,la=this.menu.anim.turnTime.length;a<la;a++){
                    this.menu.anim.turnTime[a]=smoothAnim(this.menu.anim.turnTime[a],game.turnTime==[0,900,1800,3600][a],0,1,5)
                }
                //this.menu.anim.ascendSingle=smoothAnim(this.menu.anim.ascendSingle,inputs.rel.y>=120,0,1,5)
                this.menu.anim.diffSingle=smoothAnim(this.menu.anim.diffSingle,inputs.rel.y>=120,0,1,5)
                if(variants.mtg){
                    for(let a=0,la=2;a<la;a++){
                        if(this.menu.anim.mtg[a]<1){
                            this.menu.anim.mtg[a]=min(1,this.menu.anim.mtg[a]+0.2)
                        }
                    }
                }
            break
            case 'variants':
                for(let a=0,la=this.menu.anim.variants.length;a<la;a++){
                    this.menu.anim.variants[a]=smoothAnim(this.menu.anim.variants[a],variants[variants.map[a]],0,1,5)
                }
            break
            case 'custom':
                let prismrules=[0,constants.playerNumber+1,constants.playerNumber+2,constants.playerNumber+3,constants.playerNumber+4,constants.playerNumber+5,-1,-2,-3,-4,-5,-6,-7,-8,-9,-10]
                for(let a=0,la=40;a<la;a++){
                    this.menu.anim.prismrule[a]=smoothAnim(this.menu.anim.prismrule[a],variants.prismrule.includes(a>=constants.playerNumber?prismrules[a-constants.playerNumber]:a+1),0,1,5)
                }
            break
            case 'collection':
                this.collectionManager.update('collection')
            break
            case 'query':
                this.collectionManager.update('query')
            break
            case 'listQuery':
                this.collectionManager.update('listQuery')
            break
            case 'battle':
                this.tileManager.update(scene)
                this.combatantManager.update(scene)
                this.cardManagers.forEach(cardManager=>cardManager.update(scene))
                if(!this.result.defeat&&!this.result.noAnim){
                    this.attackManager.update()
                    this.turnManager.update()
                }
                this.particleManager.update()
                this.overlayManager.update()
                this.relicManager.update(stage.scene)
                this.itemManager.update(stage.scene)
                for(let a=0,la=this.anim.turn.length;a<la;a++){
                    this.anim.turn[a]=smoothAnim(this.anim.turn[a],this.turn.main==a,0,1,5)
                    this.anim.extra[a]=smoothAnim(this.anim.extra[a],this.turn.main==a&&
                        (
                            this.cardManagers[a].hand.status[0]<0||this.cardManagers[a].hand.status[1]<0||this.cardManagers[a].hand.status[8]<0||this.cardManagers[a].hand.status[10]>0||this.cardManagers[a].hand.status[27]>0||
                            this.cardManagers[a].hand.status[28]<0||this.cardManagers[a].hand.status[31]>0||this.cardManagers[a].hand.status[34]>0||this.cardManagers[a].hand.status[38][0]>0||this.cardManagers[a].hand.status[43]>0||
                            this.cardManagers[a].hand.status[58]>0
                        ),0,1,5)
                    this.anim.drop[a]=smoothAnim(this.anim.drop[a],pointInsideBox({position:inputs.rel},{position:{x:106,y:680-this.anim.turn[a]*100},width:32,height:20})&&!this.overlayManager.anyActive&&(variants.cyclicDraw||variants.blackjack),1,1.5,5)
                }
                this.anim.reserve=smoothAnim(this.anim.reserve,pointInsideBox({position:inputs.rel},{position:{x:-74+this.anim.turn[this.turn.main]*100,y:496},width:32,height:20})&&!this.overlayManager.anyActive,1,1.25,10)
                this.anim.discard=smoothAnim(this.anim.discard,pointInsideBox({position:inputs.rel},{position:{x:-74+this.anim.turn[this.turn.main]*100,y:524},width:32,height:20})&&!this.overlayManager.anyActive,1,1.25,10)
                this.anim.exhaust=smoothAnim(this.anim.exhaust,pointInsideBox({position:inputs.rel},{position:{x:-74+this.anim.turn[this.turn.main]*100,y:552},width:32,height:20})&&!this.overlayManager.anyActive,1,1.25,10)
                this.anim.endTurn=smoothAnim(this.anim.endTurn,pointInsideBox({position:inputs.rel},{position:{x:-74+this.anim.turn[this.turn.main]*100,y:580},width:32,height:20})&&!this.overlayManager.anyActive,1,1.25,10)
                this.anim.dictionary=smoothAnim(this.anim.dictionary,pointInsideBox({position:inputs.rel},{position:{x:-34+this.anim.turn[this.turn.main]*100,y:580},width:32,height:20}),1,1.25,10)
                this.anim.cancel=smoothAnim(this.anim.cancel,pointInsideBox({position:inputs.rel},{position:{x:-74+this.anim.extra[this.turn.main]*(variants.mtg?150:100),y:414},width:32,height:20})&&!this.overlayManager.anyActive,1,1.25,10)
                this.anim.defeat=smoothAnim(this.anim.defeat,this.result.defeat,0,1,240)
                this.anim.afford=smoothAnim(this.anim.afford,this.anim.upAfford,0,1,10)
                this.anim.energyUp=smoothAnim(this.anim.energyUp,false,0,1,15)
                this.anim.energyDown=smoothAnim(this.anim.energyDown,false,0,1,15)
                if(this.result.defeat&&this.anim.defeat>=1&&!transition.trigger){
                    transition.trigger=true
                    if(this.tutorialManager.active){
                        this.tutorialManager.active=false
                        transition.scene='title'
                        this.setupStats()
                    }else{
                        transition.scene='defeat'
                        this.setupStats()
                    }
                }
                if(this.anim.upAfford&&this.anim.afford>=1){
                    this.anim.upAfford=false
                }
                if(this.turn.endReady&&this.attackManager.attacks.length<=0&&this.turnManager.turns.length<=0&&this.turnManager.turnsBack.length<=0){
                    this.endTurn()
                }
                if(variants.mtg){
                    this.manageEnergyCrystal()
                }
                if(this.result.victory){
                    if(this.attackManager.attacks.length==0&&this.turnManager.turns.length==0&&this.turnManager.turnsBack.length==0){
                        this.result.noAnim=true
                    }
                    let allClosed=true
                    for(let a=0,la=this.overlayManager.overlays[0].length;a<la;a++){
                        if(this.overlayManager.overlays[0][a].active){
                            allClosed=false
                        }
                    }
                    if(allClosed&&!this.result.defeat&&!transition.trigger){
                        transition.trigger=true
                        this.combatantManager.clearBlockCombatants()
                        this.combatantManager.clearStatusCombatants()
                        //if((this.encounter.class==2||this.encounter.class==4&&this.nodeManager.world>=3)&&!(this.nodeManager.world>=3&&game.diff==26&&this.nodeManager.tilePosition.y<5)){
                        if(this.encounter.class==2||this.encounter.class==4&&this.nodeManager.world>=3){
                            if(this.nodeManager.world>=3){
                                if(game.diff==26&&this.nodeManager.tilePosition.y<5){
                                    transition.scene='map'
                                    this.combatantManager.bossHeal()
                                    if(options.replay){
                                        this.replayManager.clear()
                                    }
                                }else{
                                    transition.scene='victory'
                                    this.setupStats()
                                    for(let a=0,la=this.players;a<la;a++){
                                        /*if(!this.collectionManager.won.includes(this.player[a])){
                                            this.collectionManager.won.push(this.player[a])
                                            this.collectionManager.saveWon()
                                        }*/
                                        if(!this.collectionManager.won[this.player[a]]<game.diff){
                                            this.collectionManager.won[this.player[a]]=game.diff
                                            this.collectionManager.saveWon()
                                        }
                                    }
                                }
                                //mark win
                            }else{
                                if(variants.relicspam){
                                    transition.scene='map'
                                    if(options.replay){
                                        this.replayManager.clear()
                                    }
                                }else{
                                    transition.scene='bossstash'
                                    this.combatantManager.bossHeal()
                                    this.setupBossStash()
                                }
                            }
                        }else{
                            transition.scene='map'
                            if(options.replay){
                                this.replayManager.clear()
                            }
                        }
                    }
                //}else if(this.counter.killed>=this.counter.enemy&&!this.result.defeat&&!transition.trigger&&!this.overlayManager.anyActive&&(!this.tutorialManager.active||this.tutorialManager.tutorial==1)){
                }else if(this.counter.killed>=this.counter.enemy&&!this.result.defeat&&!transition.trigger&&!this.overlayManager.anyNotSpecificActive(0)&&(!this.tutorialManager.active||this.tutorialManager.tutorial==1)){
                    this.result.victory=true
                    this.overlayManager.closeAll()
                    let prefered=floor(random(0,this.overlayManager.overlays[0].length))
                    let over=(this.encounter.class==2||this.encounter.class==4)&&this.nodeManager.world>=3
                    this.cardManagers.forEach(cardManager=>cardManager.allEffectArgs(0,33,[this.encounter.class]))
                    for(let a=0,la=this.overlayManager.overlays[0].length;a<la;a++){
                        if(!over){
                            this.itemManager.activatePreEndBattle(a,this.encounter.class)
                        }
                    }
                    this.combatantManager.fullAllEffect(10)
                    for(let a=0,la=this.overlayManager.overlays[0].length;a<la;a++){
                        this.overlayManager.overlays[0][a].active=true
                        if(this.encounter.class==0&&this.relicManager.hasRelic(79,a)&&floor(random(0,5))==0){
                            this.encounter.class=1
                        }
                        let reward=[]
                        for(let b=0,lb=variants.business||this.nodeManager.endless!=0?0:(variants.vanish||variants.inventor||variants.commoners)?2:1;b<lb;b++){
                            if(this.result.skipReward[a]){
                                this.result.skipReward[a]=false
                            }else if(this.tutorialManager.active){
                                reward.push({type:1,value:[0,0,8]})
                            }else if(floor(random(0,2))==0||!this.modded(50)){
                                switch(this.encounter.class){
                                    case 0: case 3: case 4:
                                        //reward.push({type:1,value:[random(0,1)<this.nodeManager.world*(game.ascend>=12&&game.diff>=9?0.125:0.25)?1:0,this.relicManager.hasRelic(164,a)?floor(random(0,2.25)):floor(random(0,1.5)),0]})
                                        for(let b=0,lb=this.relicManager.active[260][a+1]+1;b<lb;b++){
                                            //reward.push({type:1,value:[random(0,1)<this.nodeManager.world*(game.ascend>=12&&game.diff>=9?0.125:0.25)?1:0,this.relicManager.hasRelic(164,a)?floor(random(0,2.25)):floor(random(0,1.5)),0]})
                                            reward.push({type:1,value:[random(0,1)<this.nodeManager.world*(game.ascend>=12&&game.diff>=9?0.125:0.25)?1:0,this.relicManager.hasRelic(164,a)?floor(random(0,2)):floor(random(0,1.5)),0]})
                                        }
                                    break
                                    case 1:
                                        //reward.push({type:1,value:[random(0,1)<(this.nodeManager.world*(game.ascend>=12&&game.diff>=9?0.125:0.25)+0.5)?1:0,this.relicManager.hasRelic(164,a)?floor(random(0.5,2.5)):floor(random(0,2)),0]})
                                        reward.push({type:1,value:[random(0,1)<(this.nodeManager.world*(game.ascend>=12&&game.diff>=9?0.125:0.25)+0.5)?1:0,this.relicManager.hasRelic(164,a)?floor(random(0,2.5)):floor(random(0,2)),0]})

                                    break
                                    case 2:
                                        if(!over){
                                            reward.push({type:1,value:[0,2,0]})
                                            for(let b=0,lb=this.relicManager.active[232][a+1];b<lb;b++){
                                                reward.push({type:1,value:[0,2,0]})
                                            }
                                        }
                                    break
                                }
                            }
                        }
                        let mult=this.encounter.moneyMult
                        this.encounter.moneyMult=1
                        if(variants.business){
                            mult*=3
                        }
                        if(game.diff>=10){
                            mult*=0.75
                        }
                        if(this.modded(82)){
                            mult*=0.5
                        }
                        if(this.modded(190)){
                            mult=0
                        }
                        if(!over){
                            this.relicManager.activate(15,[a,-1,reward,this.turn.total])
                            this.itemManager.activateEndBattle(a,this.encounter.class,reward)
                        }
                        switch(this.encounter.class){
                            case 0: case 3: case 4:
                                if((!this.modded(177)||this.turn.total<=5)&&mult>0){
                                    reward.push({type:0,value:[floor(random(40,81)*mult)]})
                                }
                                if(!variants.business){
                                    if((floor(random(0,game.diff>=8?4:3))==0||this.relicManager.hasRelic(83,a))&&!this.modded(49)&&!this.relicManager.hasRelic(138,a)){
                                        reward.push({type:3,value:[this.itemManager.makeRandom()]})
                                    }
                                    /*if(floor(random(0,6+this.nodeManager.world*3))==0){
                                        reward.push({type:5,value:[1]})
                                    }*/
                                }
                            break
                            case 1:
                                if((!this.modded(177)||this.turn.total<=5)&&mult>0){
                                    //reward.push({type:0,value:[floor(random(120,201)*mult)]})
                                    reward.push({type:0,value:[floor(random(120,201)*mult*(1+this.relicManager.active[621][a+1]*0.5))]})
                                }
                                if(!variants.business){
                                    if(!this.modded(48)&&!this.relicManager.hasRelic(289,a)){
                                        this.relicManager.activate(15,[a,1,reward,this.turn.total])
                                        reward.push({type:2,value:[this.relicManager.makeRelicSelection(this.relicManager.hasRelic(876,a)?[4]:[[0,0,0,1,1,2][floor(random(0,6))]])]})
                                    }
                                    if((floor(random(0,game.diff>=8?4:3))==0||this.relicManager.hasRelic(83,a))&&!this.modded(49)&&!this.relicManager.hasRelic(138,a)){
                                        reward.push({type:3,value:[this.itemManager.makeRandom()]})
                                    }
                                    /*if(floor(random(0,6))==0){
                                        reward.push({type:5,value:[1]})
                                    }*/
                                }
                            break
                            case 2:
                                if(!over){
                                    //if(game.ascend<13&&game.diff<=10&&(!this.modded(177)||this.turn.total<=5)&&mult>0){
                                    if(game.ascend<13&&(!this.modded(177)||this.turn.total<=5)&&mult>0){
                                        /*if(game.diff>=10){
                                            reward.push({type:0,value:[round(floor(random(120,201)*mult*(1+this.relicManager.active[232][a+1]*0.5)))]})
                                        }else{*/
                                        reward.push({type:0,value:[round(floor(random(240,401)*mult*(1+this.relicManager.active[232][a+1]*0.5)))]})
                                        //}
                                    }
                                    if(!variants.business){
                                        this.relicManager.activate(15,[a,2,reward,this.turn.total])
                                    }
                                    if(variants.relicspam){
                                        for(let a=0,la=5;a<la;a++){
                                            reward.push({type:2,value:[this.relicManager.makeRelicSelection([[0,0,0,1,1,2][floor(random(0,6))]])]})
                                        }
                                    }
                                }
                            break
                        }
                        for(let b=0,lb=this.combatantManager.combatants.length;b<lb;b++){
                            if(this.combatantManager.combatants[b].life>0){
                                for(let c=0,lc=this.combatantManager.combatants[b].spec.length;c<lc;c++){
                                    switch(this.combatantManager.combatants[b].spec[c]){
                                        case 13:
                                            reward.push({type:4,value:[20]})
                                        break
                                        case 14:
                                            reward.push({type:7,value:[1]})
                                        break
                                        case 15:
                                            if(a==prefered){
                                                reward.push({type:6,value:[1]})
                                            }
                                        break
                                        case 16: case 24:
                                            reward.push({type:0,value:[25]})
                                        break
                                        case 21:
                                            reward.push({type:4,value:[15]})
                                            reward.push({type:0,value:[250]})
                                        break
                                        case 22:
                                            reward.push({type:0,value:[100]})
                                        break
                                        case 25:
                                            reward.push({type:0,value:[50]})
                                        break
                                        case 27:
                                            reward.push({type:5,value:[1]})
                                        break
                                        case 28:
                                            if(a==prefered){
                                                reward.push({type:13,value:[1]})
                                            }
                                        break
                                        case 30:
                                            reward.push({type:4,value:[10]})
                                        break
                                        case 32:
                                            reward.push({type:2,value:[this.relicManager.makeRelicSelection([[0,0,0,1,1,2][floor(random(0,6))]])]})
                                        break
                                    }
                                }
                            }
                        }
                        if(!over&&this.encounter.name!='Battle Dummy'&&this.encounter.name!='Elite Dummy'){
                            let io=a=>a<=1?1-a:a
                            reward=reward.sort((a,b)=>io(a.type)-io(b.type))
                            //this.overlayManager.overlays[0][a].activate([0,reward])
                            this.overlayManager.overlays[0][a].activate([1,reward])
                        }
                    }
                    this.relicManager.activate(1,[this.encounter.class])
                    if(variants.inventor){
                        for(let a=0,la=this.overlayManager.overlays[0].length;a<la;a++){
                            this.overlayManager.overlays[38][a].active=true
                            this.overlayManager.overlays[38][a].activate()
                        }
                    }
                }
            break
            case 'replay':
                this.tileManager.update(scene)
                this.combatantManager.update(scene)
                if(options.replay){
                    this.replayManager.update()
                }
                this.particleManager.update()
            break
            case 'map':
                this.combatantManager.update(scene)
                this.nodeManager.update()
                this.overlayManager.update()
                for(let a=0,la=this.anim.deck.length;a<la;a++){
                    this.anim.deck[a]=smoothAnim(this.anim.deck[a],pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:494},width:32,height:20}),1,1.5,5)
                    this.anim.dictionaryMulti[a]=smoothAnim(this.anim.dictionaryMulti[a],pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:522},width:32,height:20}),1,1.5,5)
                }
                this.relicManager.update(stage.scene)
                this.itemManager.update(stage.scene)
            break
            case 'rest':
                this.optionManagers.forEach(optionManager=>optionManager.update())
                this.combatantManager.update(scene)
                this.overlayManager.update()
                for(let a=0,la=this.anim.deck.length;a<la;a++){
                    this.anim.deck[a]=smoothAnim(this.anim.deck[a],pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:494},width:32,height:20}),1,1.5,5)
                    this.anim.dictionaryMulti[a]=smoothAnim(this.anim.dictionaryMulti[a],pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:522},width:32,height:20}),1,1.5,5)
                }
                let allOptionsComplete=true
                for(let a=0,la=this.optionManagers.length;a<la;a++){
                    if(!this.optionManagers[a].complete){
                        allOptionsComplete=false
                    }
                }
                if(allOptionsComplete&&!transition.trigger){
                    transition.trigger=true
                    if(this.altPhase){
                        this.altPhase=false
                        transition.scene='battle'
                    }else{
                        transition.scene='map'
                    }
                }
            break
            case 'shop':
                this.purchaseManager.update()
                this.overlayManager.update()
                this.itemManager.update(stage.scene)
                for(let a=0,la=this.anim.deck.length;a<la;a++){
                    /*this.anim.deck[a]=smoothAnim(this.anim.deck[a],pointInsideBox({position:inputs.rel},{position:{x:152+a*(this.layer.width-304),y:580},width:32,height:20}),1,1.5,5)
                    this.anim.dictionaryMulti[a]=smoothAnim(this.anim.dictionaryMulti[a],pointInsideBox({position:inputs.rel},{position:{x:110+a*(this.layer.width-220),y:580},width:32,height:20}),1,1.5,5)
                    this.anim.sell[a]=smoothAnim(this.anim.sell[a],pointInsideBox({position:inputs.rel},{position:{x:68+a*(this.layer.width-136),y:580},width:32,height:20}),1,1.5,5)
                    this.anim.food[a]=smoothAnim(this.anim.food[a],pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:580},width:32,height:20})&&!this.overlayManager.anyActive,1,1.5,5)
                    this.anim.reroll[a]=smoothAnim(this.anim.reroll[a],pointInsideBox({position:inputs.rel},{position:{x:194+a*(this.layer.width-388),y:630-this.anim.rerollActive[a]*50},width:32,height:20})&&!this.overlayManager.anyActive,1,1.5,5)*/
                    this.anim.deck[a]=smoothAnim(this.anim.deck[a],pointInsideBox({position:inputs.rel},{position:{x:110+a*(this.layer.width-304),y:580},width:32,height:20}),1,1.5,5)
                    this.anim.dictionaryMulti[a]=smoothAnim(this.anim.dictionaryMulti[a],pointInsideBox({position:inputs.rel},{position:{x:68+a*(this.layer.width-220),y:580},width:32,height:20}),1,1.5,5)
                    this.anim.sell[a]=smoothAnim(this.anim.sell[a],pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-136),y:580},width:32,height:20}),1,1.5,5)
                    this.anim.reroll[a]=smoothAnim(this.anim.reroll[a],pointInsideBox({position:inputs.rel},{position:{x:152+a*(this.layer.width-388),y:630-this.anim.rerollActive[a]*50},width:32,height:20})&&!this.overlayManager.anyActive,1,1.5,5)
                    this.anim.rerollActive[a]=smoothAnim(this.anim.rerollActive[a],!this.purchaseManager.rerollActive[a]||this.relicManager.hasRelic(887,a),0,1,5)
                }
            break
            case 'victory': case 'defeat':
                this.overlayManager.update()
                for(let a=0,la=this.anim.deck.length;a<la;a++){
                    this.anim.deck[a]=smoothAnim(this.anim.deck[a],pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:494},width:32,height:20}),1,1.5,5)
                    this.anim.dictionaryMulti[a]=smoothAnim(this.anim.dictionaryMulti[a],pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:522},width:32,height:20}),1,1.5,5)
                }
                let allClosed=true
                for(let a=0,la=this.overlayManager.overlays[11].length;a<la;a++){
                    if(this.overlayManager.overlays[11][a].active){
                        allClosed=false
                    }
                }
                if(allClosed){
                    /*let endless=false
                    for(let a=0,la=this.overlayManager.overlays[11].length;a<la;a++){
                        if(this.overlayManager.overlays[11][a].endlessTrigger){
                            this.overlayManager.overlays[11][a].endlessTrigger=false
                            endless=true
                        }
                    }
                    if(!endless){
                        transition.trigger=true
                        transition.scene='title'
                        this.initialized=false
                    }*/
                    if(!transition.trigger){
                        transition.trigger=true
                        transition.scene='title'
                        this.initialized=false
                    }
                }
            break
            case 'stash':  case 'bossstash':
                this.relicManager.update(stage.scene)
                this.overlayManager.update()
                for(let a=0,la=this.anim.deck.length;a<la;a++){
                    this.anim.deck[a]=smoothAnim(this.anim.deck[a],pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:494},width:32,height:20}),1,1.5,5)
                    this.anim.dictionaryMulti[a]=smoothAnim(this.anim.dictionaryMulti[a],pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:522},width:32,height:20}),1,1.5,5)
                }
            break
            case 'pack':
                this.packManagers.forEach(packManager=>packManager.update())
                this.combatantManager.update(scene)
                this.overlayManager.update()
                let allPackComplete=true
                for(let a=0,la=this.packManagers.length;a<la;a++){
                    if(!this.packManagers[a].complete){
                        allPackComplete=false
                    }
                }
                if(allPackComplete){
                    transition.trigger=true
                    transition.scene='perk'
                }
            break
            case 'perk':
                this.perkManagers.forEach(perkManager=>perkManager.update())
                this.combatantManager.update(scene)
                this.overlayManager.update()
                let allPerkComplete=true
                for(let a=0,la=this.perkManagers.length;a<la;a++){
                    if(!this.perkManagers[a].complete){
                        allPerkComplete=false
                    }
                }
                if(allPerkComplete&&!this.overlayManager.anyActive){
                    transition.trigger=true
                    transition.scene='map'
                }
            break
            case 'event':
                this.eventManagers.forEach(eventManager=>eventManager.update())
                this.combatantManager.update(scene)
                this.overlayManager.update()
                for(let a=0,la=this.anim.deck.length;a<la;a++){
                    this.anim.deck[a]=smoothAnim(this.anim.deck[a],pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:494},width:32,height:20}),1,1.5,5)
                    this.anim.dictionaryMulti[a]=smoothAnim(this.anim.dictionaryMulti[a],pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:522},width:32,height:20}),1,1.5,5)
                }
                if(!this.overlayManager.anyActive){
                    let allEventsComplete=true
                    for(let a=0,la=this.eventManagers.length;a<la;a++){
                        if(!this.eventManagers[a].complete){
                            allEventsComplete=false
                        }
                    }
                    if(allEventsComplete){
                        transition.trigger=true
                        transition.scene='map'
                    }
                }
            break
            case 'tier':
                this.tierManager.update()
                this.overlayManager.update()
            break
        }
        if(this.initialized&&this.modded(135)&&game.timer%180==0){
            for(let a=0,la=this.players;a<la;a++){
                this.loseCurrency(1,a)
            }
        }
        this.tutorialManager.update()
    }
    onClick(scene){
        switch(scene){
            case 'title':
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-120,y:this.layer.height*0.65},width:62.5,height:62.5})){
                    transition.trigger=true
                    transition.scene='menu'
                    if(this.menu.combatant.length==2){
                        this.menu.combatant=[1]
                    }
                    if(variants.mtg){
                        this.setupMtgManaChoice(0)
                    }
                }
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2,y:this.layer.height*0.65},width:62.5,height:62.5})){
                    transition.trigger=true
                    transition.scene='menu2'
                    if(this.menu.combatant.length==1){
                        this.menu.combatant=[this.menu.combatant[0],1]
                    }
                    if(variants.mtg){
                        for(let a=0,la=this.menu.combatant.length;a<la;a++){
                            this.setupMtgManaChoice(a)
                        }
                    }
                }
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2+120,y:this.layer.height*0.65},width:62.5,height:62.5})){
                    this.loadCol()
                }
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-120,y:this.layer.height*0.85},width:62.5,height:62.5})){
                    transition.trigger=true
                    transition.scene='variants'
                }
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2,y:this.layer.height*0.85},width:62.5,height:62.5})){
                    transition.trigger=true
                    transition.scene='tutorial'
                }
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2+120,y:this.layer.height*0.85},width:62.5,height:62.5})){
                    transition.trigger=true
                    transition.scene='collection'
                    this.collectionManager.executeQuery()
                }
            break
            case 'menu':
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-80,y:this.layer.height*0.65},width:37.5,height:37.5})){
                    this.menu.combatant[0]=(this.menu.combatant[0]+constants.playerNumber-2)%constants.playerNumber+1
                    if(variants.mtg){
                        this.setupMtgManaChoice(0)
                    }
                }
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2+80,y:this.layer.height*0.65},width:37.5,height:37.5})){
                    this.menu.combatant[0]=this.menu.combatant[0]%constants.playerNumber+1
                    if(variants.mtg){
                        this.setupMtgManaChoice(0)
                    }
                }
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-80,y:this.layer.height*0.65+80},width:37.5,height:37.5})){
                    this.menu.deck[0]=(this.menu.deck[0]+types.deckmode.length-1)%types.deckmode.length
                }
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2+80,y:this.layer.height*0.65+80},width:37.5,height:37.5})){
                    this.menu.deck[0]=(this.menu.deck[0]+types.deckmode.length+1)%types.deckmode.length
                }
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2,y:this.layer.height*0.65-240},width:112.5,height:32.5})){
                    let remaining=[]
                    for(let a=0,la=constants.playerNumber;a<la;a++){
                        if(this.menu.combatant[0]!=a+1){
                            remaining.push(a+1)
                        }
                    }
                    this.menu.combatant[0]=remaining[floor(random(0,remaining.length))]
                    if(variants.mtg){
                        this.setupMtgManaChoice(0)
                    }
                }
                /*for(let a=0,la=types.ascend.length;a<la;a++){
                    if(pointInsideBox({position:inputs.rel},{position:{x:12.5+(this.layer.width-25)*(0.5+a)/la,y:102.5},width:(this.layer.width-25)/la-6.25,height:17.5})){
                        game.ascend=a
                    }
                }*/
                for(let a=0,la=types.diff.length;a<la;a++){
                    if(pointInsideBox({position:inputs.rel},{position:{x:12.5+(this.layer.width-25)*(0.5+a)/la,y:102.5},width:(this.layer.width-25)/la-6.25,height:17.5})){
                        game.diff=a
                    }
                }
                for(let a=0,la=this.menu.anim.animRate.length;a<la;a++){
                    if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-287.5+a*75,y:this.layer.height-30},width:67.5,height:27.5})){
                        game.animRate=a+1
                    }
                }
                for(let a=0,la=this.menu.anim.turnTime.length;a<la;a++){
                    if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2+62.5+a*75,y:this.layer.height-30},width:67.5,height:27.5})){
                        game.turnTime=[0,900,1800,3600][a]
                    }
                }
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2+150,y:this.layer.height*0.6},width:62.5,height:62.5})){
                    this.startGame()
                }
                if(variants.mtg){
                    if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-140,y:this.layer.height*0.5-100},width:37.5,height:37.5})){
                        this.menu.mtg.manaChoice[0]=(this.menu.mtg.manaChoice[0]+this.menu.mtg.manaBase[0].length-1)%this.menu.mtg.manaBase[0].length
                        this.menu.mtg.manaOld[0]=copyArray(this.menu.mtg.manaNew[0])
                        this.menu.mtg.manaNew[0]=copyArray(this.menu.mtg.manaBase[0][this.menu.mtg.manaChoice[0]])
                        this.menu.anim.mtg[0]=0
                    }else if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-140,y:this.layer.height*0.5+90},width:37.5,height:37.5})){
                        this.menu.mtg.manaChoice[0]=(this.menu.mtg.manaChoice[0]+this.menu.mtg.manaBase[0].length+1)%this.menu.mtg.manaBase[0].length
                        this.menu.mtg.manaOld[0]=copyArray(this.menu.mtg.manaNew[0])
                        this.menu.mtg.manaNew[0]=copyArray(this.menu.mtg.manaBase[0][this.menu.mtg.manaChoice[0]])
                        this.menu.anim.mtg[0]=0
                    }
                }
            break
            case 'menu2':
                for(let a=0,la=2;a<la;a++){
                    if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/4+this.layer.width/2*a-80,y:this.layer.height*0.65},width:37.5,height:37.5})){
                        this.menu.combatant[a]=(this.menu.combatant[a]+constants.playerNumber-2)%constants.playerNumber+1
                        if(variants.mtg){
                            this.setupMtgManaChoice(a)
                        }
                    }
                    if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/4+this.layer.width/2*a+80,y:this.layer.height*0.65},width:37.5,height:37.5})){
                        this.menu.combatant[a]=this.menu.combatant[a]%constants.playerNumber+1
                        if(variants.mtg){
                            this.setupMtgManaChoice(a)
                        }
                    }
                    if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/4+this.layer.width/2*a-80,y:this.layer.height*0.65+80},width:37.5,height:37.5})){
                        this.menu.deck[a]=(this.menu.deck[a]+types.deckmode.length-1)%types.deckmode.length
                    }
                    if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/4+this.layer.width/2*a+80,y:this.layer.height*0.65+80},width:37.5,height:37.5})){
                        this.menu.deck[a]=(this.menu.deck[a]+types.deckmode.length+1)%types.deckmode.length
                    }
                    if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/4+this.layer.width/2*a,y:this.layer.height*0.65-240},width:112.5,height:32.5})){
                        let remaining=[]
                        for(let b=0,lb=constants.playerNumber;b<lb;b++){
                            if(this.menu.combatant[a]!=b+1){
                                remaining.push(b+1)
                            }
                        }
                        this.menu.combatant[a]=remaining[floor(random(0,remaining.length))]
                        if(variants.mtg){
                            this.setupMtgManaChoice(a)
                        }
                    }
                    if(variants.mtg){
                        if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/4+140+(this.layer.width/2-280)*a,y:this.layer.height*0.5-100},width:37.5,height:37.5})){
                            this.menu.mtg.manaChoice[a]=(this.menu.mtg.manaChoice[a]+this.menu.mtg.manaBase[a].length-1)%this.menu.mtg.manaBase[a].length
                            this.menu.mtg.manaOld[a]=copyArray(this.menu.mtg.manaNew[a])
                            this.menu.mtg.manaNew[a]=copyArray(this.menu.mtg.manaBase[a][this.menu.mtg.manaChoice[a]])
                            this.menu.anim.mtg[a]=0
                        }else if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/4+140+(this.layer.width/2-280)*a,y:this.layer.height*0.5+90},width:37.5,height:37.5})){
                            this.menu.mtg.manaChoice[a]=(this.menu.mtg.manaChoice[a]+this.menu.mtg.manaBase[a].length+1)%this.menu.mtg.manaBase[a].length
                            this.menu.mtg.manaOld[a]=copyArray(this.menu.mtg.manaNew[a])
                            this.menu.mtg.manaNew[a]=copyArray(this.menu.mtg.manaBase[a][this.menu.mtg.manaChoice[a]])
                            this.menu.anim.mtg[a]=0
                        }
                    }
                }
                /*for(let a=0,la=types.ascend.length;a<la;a++){
                    if(pointInsideBox({position:inputs.rel},{position:{x:12.5+(this.layer.width-25)*(0.5+a)/la,y:102.5},width:(this.layer.width-25)/la-6.25,height:17.5})){
                        game.ascend=a
                    }
                }*/
                for(let a=0,la=types.diff.length;a<la;a++){
                    if(pointInsideBox({position:inputs.rel},{position:{x:12.5+(this.layer.width-25)*(0.5+a)/la,y:102.5},width:(this.layer.width-25)/la-6.25,height:17.5})){
                        game.diff=a
                    }
                }
                for(let a=0,la=this.menu.anim.animRate.length;a<la;a++){
                    if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-287.5+a*75,y:this.layer.height-30},width:67.5,height:27.5})){
                        game.animRate=a+1
                    }
                }
                for(let a=0,la=this.menu.anim.turnTime.length;a<la;a++){
                    if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2+62.5+a*75,y:this.layer.height-30},width:67.5,height:27.5})){
                        game.turnTime=[0,900,1800,3600][a]
                    }
                }
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2,y:this.layer.height*0.6},width:62.5,height:62.5})){
                    this.startGame()
                }
            break
            case 'variants':
                for(let a=0,la=this.menu.anim.variants.length;a<la;a++){
                    //if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-215+a%4*190,y:this.layer.height/2-125+floor(a/4)*40},width:22.5,height:22.5})){
                    //if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-325+a%5*162.5,y:this.layer.height/2-110+floor(a/5)*40},width:135,height:22.5})){
                    if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-243.75+a%4*162.5,y:this.layer.height/2-70+floor(a/4)*40},width:135,height:22.5})){
                        variants[variants.map[a]]=toggle(variants[variants.map[a]])
                    }
                }
                //if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-52.5,y:this.layer.height*0.7-5},width:62.5,height:62.5})){
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-52.5,y:this.layer.height*0.7-30},width:62.5,height:62.5})){
                    transition.trigger=true
                    transition.scene='title'
                }
                //if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2+52.5,y:this.layer.height*0.7-5},width:62.5,height:62.5})){
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2+52.5,y:this.layer.height*0.7-30},width:62.5,height:62.5})){
                    transition.trigger=true
                    transition.scene='custom'
                    variants.ultraprism=true
                }
                /*if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-300,y:this.layer.height*0.6+42.5},width:137.5,height:37.5})){
                    let keys=[floor(random(0,20)),floor(random(0,8)),floor(random(0,8)),floor(random(0,13))]
                    let subkeys=[
                        floor(random(0,20))==0,floor(random(0,20))==0,floor(random(0,20))==0,floor(random(0,20))==0,
                        keys[0]==8,keys[0]==9,keys[0]==10,keys[0]==11,
                        keys[0]==12,keys[0]==13,keys[0]==14,keys[0]==15,
                        keys[0]==16,keys[0]==17,keys[0]==18,keys[0]==19,
                        keys[1]==4,keys[1]==5,keys[1]==6,keys[1]==7,
                        keys[2]==4,keys[2]==5,keys[2]==6,keys[2]==7,
                        keys[3]==6,keys[3]==7,keys[3]==8,keys[3]==9,
                        floor(random(0,20))==0,floor(random(0,20))==0,floor(random(0,20))==0,floor(random(0,20))==0,
                        floor(random(0,20))==0,floor(random(0,20))==0,floor(random(0,20))==0,floor(random(0,20))==0,
                        false,false,false,false,
                    ]
                    for(let a=0,la=variants.map.length;a<la;a++){
                        variants[variants.map[a]]=subkeys[a]
                    }
                }*/
            break
            case 'custom':
                let prismrules=[0,constants.playerNumber+1,constants.playerNumber+2,constants.playerNumber+3,constants.playerNumber+4,constants.playerNumber+5,-1,-2,-3,-4,-5,-6,-7,-8,-9,-10]
                for(let a=0,la=40;a<la;a++){
                    //if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-215+a%4*190,y:this.layer.height/2-225+floor(a/4)*40},width:22.5,height:22.5})){
                    if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-325+a%5*162.5,y:this.layer.height/2-195+floor(a/5)*40},width:135,height:22.5})){
                        let value=a>=constants.playerNumber?prismrules[a-constants.playerNumber]:a+1
                        if(variants.prismrule.includes(value)){
                            variants.prismrule.splice(variants.prismrule.indexOf(value),1)
                        }else{
                            variants.prismrule.push(value)
                        }
                    }
                }
                //if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-105,y:this.layer.height*0.7+95},width:62.5,height:62.5})){
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-105,y:this.layer.height*0.7+45},width:62.5,height:62.5})){
                    transition.trigger=true
                    transition.scene='variants'
                }
                //if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2,y:this.layer.height*0.7+95},width:62.5,height:62.5})){
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2,y:this.layer.height*0.7+45},width:62.5,height:62.5})){
                    variants.prismrule=[]
                }
                //if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2+105,y:this.layer.height*0.7+95},width:62.5,height:62.5})){
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2+105,y:this.layer.height*0.7+45},width:62.5,height:62.5})){
                    variants.prismrule=[]
                    for(let a=-10,la=constants.playerNumber+6;a<la;a++){
                        variants.prismrule.push(a)
                    }
                }
            break
            case 'tutorial':
                for(let a=0,la=34;a<la;a++){
                    let pos=a<8?[this.layer.width/2-243.75+a%4*162.5,this.layer.height/2-200+floor(a/4)*40]:[this.layer.width/2-325+(a-8)%5*162.5+(a==33?325:0),this.layer.height/2-90+floor((a-8)/5)*40]
                    //if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2-215+a%4*190,y:this.layer.height/2-185+(a>=8?30:0)+floor(a/4)*40},width:22.5,height:22.5})){
                    if(pointInsideBox({position:inputs.rel},{position:{x:pos[0],y:pos[1]},width:135,height:22.5})){
                        this.tutorialManager.setupTutorial(a)
                    }
                }
                //if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2,y:this.layer.height*0.7+85},width:62.5,height:62.5})){
                if(pointInsideBox({position:inputs.rel},{position:{x:this.layer.width/2,y:this.layer.height*0.7+70},width:62.5,height:62.5})){
                    transition.trigger=true
                    transition.scene='title'
                }
            break
            case 'collection':
                this.collectionManager.onClick('collection')
            break
            case 'query':
                this.collectionManager.onClick('query')
            break
            case 'listQuery':
                this.collectionManager.onClick('listQuery')
            break
            case 'battle':
                if(!this.result.defeat){
                    if(pointInsideBox({position:inputs.rel},{position:{x:-34+this.anim.turn[this.turn.main]*100,y:580},width:32,height:20})){
                        this.overlayManager.overlays[24][this.turn.main].active=true
                        this.overlayManager.overlays[24][this.turn.main].activate()
                    }
                    if(variants.mtg){
                        let anyClicked=false
                        for(let a=0,la=this.players;a<la;a++){
                            for(let b=0,lb=this.energy.crystal[a].length;b<lb;b++){
                                if(dist(inputs.rel.x,inputs.rel.y,-74+this.anim.turn[a]*100,this.energy.crystal[a][b][1])<12){
                                    let temp=this.energy.crystal[a][b]
                                    this.energy.crystal[a][b][4]=!this.energy.crystal[a][b][4]
                                    this.energy.crystal[a][b][5]=!this.energy.crystal[a][b][5]
                                    for(let c=0,lc=this.energy.crystal[a].length;c<lc;c++){
                                        if(!this.energy.crystal[a][c][4]&&this.energy.crystal[a][c][5]){
                                            this.energy.crystal[a][c][5]=this.energy.crystal[a][c][4]
                                        }
                                    }
                                    this.energy.crystal[a].splice(b,1)
                                    this.energy.crystal[a].push(temp)
                                    b=lb
                                    anyClicked=true
                                }
                            }
                        }
                        if(anyClicked&&this.turn.main>=0&&this.turn.main<this.players){
                            let anyActive=false
                            for(let a=0,la=this.energy.crystal[this.turn.main].length;a<la;a++){
                                if(this.energy.crystal[this.turn.main][a][4]){
                                    anyActive=true
                                }
                            }
                            if(!anyActive){
                                this.cardManagers[this.turn.main].hand.lastMouseOver=-1
                            }
                        }
                    }
                    if(this.overlayManager.anyActive){
                        this.overlayManager.onClick(stage.scene)
                        if(this.overlayManager.anySpecificActive(0)){
                            this.itemManager.onClick('rewards')
                        }
                    }else if(this.turn.main<this.players){
                        this.cardManagers[this.turn.main].onClick(stage.scene)
                        this.combatantManager.onClick(stage.scene,[this.turn.main])
                        this.relicManager.onClick(stage.scene)
                        this.itemManager.onClick(stage.scene)
                        this.modManager.onClick()
                        if(pointInsideBox({position:inputs.rel},{position:{x:-74+this.anim.turn[this.turn.main]*100,y:494},width:32,height:20})&&!this.relicManager.hasRelic(243,this.turn.main)){
                            this.overlayManager.overlays[this.relicManager.hasRelic(129,this.turn.main)?13:1][this.turn.main].active=true
                            this.overlayManager.overlays[this.relicManager.hasRelic(129,this.turn.main)?13:1][this.turn.main].activate()
                        }else if(pointInsideBox({position:inputs.rel},{position:{x:-74+this.anim.turn[this.turn.main]*100,y:522},width:32,height:20})&&!this.relicManager.hasRelic(243,this.turn.main)){
                            this.overlayManager.overlays[2][this.turn.main].active=true
                            this.overlayManager.overlays[2][this.turn.main].activate()
                        }else if(pointInsideBox({position:inputs.rel},{position:{x:-74+this.anim.turn[this.turn.main]*100,y:550},width:32,height:20})&&!this.relicManager.hasRelic(243,this.turn.main)){
                            this.overlayManager.overlays[147][this.turn.main].active=true
                            this.overlayManager.overlays[147][this.turn.main].activate()
                        }else if(pointInsideBox({position:inputs.rel},{position:{x:-74+this.anim.turn[this.turn.main]*100,y:580},width:32,height:20})&&this.attackManager.attacks.length<=0&&this.turnManager.turns.length<=0&&this.turnManager.turnsBack.length<=0&&!(this.tutorialManager.active&&this.tutorialManager.tutorial==6)){
                            this.endTurn()
                        }else if(pointInsideBox({position:inputs.rel},{position:{x:-74+this.anim.extra[this.turn.main]*(variants.mtg?150:100),y:414},width:32,height:20})){
                            this.cardManagers[this.turn.main].hand.cancel()
                        }else if(pointInsideBox({position:inputs.rel},{position:{x:106,y:680-this.anim.turn[this.turn.main]*100},width:32,height:20})&&variants.cyclicDraw){
                            this.cardManagers[this.turn.main].dropFirst()
                        }else if(pointInsideBox({position:inputs.rel},{position:{x:106,y:680-this.anim.turn[this.turn.main]*100},width:32,height:20})&&variants.blackjack&&this.cardManagers[this.turn.main].drops<this.cardManagers[this.turn.main].baseDrops){
                            this.cardManagers[this.turn.main].allEffect(2,40)
                            this.cardManagers[this.turn.main].draw(1)
                            this.cardManagers[this.turn.main].drops+=floor(random(1,7))
                            if(this.cardManagers[this.turn.main].drops==this.cardManagers[this.turn.main].baseDrops){
                                this.cardManagers[this.turn.main].draw(3,5)
                            }else if(this.cardManagers[this.turn.main].drops>this.cardManagers[this.turn.main].baseDrops){
                                this.cardManagers[this.turn.main].allEffect(2,41)
                            }
                        }
                    }
                }
            break
            case 'map':
                if(this.overlayManager.anyActive){
                    this.overlayManager.onClick()
                }else{
                    this.nodeManager.onClick()
                    this.relicManager.onClick(stage.scene)
                    this.itemManager.onClick(stage.scene)
                    this.modManager.onClick()
                }
                for(let a=0,la=this.cardManagers.length;a<la;a++){
                    if(pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:494},width:32,height:20})){
                        this.overlayManager.overlays[4][a].active=true
                        this.overlayManager.overlays[4][a].activate()
                    }else if(pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:522},width:32,height:20})){
                        this.overlayManager.overlays[24][a].active=true
                        this.overlayManager.overlays[24][a].activate()
                    }
                }
            break
            case 'rest':
                for(let a=0,la=this.cardManagers.length;a<la;a++){
                    if(pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:494},width:32,height:20})&&
                        !this.overlayManager.anySpecificActive(5)&&!this.overlayManager.anySpecificActive(6)&&!this.overlayManager.anySpecificActive(12)&&!this.overlayManager.anySpecificActive(62)
                    ){
                        this.overlayManager.overlays[4][a].active=true
                        this.overlayManager.overlays[4][a].activate()
                    }else if(pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:522},width:32,height:20})){
                        this.overlayManager.overlays[24][a].active=true
                        this.overlayManager.overlays[24][a].activate()
                    }
                }
                if(this.overlayManager.anyActive){
                    this.overlayManager.onClick()
                }else{
                    this.optionManagers.forEach(optionManager=>optionManager.onClick())
                }
            break
            case 'shop':
                if(this.overlayManager.anyActive){
                    this.overlayManager.onClick()
                }else{
                    this.itemManager.onClick(stage.scene)
                    this.purchaseManager.onClick()
                    for(let a=0,la=this.cardManagers.length;a<la;a++){
                        /*if(pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:580},width:32,height:20})){
                            this.overlayManager.overlays[27][a].active=true
                            this.overlayManager.overlays[27][a].activate()
                        }else if(pointInsideBox({position:inputs.rel},{position:{x:194+a*(this.layer.width-388),y:630-50*this.anim.rerollActive[a]},width:32,height:20})&&this.relicManager.hasRelic(191,a)&&!this.purchaseManager.rerollActive[a]&&this.currency.money[a]>=50-(this.relicManager.hasRelic(187,a)?200:0)){*/
                        if(pointInsideBox({position:inputs.rel},{position:{x:152+a*(this.layer.width-388),y:630-50*this.anim.rerollActive[a]},width:32,height:20})&&(this.relicManager.hasRelic(191,a)&&!this.purchaseManager.rerollActive[a]||this.relicManager.hasRelic(887,a))&&this.currency.money[a]>=50-(this.relicManager.hasRelic(187,a)?200:0)){
                            this.purchaseManager.reroll()
                            this.purchaseManager.rerollActive[a]=true
                            this.currency.money[a]-=50
                        }
                    }
                }
                for(let a=0,la=this.cardManagers.length;a<la;a++){
                    //if(pointInsideBox({position:inputs.rel},{position:{x:152+a*(this.layer.width-304),y:580},width:32,height:20})&&
                    if(pointInsideBox({position:inputs.rel},{position:{x:110+a*(this.layer.width-304),y:580},width:32,height:20})&&
                        !this.overlayManager.anyNotSpecificActive(3)
                    ){
                        this.overlayManager.overlays[4][a].active=true
                        this.overlayManager.overlays[4][a].activate()
                    //}else if(pointInsideBox({position:inputs.rel},{position:{x:110+a*(this.layer.width-220),y:580},width:32,height:20})){
                    }else if(pointInsideBox({position:inputs.rel},{position:{x:68+a*(this.layer.width-220),y:580},width:32,height:20})){
                        this.overlayManager.overlays[24][a].active=true
                        this.overlayManager.overlays[24][a].activate()
                    //}else if(pointInsideBox({position:inputs.rel},{position:{x:68+a*(this.layer.width-136),y:580},width:32,height:20})){
                    }else if(pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-136),y:580},width:32,height:20})){
                        this.overlayManager.overlays[16][a].active=true
                        this.overlayManager.overlays[16][a].activate()
                    }
                }
            break
            case 'victory': case 'defeat':
                if(this.overlayManager.anyActive){
                    this.overlayManager.onClick()
                }
                for(let a=0,la=this.cardManagers.length;a<la;a++){
                    if(pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:494},width:32,height:20})){
                        this.overlayManager.overlays[4][a].active=true
                        this.overlayManager.overlays[4][a].activate()
                    }else if(pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:522},width:32,height:20})){
                        this.overlayManager.overlays[24][a].active=true
                        this.overlayManager.overlays[24][a].activate()
                    }
                }
            break
            case 'stash': case 'bossstash':
                for(let a=0,la=this.cardManagers.length;a<la;a++){
                    if(pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:494},width:32,height:20})&&
                        !this.overlayManager.anySpecificActive(5)&&!this.overlayManager.anySpecificActive(6)&&!this.overlayManager.anySpecificActive(12)&&!this.overlayManager.anySpecificActive(62)
                    ){
                        this.overlayManager.overlays[4][a].active=true
                        this.overlayManager.overlays[4][a].activate()
                    }else if(pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:522},width:32,height:20})){
                        this.overlayManager.overlays[24][a].active=true
                        this.overlayManager.overlays[24][a].activate()
                    }
                }
                if(this.overlayManager.anyActive){
                    this.overlayManager.onClick()
                }else{
                    this.relicManager.onClick(stage.scene)
                }
            break
            case 'pack':
                if(this.overlayManager.anyActive){
                    this.overlayManager.onClick()
                }else{
                    this.packManagers.forEach(packManager=>packManager.onClick())
                }
            break
            case 'perk':
                if(this.overlayManager.anyActive){
                    this.overlayManager.onClick()
                }else{
                    this.perkManagers.forEach(perkManager=>perkManager.onClick())
                }
            break
            case 'event':
                if(this.overlayManager.anyActive){
                    this.overlayManager.onClick()
                }else{
                    this.eventManagers.forEach(eventManager=>eventManager.onClick())
                }
                for(let a=0,la=this.cardManagers.length;a<la;a++){
                    if(pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:494},width:32,height:20})&&
                        !this.overlayManager.anySpecificActive(6)&&!this.overlayManager.anySpecificActive(17)
                    ){
                        this.overlayManager.overlays[4][a].active=true
                        this.overlayManager.overlays[4][a].activate()
                    }else if(pointInsideBox({position:inputs.rel},{position:{x:26+a*(this.layer.width-52),y:522},width:32,height:20})){
                        this.overlayManager.overlays[24][a].active=true
                        this.overlayManager.overlays[24][a].activate()
                    }
                }
            break
            case 'tier':
                if(this.overlayManager.anyActive){
                    this.overlayManager.onClick()
                }else{
                    this.tierManager.onClick()
                }
            break
        }
        this.tutorialManager.onClick()
    }
    onDrag(scene){
        switch(scene){
            case 'graphic':
                this.graphics.combatants[0][0][0].anim.direction+=inputs.rel.x-inputs.prevRel.x
            break
        }
    }
    onKey(scene,key,code){
        let disabled=false
        switch(scene){
            case 'title':
                if(code==ENTER||code==ESCAPE||key=='1'){
                    transition.trigger=true
                    transition.scene='menu'
                    if(this.menu.combatant.length==2){
                        this.menu.combatant=[1]
                    }
                    if(variants.mtg){
                        this.setupMtgManaChoice(0)
                    }
                }
                if(key=='2'){
                    transition.trigger=true
                    transition.scene='menu2'
                    if(this.menu.combatant.length==1){
                        this.menu.combatant=[this.menu.combatant[0],1]
                    }
                    if(variants.mtg){
                        for(let a=0,la=this.menu.combatant.length;a<la;a++){
                            this.setupMtgManaChoice(a)
                        }
                    }
                }
                if(key=='3'){
                    this.loadCol()
                }
                if(key=='4'){
                    transition.trigger=true
                    transition.scene='variants'
                }
                if(key=='5'){
                    transition.trigger=true
                    transition.scene='tutorial'
                }
                if(key=='6'){
                    transition.trigger=true
                    transition.scene='collection'
                    this.collectionManager.executeQuery()
                }
            break
            case 'menu':
                if(code==ENTER||code==ESCAPE||key=='1'&&game.animRate==1){
                    this.startGame()
                }
                if(code==LEFT_ARROW){
                    if(keyIsDown(SHIFT)){
                        this.menu.combatant[0]=(this.menu.combatant[0]+constants.playerNumber-6)%constants.playerNumber+1
                    }else{
                        this.menu.combatant[0]=(this.menu.combatant[0]+constants.playerNumber-2)%constants.playerNumber+1
                    }
                    if(variants.mtg){
                        this.setupMtgManaChoice(0)
                    }
                }
                if(code==RIGHT_ARROW){
                    if(keyIsDown(SHIFT)){
                        this.menu.combatant[0]=(this.menu.combatant[0]+4)%constants.playerNumber+1
                    }else{
                        this.menu.combatant[0]=this.menu.combatant[0]%constants.playerNumber+1
                    }
                    if(variants.mtg){
                        this.setupMtgManaChoice(0)
                    }
                }
                for(let a=0,la=constants.playerNumber;a<la;a++){
                    if(key.toLowerCase()==`abcdefghijklmnopqrstuvwxyz`[a]){
                        this.menu.combatant[0]=a+1
                        if(variants.mtg){
                            this.setupMtgManaChoice(0)
                        }
                    }
                }
                if(key=='['||key=='{'){
                    this.menu.deck[0]=(this.menu.deck[0]+types.deckmode.length-1)%types.deckmode.length
                }
                if(key==']'||key=='}'){
                    this.menu.deck[0]=(this.menu.deck[0]+types.deckmode.length+1)%types.deckmode.length
                }
                if(key=='\\'||key=='|'){
                    let remaining=[]
                    for(let a=0,la=constants.playerNumber;a<la;a++){
                        if(this.menu.combatant[0]!=a+1){
                            remaining.push(a+1)
                        }
                    }
                    this.menu.combatant[0]=remaining[floor(random(0,remaining.length))]
                    if(variants.mtg){
                        this.setupMtgManaChoice(0)
                    }
                }
                /*if(code==UP_ARROW&&game.ascend<types.ascend.length-1){
                    if(inputs.lastKey[1]==`Shift`){
                        game.ascend=types.ascend.length-1
                    }else{
                        game.ascend++
                    }
                }else if(code==DOWN_ARROW&&game.ascend>0){
                    if(inputs.lastKey[1]==`Shift`){
                        game.ascend=0
                    }else{
                        game.ascend--
                    }
                }*/
                if(code==UP_ARROW&&game.diff<types.diff.length-1){
                    //if(inputs.lastKey[1]==`Shift`){
                    if(keyIsDown(SHIFT)){
                        game.diff=types.diff.length-1
                    }else{
                        game.diff++
                    }
                }else if(code==DOWN_ARROW&&game.diff>0){
                    //if(inputs.lastKey[1]==`Shift`){
                    if(keyIsDown(SHIFT)){
                        game.diff=0
                    }else{
                        game.diff--
                    }
                }
                for(let a=0,la=this.menu.anim.animRate.length;a<la;a++){
                    if(a+1==int(key)){
                        game.animRate=a+1
                    }
                }
                for(let a=0,la=this.menu.anim.turnTime.length;a<la;a++){
                    if(a+5==int(key)){
                        game.turnTime=[0,900,1800,3600][a]
                    }
                }
            break
            case 'menu2':
                for(let a=0,la=2;a<la;a++){
                    //if(code==LEFT_ARROW&&(a==0&&inputs.lastKey[1]!=`Shift`||a==1&&inputs.lastKey[1]==`Shift`)){
                    if(code==LEFT_ARROW&&(a==0&&!keyIsDown(SHIFT)||a==1&&keyIsDown(SHIFT))){
                        this.menu.combatant[a]=(this.menu.combatant[a]+constants.playerNumber-2)%constants.playerNumber+1
                        if(variants.mtg){
                            this.setupMtgManaChoice(a)
                        }
                    }
                    //if(code==RIGHT_ARROW&&(a==0&&inputs.lastKey[1]!=`Shift`||a==1&&inputs.lastKey[1]==`Shift`)){
                    if(code==RIGHT_ARROW&&(a==0&&!keyIsDown(SHIFT)||a==1&&keyIsDown(SHIFT))){
                        this.menu.combatant[a]=this.menu.combatant[a]%constants.playerNumber+1
                        if(variants.mtg){
                            this.setupMtgManaChoice(a)
                        }
                    }
                    for(let b=0,lb=constants.playerNumber;b<lb;b++){
                        if(key==[`abcdefghijklmnopqrstuvwxyz`,`ABCDEFGHIJKLMNOPQRSTUVWXYZ`][a][b]){
                            this.menu.combatant[a]=b+1
                            if(variants.mtg){
                                this.setupMtgManaChoice(0)
                            }
                        }
                    }
                    if(key=='['&&a==0||key=='{'&&a==1){
                        this.menu.deck[a]=(this.menu.deck[a]+types.deckmode.length-1)%types.deckmode.length
                    }
                    if(key==']'&&a==0||key=='}'&&a==1){
                        this.menu.deck[a]=(this.menu.deck[a]+types.deckmode.length+1)%types.deckmode.length
                    }
                    if(key=='\\'&&a==0||key=='|'&&a==1){
                        let remaining=[]
                        for(let b=0,lb=constants.playerNumber;b<lb;b++){
                            if(this.menu.combatant[a]!=b+1){
                                remaining.push(b+1)
                            }
                        }
                        this.menu.combatant[a]=remaining[floor(random(0,remaining.length))]
                        if(variants.mtg){
                            this.setupMtgManaChoice(a)
                        }
                    }
                }
                /*if(code==UP_ARROW&&game.ascend<types.ascend.length-1){
                    if(inputs.lastKey[1]==`Shift`){
                        game.ascend=types.ascend.length-1
                    }else{
                        game.ascend++
                    }
                }else if(code==DOWN_ARROW&&game.ascend>0){
                    if(inputs.lastKey[1]==`Shift`){
                        game.ascend=0
                    }else{
                        game.ascend--
                    }
                }*/
                if(code==UP_ARROW&&game.diff<types.diff.length-1){
                    //if(inputs.lastKey[1]==`Shift`){
                    if(keyIsDown(SHIFT)){
                        game.diff=types.diff.length-1
                    }else{
                        game.diff++
                    }
                }else if(code==DOWN_ARROW&&game.diff>0){
                    //if(inputs.lastKey[1]==`Shift`){
                    if(keyIsDown(SHIFT)){
                        game.diff=0
                    }else{
                        game.diff--
                    }
                }
                for(let a=0,la=this.menu.anim.animRate.length;a<la;a++){
                    if(a+1==int(key)){
                        game.animRate=a+1
                    }
                }
                for(let a=0,la=this.menu.anim.turnTime.length;a<la;a++){
                    if(a+5==int(key)){
                        game.turnTime=[0,900,1800,3600][a]
                    }
                }
                if(code==ENTER||code==ESCAPE){
                    this.startGame()
                }
            break
            case 'variants':
                //if(key==' '&&int(inputs.lastKey[0])>=1&&int(inputs.lastKey[0])<=4&&int(inputs.lastKey[1])>=1&&int(inputs.lastKey[1])<=5){
                if(key==' '&&int(inputs.lastKey[0])>=1&&int(inputs.lastKey[0])<=3&&int(inputs.lastKey[1])>=1&&int(inputs.lastKey[1])<=4){
                    //let index=(int(inputs.lastKey[0])+9)%10*5+int(inputs.lastKey[1])-1
                    let index=(int(inputs.lastKey[0])+9)%10*4+int(inputs.lastKey[1])-1
                    variants[variants.map[index]]=toggle(variants[variants.map[index]])
                }
                if(code==ENTER||code==ESCAPE){
                    transition.trigger=true
                    transition.scene='title'
                }
                if(key=='C'){
                    transition.trigger=true
                    transition.scene='custom'
                    variants.ultraprism=true
                }
                /*if(key=='R'){
                    let keys=[floor(random(0,20)),floor(random(0,8)),floor(random(0,8)),floor(random(0,10))]
                    let subkeys=[
                        floor(random(0,20))==0,floor(random(0,20))==0,floor(random(0,20))==0,floor(random(0,20))==0,
                        keys[0]==8,keys[0]==9,keys[0]==10,keys[0]==11,
                        keys[0]==12,keys[0]==13,keys[0]==14,keys[0]==15,
                        keys[0]==16,keys[0]==17,keys[0]==18,keys[0]==19,
                        keys[1]==4,keys[1]==5,keys[1]==6,keys[1]==7,
                        keys[2]==4,keys[2]==5,keys[2]==6,keys[2]==7,
                        keys[3]==6,keys[3]==7,keys[3]==8,keys[3]==9,
                        floor(random(0,20))==0,floor(random(0,20))==0,floor(random(0,20))==0,floor(random(0,20))==0,
                        floor(random(0,20))==0,floor(random(0,20))==0,floor(random(0,20))==0,floor(random(0,20))==0,
                        false,false,false,false,
                    ]
                    for(let a=0,la=variants.map.length;a<la;a++){
                        variants[variants.map[a]]=subkeys[a]
                    }
                }*/
            break
            case 'custom':
                let prismrules=[0,constants.playerNumber+1,constants.playerNumber+2,constants.playerNumber+3,constants.playerNumber+4,constants.playerNumber+5,-1,-2,-3,-4,-5,-6,-7,-8,-9,-10]
                if(key==' '&&int(inputs.lastKey[0])>=0&&int(inputs.lastKey[0])<=9&&int(inputs.lastKey[1])>=1&&int(inputs.lastKey[1])<=5){
                    let index=(int(inputs.lastKey[0])+9)%10*4+int(inputs.lastKey[1])-1
                    let value=index>=constants.playerNumber?prismrules[index-constants.playerNumber]:index+1
                    if(variants.prismrule.includes(value)){
                        variants.prismrule.splice(variants.prismrule.indexOf(value),1)
                    }else{
                        variants.prismrule.push(value)
                    }
                }
                if(code==ENTER||code==ESCAPE){
                    transition.trigger=true
                    transition.scene='variants'
                }
                if(code==BACKSPACE){
                    variants.prismrule=[]
                }
            break
            case 'tutorial':
                /*if(key==' '&&int(inputs.lastKey[0])>=1&&int(inputs.lastKey[0])<=8&&int(inputs.lastKey[1])>=1&&int(inputs.lastKey[1])<=4){
                    let index=(int(inputs.lastKey[0])+9)%10*4+int(inputs.lastKey[1])-1
                    this.tutorialManager.setupTutorial(index)
                }*/
                if(int(key)>0&&int(key)<=8){
                    this.tutorialManager.setupTutorial(int(key)-1)
                }
                for(let a=0,la=constants.playerNumber;a<la;a++){
                    if(key==`abcdefghijklmnopqrstuvwxyz`[a]||key==`ABCDEFGHIJKLMNOPQRSTUVWXYZ`[a]){
                        this.tutorialManager.setupTutorial(8+a)
                    }
                }
                if(code==ENTER||code==ESCAPE){
                    transition.trigger=true
                    transition.scene='title'
                }
            break
            case 'collection':
                this.collectionManager.onKey('collection',key,code)
            break
            case 'query':
                this.collectionManager.onKey('query',key,code)
            break
            case 'listQuery':
                this.collectionManager.onKey('listQuery',key,code)
            break
            case 'battle':
                if(!this.result.defeat){
                    this.itemManager.onKey(stage.scene,key,code)
                    if(variants.mtg&&this.turn.main>=0&&this.turn.main<this.players){
                        let positions=[]
                        for(let a=0,la=this.energy.crystal[this.turn.main].length;a<la;a++){
                            positions.push(this.energy.crystal[this.turn.main][a][1])
                        }
                        positions=sortNumbers(positions)
                        for(let a=0,la=this.energy.crystal[this.turn.main].length;a<la;a++){
                            let index=positions.length-1-positions.indexOf(this.energy.crystal[this.turn.main][a][1])
                            if(key==inputs.above[index]){
                                let temp=this.energy.crystal[this.turn.main][a]
                                this.energy.crystal[this.turn.main][a][4]=!this.energy.crystal[this.turn.main][a][4]
                                this.energy.crystal[this.turn.main][a][5]=this.energy.crystal[this.turn.main][a][4]
                                for(let b=0,lb=this.energy.crystal[this.turn.main].length;b<lb;b++){
                                    if(!this.energy.crystal[this.turn.main][b][4]&&this.energy.crystal[this.turn.main][b][5]){
                                        this.energy.crystal[this.turn.main][b][5]=this.energy.crystal[this.turn.main][b][4]
                                    }
                                }
                                this.energy.crystal[this.turn.main].splice(a,1)
                                this.energy.crystal[this.turn.main].push(temp)
                                a=la
                            }
                        }
                    }
                    if(this.overlayManager.anyActive){
                        let overlay=this.relicManager.hasRelic(129,this.turn.main)?13:1
                        if((key=='r'||key=='R')&&!this.relicManager.hasRelic(243,this.turn.main)&&this.overlayManager.overlays[overlay][this.turn.main].active){
                            this.overlayManager.overlays[overlay][this.turn.main].active=false
                        }else if((key=='d'||key=='D')&&!this.relicManager.hasRelic(243,this.turn.main)&&this.overlayManager.overlays[2][this.turn.main].active){
                            this.overlayManager.overlays[2][this.turn.main].active=false
                        }else if((key=='e'||key=='E')&&!this.relicManager.hasRelic(243,this.turn.main)&&this.overlayManager.overlays[147][this.turn.main].active){
                            this.overlayManager.overlays[147][this.turn.main].active=false
                        }/*else if((key=='s'||key=='S')&&this.overlayManager.overlays[24][this.turn.main].active){
                            this.overlayManager.overlays[24][this.turn.main].active=false
                        }*/else{
                            this.overlayManager.onKey(key,code)
                        }
                    }else if(this.turn.main<this.players){
                        this.cardManagers[this.turn.main].onKey(stage.scene,key,code)
                        this.relicManager.onKey(stage.scene,key,code)
                        this.modManager.onKey(key,code)
                        if((key=='r'||key=='R')&&!this.relicManager.hasRelic(243,this.turn.main)){
                            let overlay=this.relicManager.hasRelic(129,this.turn.main)?13:1
                            this.overlayManager.overlays[overlay][this.turn.main].active=true
                            this.overlayManager.overlays[overlay][this.turn.main].activate()
                        }else if((key=='d'||key=='D')&&!this.relicManager.hasRelic(243,this.turn.main)){
                            this.overlayManager.overlays[2][this.turn.main].active=true
                            this.overlayManager.overlays[2][this.turn.main].activate()
                        }else if((key=='e'||key=='E')&&!this.relicManager.hasRelic(243,this.turn.main)){
                            this.overlayManager.overlays[147][this.turn.main].active=true
                            this.overlayManager.overlays[147][this.turn.main].activate()
                        }else if(key=='s'||key=='S'){
                            this.overlayManager.overlays[24][this.turn.main].active=true
                            this.overlayManager.overlays[24][this.turn.main].activate()
                        }else if(code==ENTER||code==ESCAPE&&this.attackManager.attacks.length<=0&&this.turnManager.turns.length<=0&&this.turnManager.turns.length<=0&&this.turnManager.turnsBack.length<=0&&!(this.tutorialManager.active&&this.tutorialManager.tutorial==6)){
                            this.endTurn()
                        }else if(key=='.'&&variants.cyclicDraw){
                            this.cardManagers[this.turn.main].dropFirst()
                        }else if(key=='.'&&variants.blackjack&&this.cardManagers[this.turn.main].drops<this.cardManagers[this.turn.main].baseDrops){
                            this.cardManagers[this.turn.main].allEffect(2,40)
                            this.cardManagers[this.turn.main].draw(1)
                            this.cardManagers[this.turn.main].drops+=floor(random(1,7))
                            if(this.cardManagers[this.turn.main].drops==this.cardManagers[this.turn.main].baseDrops){
                                this.cardManagers[this.turn.main].draw(3,5)
                            }else if(this.cardManagers[this.turn.main].drops>this.cardManagers[this.turn.main].baseDrops){
                                this.cardManagers[this.turn.main].allEffect(2,41)
                            }
                        }
                    }
                    if(game.dev){
                        switch(key){
                            case 'Q':
                                quickAdd('Telefrag')
                            break
                            case 'W':
                                save(graphics.main)
                            break
                            case 'E':
                                this.cardManagers[this.turn.main].allEffect(2,1)
                            break
                            case 'A':
                                if(variants.mtg){
                                    this.addSpecificEnergy(5,this.turn.main,6)
                                }else{
                                    this.setEnergy(99,this.turn.main)
                                }
                            break
                            case 'Z':
                                this.endTurn()
                            break
                            case 'X':
                                massacre(this.players)
                            break
                            case 'C':
                                this.cardManagers[this.turn.main].hand.allEffect(2)
                            break
                            case 'V':
                                this.combatantManager.combatants[this.turn.main].setMaxHP(9999)
                            break
                        }
                    }
                }
            break
            case 'map':
                if(!this.overlayManager.anySpecificActive(24)&&!this.overlayManager.anySpecificActive(169)){
                    for(let a=0,la=this.cardManagers.length;a<la;a++){
                        if((key=='d'||key=='D')&&this.players==1||key=='d'&&a==0&&this.players==2||key=='D'&&a==1&&this.players==2){
                            if(this.overlayManager.overlays[4][a].active){
                                this.overlayManager.overlays[4][a].active=false
                                disabled=true
                            }else if(!this.overlayManager.anyActive){
                                this.overlayManager.overlays[4][a].active=true
                                this.overlayManager.overlays[4][a].activate()
                                disabled=true
                            }
                        }else if((key=='s'||key=='S')&&this.players==1||key=='s'&&a==0&&this.players==2||key=='S'&&a==1&&this.players==2){
                            if(this.overlayManager.overlays[24][a].active){
                                this.overlayManager.overlays[24][a].active=false
                                disabled=true
                            }else if(!this.overlayManager.anyActive){
                                this.overlayManager.overlays[24][a].active=true
                                this.overlayManager.overlays[24][a].activate()
                                disabled=true
                            }
                        }
                    }
                }
                if(!disabled){
                    if(this.overlayManager.anyActive){
                        this.overlayManager.onKey(key,code)
                    }else{
                        this.nodeManager.onKey(key,code)
                        this.relicManager.onKey(stage.scene,key,code)
                        this.itemManager.onKey(stage.scene,key,code)
                        this.modManager.onKey(key,code)
                    }
                }
            break
            case 'rest':
                if(!this.overlayManager.anySpecificActive(24)&&!this.overlayManager.anySpecificActive(169)){
                    for(let a=0,la=this.cardManagers.length;a<la;a++){
                        if(((key=='d'||key=='D')&&this.players==1||key=='d'&&a==0&&this.players==2||key=='D'&&a==1&&this.players==2)&&
                            !this.overlayManager.anySpecificActive(5)&&!this.overlayManager.anySpecificActive(6)&&!this.overlayManager.anySpecificActive(12)&&!this.overlayManager.anySpecificActive(62)
                        ){
                            if(this.overlayManager.overlays[4][a].active){
                                this.overlayManager.overlays[4][a].active=false
                                disabled=true
                            }else if(!this.overlayManager.anyActive){
                                this.overlayManager.overlays[4][a].active=true
                                this.overlayManager.overlays[4][a].activate()
                                disabled=true
                            }
                        }else if((key=='s'||key=='S')&&this.players==1||key=='s'&&a==0&&this.players==2||key=='S'&&a==1&&this.players==2){
                            if(this.overlayManager.overlays[24][a].active){
                                this.overlayManager.overlays[24][a].active=false
                            }else if(!this.overlayManager.anyActive){
                                this.overlayManager.overlays[24][a].active=true
                                this.overlayManager.overlays[24][a].activate()
                                disabled=true
                            }
                        }
                    }
                }
                if(!disabled){
                    if(this.overlayManager.anyActive){
                        this.overlayManager.onKey(key,code)
                    }else{
                        for(let a=0,la=this.optionManagers.length;a<la;a++){
                            if(!this.optionManagers[a].complete){
                                this.optionManagers[a].onKey(key,code)
                                break
                            }
                        }
                    }
                }
            break
            case 'shop':
                if(!this.overlayManager.anySpecificActive(24)&&!this.overlayManager.anySpecificActive(169)){
                    for(let a=0,la=this.cardManagers.length;a<la;a++){
                        /*if((key=='f'||key=='F')&&this.players==1||key=='f'&&a==0&&this.players==2||key=='F'&&a==1&&this.players==2){
                            if(this.overlayManager.overlays[27][a].active){
                                this.overlayManager.overlays[27][a].active=false
                                disabled=true
                            }else if(!this.overlayManager.anyActive){
                                this.overlayManager.overlays[27][a].active=true
                                this.overlayManager.overlays[27][a].activate()
                                disabled=true
                            }
                        }else */if(((key=='c'||key=='C')&&this.players==1||key=='c'&&a==0&&this.players==2||key=='C'&&a==1&&this.players==2)&&(this.relicManager.hasRelic(191,a)&&!this.purchaseManager.rerollActive[a]||this.relicManager.hasRelic(887,a))&&this.currency.money[a]>=50-(this.relicManager.hasRelic(187,a)?200:0)){
                            this.purchaseManager.reroll()
                            this.purchaseManager.rerollActive[a]=true
                            this.currency.money[a]-=50
                        }else if((key=='d'||key=='D')&&this.players==1||key=='d'&&a==0&&this.players==2||key=='D'&&a==1&&this.players==2){
                            //!this.overlayManager.anyNotSpecificActive(3)
                            if(this.overlayManager.overlays[4][a].active){
                                this.overlayManager.overlays[4][a].active=false
                                disabled=true
                            }else if(!this.overlayManager.anyActive){
                                this.overlayManager.overlays[4][a].active=true
                                this.overlayManager.overlays[4][a].activate()
                                disabled=true
                            }
                        }else if((key=='s'||key=='S')&&this.players==1||key=='s'&&a==0&&this.players==2||key=='S'&&a==1&&this.players==2){
                            if(this.overlayManager.overlays[24][a].active){
                                this.overlayManager.overlays[24][a].active=false
                                disabled=true
                            }else if(!this.overlayManager.anyActive){
                                this.overlayManager.overlays[24][a].active=true
                                this.overlayManager.overlays[24][a].activate()
                                disabled=true
                            }
                        }else if((key=='r'||key=='R')&&this.players==1||key=='r'&&a==0&&this.players==2||key=='R'&&a==1&&this.players==2){
                            if(this.overlayManager.overlays[16][a].active){
                                this.overlayManager.overlays[16][a].active=false
                                disabled=true
                            }else if(!this.overlayManager.anyActive){
                                this.overlayManager.overlays[16][a].active=true
                                this.overlayManager.overlays[16][a].activate()
                                disabled=true
                            }
                        }
                    }
                }
                if(!disabled){
                    if(this.overlayManager.anyActive){
                        this.overlayManager.onKey(key,code)
                    }else{
                        this.itemManager.onKey(stage.scene,key,code)
                        this.purchaseManager.onKey(key,code)
                    }
                }
            break
            case 'victory': case 'defeat':
                if(!this.overlayManager.anySpecificActive(24)&&!this.overlayManager.anySpecificActive(51)&&!this.overlayManager.anySpecificActive(169)){
                    for(let a=0,la=this.cardManagers.length;a<la;a++){
                        if((key=='d'||key=='D')&&this.players==1||key=='d'&&a==0&&this.players==2||key=='D'&&a==1&&this.players==2){
                            //!this.overlayManager.anyNotSpecificActive(11)
                            if(this.overlayManager.overlays[4][a].active){
                                this.overlayManager.overlays[4][a].active=false
                                disabled=true
                            }else{
                                this.overlayManager.overlays[4][a].active=true
                                this.overlayManager.overlays[4][a].activate()
                                disabled=true
                            }
                        }else if((key=='s'||key=='S')&&this.players==1||key=='s'&&a==0&&this.players==2||key=='S'&&a==1&&this.players==2){
                            if(this.overlayManager.overlays[24][a].active){
                                this.overlayManager.overlays[24][a].active=false
                                disabled=true
                            }else{
                                this.overlayManager.overlays[24][a].active=true
                                this.overlayManager.overlays[24][a].activate()
                                disabled=true
                            }
                        }
                    }
                }
                if(!disabled&&this.overlayManager.anyActive){
                    this.overlayManager.onKey(key,code)
                }
            break
            case 'stash': case 'bossstash':
                if(!this.overlayManager.anySpecificActive(24)&&!this.overlayManager.anySpecificActive(169)){
                    for(let a=0,la=this.cardManagers.length;a<la;a++){
                        if(((key=='d'||key=='D')&&this.players==1||key=='d'&&a==0&&this.players==2||key=='D'&&a==1&&this.players==2)&&
                            !this.overlayManager.anySpecificActive(5)&&!this.overlayManager.anySpecificActive(6)&&!this.overlayManager.anySpecificActive(12)&&!this.overlayManager.anySpecificActive(62)
                        ){
                            if(this.overlayManager.overlays[4][a].active){
                                this.overlayManager.overlays[4][a].active=false
                                disabled=true
                            }else if(!this.overlayManager.anyActive){
                                this.overlayManager.overlays[4][a].active=true
                                this.overlayManager.overlays[4][a].activate()
                                disabled=true
                            }
                        }else if((key=='s'||key=='S')&&this.players==1||key=='s'&&a==0&&this.players==2||key=='S'&&a==1&&this.players==2){
                            if(this.overlayManager.overlays[24][a].active){
                                this.overlayManager.overlays[24][a].active=false
                            }else if(!this.overlayManager.anyActive){
                                this.overlayManager.overlays[24][a].active=true
                                this.overlayManager.overlays[24][a].activate()
                                disabled=true
                            }
                        }
                    }
                }
                if(this.overlayManager.anyActive){
                    this.overlayManager.onKey(key,code)
                }else{
                    this.relicManager.onKey(stage.scene,key,code)
                }
            break
            case 'pack':
                if(this.overlayManager.anyActive){
                    this.overlayManager.onKey(key,code)
                }else{
                    for(let a=0,la=this.packManagers.length;a<la;a++){
                        if(!this.packManagers[a].complete){
                            this.packManagers[a].onKey(key,code)
                            break
                        }
                    }
                }
            break
            case 'perk':
                if(this.overlayManager.anyActive){
                    this.overlayManager.onKey(key,code)
                }else{
                    for(let a=0,la=this.perkManagers.length;a<la;a++){
                        if(!this.perkManagers[a].complete){
                            this.perkManagers[a].onKey(key,code)
                            break
                        }
                    }
                }
            break
            case 'event':
                //let valid=!this.overlayManager.anySpecificActive(6)&&!this.overlayManager.anySpecificActive(17)
                if(!this.overlayManager.anySpecificActive(6)&&!this.overlayManager.anySpecificActive(12)&&!this.overlayManager.anySpecificActive(24)&&!this.overlayManager.anySpecificActive(28)&&!this.overlayManager.anySpecificActive(169)){
                    for(let a=0,la=this.cardManagers.length;a<la;a++){
                        if((key=='d'||key=='D')&&this.players==1||key=='d'&&a==0&&this.players==2||key=='D'&&a==1&&this.players==2){
                            if(this.overlayManager.overlays[4][a].active){
                                this.overlayManager.overlays[4][a].active=false
                                disabled=true
                            }else{
                                this.overlayManager.overlays[4][a].active=true
                                this.overlayManager.overlays[4][a].activate()
                                disabled=true
                            }
                        }else if((key=='s'||key=='S')&&this.players==1||key=='s'&&a==0&&this.players==2||key=='S'&&a==1&&this.players==2){
                            if(this.overlayManager.overlays[24][a].active){
                                this.overlayManager.overlays[24][a].active=false
                                disabled=true
                            }else{
                                this.overlayManager.overlays[24][a].active=true
                                this.overlayManager.overlays[24][a].activate()
                                disabled=true
                            }
                        }
                    }
                }
                if(!disabled){
                    if(this.overlayManager.anyActive){
                        this.overlayManager.onKey(key,code)
                    }else{
                        for(let a=0,la=this.eventManagers.length;a<la;a++){
                            if(!this.eventManagers[a].complete){
                                this.eventManagers[a].onKey(key,code)
                                break
                            }
                        }
                    }
                }
            break
            case 'tier':
                if(this.overlayManager.anyActive){
                    this.overlayManager.onKey(key,code)
                }else{
                    this.tierManager.onKey(key,code)
                }
            break
        }
        this.tutorialManager.onKey(key,code)
    }
}