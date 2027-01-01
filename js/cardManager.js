class cardManager{
    constructor(layer,battle,player){
        this.layer=layer
        this.battle=battle
        this.player=player

        this.listing={card:[],allPlayerCard:[],allListableCard:[],coc:[],all:[],sub:[],dev:[],disband:[],mtg:[]}

        this.deck=new group(this.layer,this.battle,this.player,0)
        this.reserve=new group(this.layer,this.battle,this.player,1)
        this.hand=new group(this.layer,this.battle,this.player,2)
        this.discard=new group(this.layer,this.battle,this.player,3)
        this.drop=new group(this.layer,this.battle,this.player,4)
        this.exhaust=new group(this.layer,this.battle,this.player,5)
        this.remove=new group(this.layer,this.battle,this.player,6)
        if(variants.inventor){
            this.tech=new group(this.layer,this.battle,this.player,7)
        }

        this.drawAmount=variants.blackjack?0:(variants.lowDraw?5:6-(variants.cyclicDraw?2:0)-(variants.witch?2:0)-(variants.chooselose?1:0)-(variants.compress?1:0)-(variants.unexpected?1:0)+(variants.polar?1:0)-(variants.cardHold?1:0))
        this.drawBoost=0
        this.tempDraw={active:false,main:0,freeze:0,burn:0,free:0,allFree:false,basic:0,exhaustRandom:0,quickdrawRandom:0,class:[0,0,0,0,0,0,0,0,0,0,0,0],spec:[]}
        this.tempCostDown=0
        this.baseDrops=variants.cyclicDraw?3:0
        this.drops=0
        this.interval=0
        this.greenDiff=0
        this.spectral=0
        this.carry=[0,0,0,0,0]
        this.bufferedTurn=0
        this.pack=[]

        this.initialListing()
    }
    save(){
        let composite={
            deck:this.deck.save(),
            remove:this.remove.save(),
            drawAmount:this.drawAmount,
            baseDrops:this.baseDrops,
            carry:this.carry,
            pack:[],
        }
        this.pack.forEach(card=>composite.pack.push(card.save()))
        return composite
    }
    load(composite){
        this.deck.load(composite.deck)
        this.remove.load(composite.remove)
        this.drawAmount=composite.drawAmount
        this.baseDrops=composite.baseDrops
        this.carry=composite.carry
        this.pack=[]
        composite.pack.forEach(base=>this.pack.push(new card(
            this.layer,this.battle,base.player,base.position.x,base.position.y,
            base.type,base.level,base.color,base.id,base.cost,
            base.additionalSpec,base.name,base.list,base.effect,base.attack,
            base.target,base.spec,base.cardClass,base.limit,base.falsed,
            false,base.colorful,base.edition,base.base.cost,base.drawn,
            base.edited.cost,base.edited.costComplete,base.nonCalc,base.costDownTrigger,base.costUpTrigger
        )))
    }
    subAllList(a){
        if(types.card[a].rarity<4){
            if(types.card[a].rarity<0||types.card[a].rarity==3){
                this.listing.all[floor(random(0,3))].push(a)
            }else{
                this.listing.all[types.card[a].rarity].push(a)
            }
        }else{
            throw new Error(`${types.card[a].name} is broken`)
        }
        //if(types.card[a].rarity!=3){
        this.listing.all[3].push(a)
        //}
    }
    initialListing(){
        for(let a=0;a<constants.playerNumber+6;a++){
            this.listing.card.push([[],[],[],[]])
        }
        this.listing.allPlayerCard=[[],[],[],[]]
        this.listing.allListableCard=[[],[],[],[]]
        this.listing.coc=[[],[],[],[]]
        this.listing.all=[[],[],[],[]]
        this.listing.junk=multiplyArray([],constants.playerNumber+2)
        this.listing.sub=[]
        this.listing.ally=[]
        this.listing.dev=[]
        this.listing.disband=[]
        for(let a=0,la=types.card.length;a<la;a++){
            let cardData
            if(variants.close){
                let possible=[]
                for(let b=0,lb=types.card.length;b<lb;b++){
                    if(types.card[b].name.substr(0,4)==types.card[a].name.substr(0,4)||a==b){
                        possible.push(b)
                    }
                }
                cardData=types.card[possible[floor(random(0,possible.length))]]
            }else{
                cardData=types.card[a]
            }
            if(!(variants.quarterPool&&floor(random(0,4))!=0)){
                /*if(cardData.rarity==-10){
                    this.listing.junk[cardData.list].push(a)
                    this.listing.junk[constants.playerNumber+1].push(a)
                }*/
                if(cardData.rarity==-6){
                    this.listing.sub.push(a)
                }
                /*if(cardData.levels[0].class==9){
                    this.listing.ally.push(a)
                }*/
                if(cardData.rarity==-5&&cardData.list==-1){
                    this.listing.dev.push(a)
                }
                if(cardData.rarity==-1&&cardData.list==-8){
                    this.listing.disband.push(a)
                }
                if(cardData.rarity>=0&&cardData.list>=0&&cardData.list<=constants.playerNumber+5){
                    if(variants.prismrule.includes(cardData.list)){
                        this.subAllList(a)
                    }
                }/*else if(cardData.rarity<0&&cardData.list==constants.playerNumber+5){
                    if(variants.prismrule.includes(-1)){
                        this.subAllList(a)
                    }
                }else if(cardData.rarity==-10){
                    if(variants.prismrule.includes(-1)){
                        this.subAllList(a)
                    }
                }*/else if(cardData.rarity==-6){
                    if(variants.prismrule.includes(-1)){
                        this.subAllList(a)
                    }
                }else if(cardData.rarity==-8){
                    if(variants.prismrule.includes(-2)){
                        this.subAllList(a)
                    }
                }else if(cardData.list==-9){
                    if(variants.prismrule.includes(-3)){
                        this.subAllList(a)
                    }
                }else if(cardData.rarity==-5&&cardData.list==-1){
                    if(variants.prismrule.includes(-4)){
                        this.subAllList(a)
                    }
                }else if(cardData.rarity==-1&&cardData.list==-8||cardData.rarity==-1&&cardData.list==-10){
                    if(variants.prismrule.includes(-5)){
                        this.subAllList(a)
                    }
                }else if(cardData.rarity==-2){
                    if(variants.prismrule.includes(-6)){
                        this.subAllList(a)
                    }
                }else if(cardData.rarity==-3){
                    if(variants.prismrule.includes(-7)){
                        this.subAllList(a)
                    }
                }else{
                    if(variants.prismrule.includes(-8)){
                        this.subAllList(a)
                    }
                }
                //variants.prismrule.includes(cardData.list)&&cardData.rarity>-10||variants.prismrule.includes(-1)&&cardData.list<0||variants.prismrule.includes(-2)&&cardData.rarity==-10
                if(cardData.rarity>=0&&cardData.list>=0&&cardData.list<constants.playerNumber+6){
                    if(cardData.rarity!=3){
                        this.listing.card[cardData.list][cardData.rarity].push(a)
                    }
                    this.listing.card[cardData.list][3].push(a)
                    if(cardData.list>0&&cardData.list<=constants.playerNumber){
                        if(cardData.rarity!=3){
                            this.listing.allPlayerCard[cardData.rarity].push(a)
                        }
                        this.listing.allPlayerCard[3].push(a)
                    }
                    if(cardData.list>=0&&cardData.list<=constants.playerNumber+5){
                        if(cardData.rarity!=3){
                            this.listing.allListableCard[cardData.rarity].push(a)
                        }
                        this.listing.allListableCard[3].push(a)
                    }
                }
                if(cardData.rarity==-4&&this.battle.player.includes(2)&&this.battle.player.includes(7)){
                    if(cardData.list==27){
                        this.listing.card[2][1].push(a)
                        this.listing.card[2][3].push(a)
                        this.listing.card[7][1].push(a)
                        this.listing.card[7][3].push(a)
                    }else{
                        this.listing.card[cardData.list][1].push(a)
                        this.listing.card[cardData.list][3].push(a)
                    }
                }
            }
        }
        for(let a=0,la=constants.playerNumber;a<la;a++){
            if(variants.cyclicDraw){
                let list=['Buster','Multicard','Dropbox','Dropshell','Eye\nDropper','Dropout']
                for(let b=0,lb=list.length;b<lb;b++){
                    if(findName(list[b],types.card)>=0){
                        this.listing.card[a+1][types.card[findName(list[b],types.card)].rarity].push(findName(list[b],types.card))
                        this.listing.card[a+1][3].push(findName(list[b],types.card))
                    }
                }
            }
            if(variants.blackjack){
                let list=['Heat\nSink','Precompilation','Caustic\nWeapon','Stack\nOverflow','House\nRules','Gate','Screwdriver','Gear\nGrind','Virus','Fixed\nPayout','Token\nCannon','Hitshield']
                for(let b=0,lb=list.length;b<lb;b++){
                    if(findName(list[b],types.card)>=0){
                        this.listing.card[a+1][types.card[findName(list[b],types.card)].rarity].push(findName(list[b],types.card))
                        this.listing.card[a+1][3].push(findName(list[b],types.card))
                    }
                }
            }
        }
        let list=[]
        let colorlisting=[]
        if(variants.mtg){
            colorlisting.push(-1)
        }
        for(let a=0,la=constants.playerNumber;a<la;a++){
            colorlisting.push(a+1)
        }
        colorlisting.push(0)
        for(let a=0,la=colorlisting.length;a<la;a++){
            list=[]
            for(let b=0,lb=types.card.length;b<lb;b++){
                if(
                    (
                        variants.mtg&&types.card[b].mtg!=undefined&&types.card[b].mtg.rarity>=0||
                        !variants.mtg&&types.card[b].rarity>=0
                    )&&(
                        variants.mtg&&types.card[b].mtg!=undefined&&types.card[b].mtg.list==colorlisting[a]||
                        !variants.mtg&&types.card[b].list==colorlisting[a]
                    )
                ){
                    list.push(b)
                }
            }
            let names=[]
            for(let b=0,lb=list.length;b<lb;b++){
                if(!names.includes(types.card[list[b]].name)){
                    names.push(types.card[list[b]].name)
                }
            }
            let sorted=names.sort()
            for(let b=0,lb=sorted.length;b<lb;b++){
                for(let c=0,lc=list.length;c<lc;c++){
                    if(types.card[list[c]].name==sorted[b]){
                        this.listing.coc[variants.mtg?types.card[list[c]].mtg.rarity:types.card[list[c]].rarity].push(list[c])
                        this.listing.coc[3].push(list[c])
                        list.splice(c,1)
                        c--
                        lc--
                    }
                }
            }
        }
    }
    mtgListing(){
        this.listing.mtg=[[[],[],[],[]],[],[[],[],[],[]],[[],[],[],[]]]
        for(let a=0,la=constants.playerNumber+8;a<la;a++){
            this.listing.mtg[1].push([[],[],[],[]])
        }
        let effectiveMana=[0,0,0,0,0,0,0]
        for(let a=0,la=this.battle.energy.base[this.player].length;a<la;a++){
            effectiveMana[this.battle.energy.base[this.player][a]]++
        }
        for(let a=0,la=types.card.length;a<la;a++){
            let cardData
            if(variants.close){
                let possible=[]
                for(let b=0,lb=types.card.length;b<lb;b++){
                    if(types.card[b].name.substr(0,4)==types.card[a].name.substr(0,4)||a==b){
                        possible.push(b)
                    }
                }
                cardData=types.card[possible[floor(random(0,possible.length))]]
            }else{
                cardData=types.card[a]
            }
            if(!(variants.quarterPool&&floor(random(0,4))!=0)&&cardData.mtg!=undefined&&typeof cardData.mtg.levels[0].cost!='number'){
                if(
                    cardData.mtg.rarity>=0&&(cardData.mtg.list==this.battle.player[this.player]||cardData.mtg.list==-1)&&
                    (
                        cardData.mtg.color.length==1&&effectiveMana[cardData.mtg.color[0]]>0||
                        cardData.mtg.color.length==2&&effectiveMana[cardData.mtg.color[0]]>0&&effectiveMana[cardData.mtg.color[1]]>0||
                        cardData.mtg.color.length==3&&effectiveMana[cardData.mtg.color[0]]>0&&effectiveMana[cardData.mtg.color[1]]>0&&effectiveMana[cardData.mtg.color[2]]>0
                    )&&(
                        (
                            cardData.mtg.levels[0].spec.includes(11)||
                            cardData.mtg.levels[0].spec.includes(21)||
                            cardData.mtg.levels[0].spec.includes(35)
                        )||
                        !cardData.mtg.levels[0].spec.includes(11)&&
                        !cardData.mtg.levels[0].spec.includes(21)&&
                        !cardData.mtg.levels[0].spec.includes(35)&&
                        mtgAutoCost(effectiveMana,cardData.mtg.levels[0].cost,0,[],false)!=-1
                    )
                ){
                    this.listing.mtg[0][cardData.mtg.rarity].push(a)
                    this.listing.mtg[0][3].push(a)
                }
                if(
                    cardData.mtg.rarity>=0&&(cardData.mtg.list>=-1&&cardData.mtg.list<=constants.playerNumber+5)&&(
                        (
                            cardData.mtg.levels[0].spec.includes(11)||
                            cardData.mtg.levels[0].spec.includes(21)
                        )||
                        !cardData.mtg.levels[0].spec.includes(11)&&
                        !cardData.mtg.levels[0].spec.includes(21)&&
                        mtgAutoCost(effectiveMana,cardData.mtg.levels[0].cost,0,[],false)!=-1
                    )
                ){
                    this.listing.mtg[1][cardData.mtg.list==-1?constants.playerNumber+6:cardData.mtg.list][cardData.mtg.rarity].push(a)
                    this.listing.mtg[1][cardData.mtg.list==-1?constants.playerNumber+6:cardData.mtg.list][3].push(a)
                    if(cardData.mtg.list==-1||cardData.mtg.list>0&&cardData.mtg.list<=constants.playerNumber){
                        this.listing.mtg[1][constants.playerNumber+7][cardData.mtg.rarity].push(a)
                        this.listing.mtg[1][constants.playerNumber+7][3].push(a)
                    }
                }
                if(cardData.mtg.rarity>=0&&(cardData.mtg.list==this.battle.player[this.player]||cardData.mtg.list==-1)){
                    this.listing.mtg[2][cardData.mtg.rarity].push(a)
                    this.listing.mtg[2][3].push(a)
                }
                if(cardData.mtg.list>=-1&&cardData.mtg.list<=constants.playerNumber+5&&cardData.mtg.rarity>=0){
                    this.listing.mtg[3][cardData.mtg.rarity].push(a)
                    this.listing.mtg[3][3].push(a)
                }
            }
        }
    }
    getListing(type){
        switch(type){
            case 0:
                return variants.ultraprism?copyArrayStack(this.listing.all):variants.prism?copyArrayStack(this.listing.allPlayerCard):variants.mtg?copyArrayStack(this.listing.mtg[0]):variants.junk?quadroArray(copyArray(this.listing.junk[constants.playerNumber+1])):copyArrayStack(this.listing.card[this.battle.player[this.player]])
        }
    }
    initialDeck(){
        this.deck.initialCards(this.battle.deck[this.player],this.battle.player[this.player])
        if(variants.inventor){
            this.tech.add(findName('Techless',types.card),0,0)
        }
    }
    getList(type){
        switch(type){
            case 0: return this.deck
            case 1: return this.reserve
            case 2: return this.hand
            case 3: return this.discard
            case 4: return this.drop
            case 5: return this.exhaust
            case 6: return this.remove
        }
    }
    cardInUse(){
        return this.hand.cardInUse
    }
    send(group1,group2){
        this.getList(group1).send(this.getList(group2).cards,0,-1)
    }
    copy(group1,group2,spec){
        this.getList(group1).copy(this.getList(group2).cards,0,-1,spec)
    }
    copyAntiInnate(group1,group2,key,spec){
        this.getList(group1).copyAntiInnate(this.getList(group2).cards,0,-1,key,spec)
    }
    swap(group1,group2){
        let list=[]
        this.getList(group1).send(list,0,-1)
        this.getList(group2).send(this.getList(group1).cards,0,-1)
        this.getList(group2).cards=list
    }
    shuffle(group){
        this.getList(group).shuffle()
    }
    shuffleStart(group){
        this.getList(group).shuffleStart()
    }
    generalShuffle(){
        this.reserve.shuffle()
        this.discard.allEffectArgs(44,[6866,6867,7322,8390,8391,8392,9729,10254,10255,11583,12497])
        this.reserve.allEffectArgs(44,[6866,6867,7322,8390,8391,8392,9729,10254,10255,11583,12497])
    }
    allEffect(group,effect){
        this.getList(group).allEffect(effect)
    }
    allEffectArgs(group,effect,args){
        this.getList(group).allEffectArgs(effect,args)
    }
    randomEffect(group,effect,args){
        this.getList(group).randomEffect(effect,args)
    }
    addRandomAbstract(group,level,edition,cardList,output,filter,args){
        let list=[]
        let ticker=0
        switch(cardList){
            case 0:
                list=variants.mtg?copyArray(this.listing.mtg[0][args[ticker++]]):copyArray(this.listing.card[this.battle.player[this.player]][args[ticker++]])
            break
            case 1:
                list=variants.mtg?copyArray(this.listing.mtg[1][args[ticker++]][args[ticker++]]):copyArray(this.listing.card[args[ticker++]][args[ticker++]])
            break
            case 2:
                list=variants.mtg?copyArray((output==0||output==5||output==8?this.listing.mtg[1][constants.playerNumber+7]:this.listing.mtg[2])[args[ticker++]]):copyArray(this.listing.allPlayerCard[args[ticker++]])
            break
            case 3:
                list=copyArray(this.listing.allPlayerCard[args[ticker]])
                for(let a=0,la=3;a<la;a++){
                    list.push(...this.listing.card[this.battle.player[this.player]][args[ticker]])
                }
                ticker++
            break
            case 4:
                list=variants.mtg?copyArray(this.listing.mtg[3][args[ticker++]]):copyArray(this.listing.allListableCard[args[ticker++]])
            break
            case 5:
                list=copyArray(this.listing.sub)
            break
            case 6:
                list=copyArray(this.listing.ally)
            break
            case 7:
                list=copyArray(this.listing.all[args[ticker++]])
            break
            case 8:
                list=copyArray(this.listing.disband)
            break
            case 9:
                list=range(0,types.card.length)
            break
        }
        for(let a=0,la=filter.length;a<la;a++){
            for(let b=0,lb=list.length;b<lb;b++){
                let valid=false
                let effectiveLevel=constrain(level,0,types.card[list[b]].levels.length-1)
                switch(filter[a]){
                    case 0:
                        if(types.card[list[b]].levels[effectiveLevel].class!=args[ticker]){
                            list.splice(b,1)
                            b--
                            lb--
                        }
                    break
                    case 1:
                        if((
                                variants.mtg&&args[ticker]!=-1&&arrayPurge(types.card[list[b]].mtg.levels[effectiveLevel].cost,[-3]).length!=args[ticker]||
                                variants.mtg&&args[ticker]==-1&&!types.card[list[b]].mtg.levels[effectiveLevel].cost.includes(-3)||
                                !variants.mtg&&types.card[list[b]].levels[effectiveLevel].cost!=args[ticker]
                            )||
                            types.card[list[b]].levels[effectiveLevel].spec.includes(5)||
                            types.card[list[b]].levels[effectiveLevel].spec.includes(11)||
                            types.card[list[b]].levels[effectiveLevel].spec.includes(21)||
                            types.card[list[b]].levels[effectiveLevel].spec.includes(35)||
                            types.card[list[b]].levels[effectiveLevel].spec.includes(41)
                        ){
                            list.splice(b,1)
                            b--
                            lb--
                        }
                    break
                    case 2:
                        for(let c=0,lc=args[ticker].length;c<lc;c++){
                            if(types.card[list[b]].name.includes(args[ticker][c])){
                                valid=true
                            }
                        }
                        if(!valid){
                            list.splice(b,1)
                            b--
                            lb--
                        }
                    break
                    case 3:
                        for(let c=0,lc=args[ticker].length;c<lc;c++){
                            if(types.card[list[b]].name.substr(types.card[list[b]].name.length-args[ticker][c].length,types.card[list[b]].name.length-1)==args[ticker][c]){
                                valid=true
                            }
                        }
                        if(!valid){
                            list.splice(b,1)
                            b--
                            lb--
                        }
                    break
                    case 4:
                        if(!types.card[list[b]].levels[effectiveLevel].spec.includes(args[ticker])){
                            list.splice(b,1)
                            b--
                            lb--
                        }
                    break
                    case 5:
                        if(!args[ticker].includes(types.card[list[b]].levels[effectiveLevel].class)){
                            list.splice(b,1)
                            b--
                            lb--
                        }
                    break
                    case 6:
                        if(args[ticker].includes(types.card[list[b]].list)){
                            list.splice(b,1)
                            b--
                            lb--
                        }
                    break
                    case 7:
                        if((
                                variants.mtg&&args[ticker]!=-1&&arrayPurge(types.card[list[b]].mtg.levels[effectiveLevel].cost,[-3]).length!=args[ticker]||
                                variants.mtg&&args[ticker]==-1&&!types.card[list[b]].mtg.levels[effectiveLevel].cost.includes(-3)||
                                !variants.mtg&&types.card[list[b]].levels[effectiveLevel].cost<args[ticker]
                            )||
                            types.card[list[b]].levels[effectiveLevel].spec.includes(5)||
                            types.card[list[b]].levels[effectiveLevel].spec.includes(11)||
                            types.card[list[b]].levels[effectiveLevel].spec.includes(21)||
                            types.card[list[b]].levels[effectiveLevel].spec.includes(35)||
                            types.card[list[b]].levels[effectiveLevel].spec.includes(41)
                        ){
                            list.splice(b,1)
                            b--
                            lb--
                        }
                    break
                }
            }
            switch(filter[a]){
                case 0: case 1: case 2: case 3: case 4: case 5: case 6: case 7:
                    ticker++
                break
            }
        }
        if(list.length>0){
            let index=floor(random(0,list.length))
            let type=list[index]
            let color=types.card[type].list<0?0:types.card[type].list>=types.color.card.length?0:types.card[type].list
            switch(output){
                case 0:
                    this.getList(group).add(type,level,color,edition)
                break
                case 1:
                    this.getList(group).addAbstract(type,level,color,edition,[args[ticker++]],[])
                break
                case 2:
                    let process=[args[ticker],copyArray(args[ticker+1])]
                    ticker+=2
                    this.getList(group).addAbstract(type,level,color,edition,[process[0],4],process[1])
                break
                case 3:
                    return this.getList(group).addReturn(type,level,color,edition)
                case 4:
                    this.getList(group).addAbstract(type,level,color,edition,[args[ticker++],5],[])
                break
                case 5:
                    let card5=this.getList(group).addReturn(type,level,color,edition)
                    card5.costDown(0,[2])
                break
                case 6:
                    this.getList(group).addAbstract(type,level,color,edition,0,[5],[])
                break
                case 7:
                    this.getList(group).addAbstract(type,level,color,edition,[4],[[args[ticker]++]])
                break
                case 8:
                    let card8=this.getList(group).addReturn(type,level,color,edition)
                    card8.retain2=true
                break
            }
        }
    }
    callAmalgums(attackManager){
        let userCombatant=this.battle.combatantManager.combatants[this.battle.combatantManager.getPlayerCombatantIndex(this.player)]
        if(legalTargetCombatant(0,1,1,this.battle.combatantManager.combatants[attackManager.target[0]],userCombatant,this.battle.tileManager.tiles)){
            this.hand.callAmalgums()
            this.discard.callAmalgums()
            this.reserve.callAmalgums()
        }
    }
    draw(amount,spec=0){
        if(amount>0){
            if(!this.tempDraw.active){
                this.battle.relicManager.activate(23,[amount,this.player])
            }
            this.hand.allEffectArgs(31,[amount])
            let userCombatant=this.battle.combatantManager.combatants[this.battle.combatantManager.getPlayerCombatantIndex(this.player)]
            if(userCombatant.getStatus('No Draw')<=0){
                this.battle.stats.drawn[this.player]+=amount
                if(variants.witch){
                    for(let a=0,la=amount;a<la;a++){
                        this.hand.add(findName('Card\nSlot',types.card),0,0)
                    }
                }else{
                    let amountLeft=amount
                    let sendId=this.reserve.sendAmounts.length
                    let sent=this.reserve.send(this.hand.cards,0,amountLeft,[3,8,13,14,18,5,6,19,9,12][spec]).length
                    amountLeft=this.reserve.sendAmounts[sendId]-sent
                    if(amountLeft>0&&this.discard.cards.length>0&&!variants.cyclicDraw){
                        this.discard.send(this.reserve.cards,0,-1,2)
                        this.generalShuffle()
                        if(this.reserve.cards.length>0){
                            sendId=this.reserve.sendAmounts.length
                            sent=this.reserve.send(this.hand.cards,0,amountLeft,[3,8,13,14,18,5,6,19,9,12][spec]).length
                            amountLeft=this.reserve.sendAmounts[sendId]-sent
                        }
                    }
                    this.reserve.parseDrawEffects(this.hand)
                }
            }
        }
    }
    drawReturn(amount,spec=0){
        if(!this.tempDraw.active){
            this.battle.relicManager.activate(23,[amount,this.player])
        }
        let sent=[]
        if(amount>0){
            this.hand.allEffectArgs(31,[amount])
            let userCombatant=this.battle.combatantManager.combatants[this.battle.combatantManager.getPlayerCombatantIndex(this.player)]
            if(userCombatant.getStatus('No Draw')<=0){
                this.battle.stats.drawn[this.player]+=amount
                if(variants.witch){
                    for(let a=0,la=amount;a<la;a++){
                        this.hand.add(findName('Card\nSlot',types.card),0,0)
                    }
                }else{
                    let amountLeft=amount
                    let sendId=this.reserve.sendAmounts.length
                    let result=this.reserve.send(this.hand.cards,0,amountLeft,[3,8,13,14,18,5,6,19,9,12][spec])
                    amountLeft=this.reserve.sendAmounts[sendId]-result.length
                    for(let a=0,la=result.length;a<la;a++){
                        sent.push(result[a])
                    }
                    if(amountLeft>0&&this.discard.cards.length>0&&!variants.cyclicDraw){
                        this.discard.send(this.reserve.cards,0,-1,2)
                        this.generalShuffle()
                        if(this.reserve.cards.length>0){
                            sendId=this.reserve.sendAmounts.length
                            result=this.reserve.send(this.hand.cards,0,amountLeft,[3,8,13,14,18,5,6,19,9,12][spec])
                            amountLeft=this.reserve.sendAmounts[sendId]-result.length
                            for(let a=0,la=result.length;a<la;a++){
                                sent.push(result[a])
                            }
                        }
                    }
                    this.reserve.parseDrawEffects(this.hand)
                }
            }
        }
        return sent
    }
    drawReturnAbstract(amount,variant,output,args){
        if(!this.tempDraw.active){
            this.battle.relicManager.activate(23,[amount,this.player])
        }
        let sent=[]
        if(amount>0){
            this.hand.allEffectArgs(31,[amount])
            let userCombatant=this.battle.combatantManager.combatants[this.battle.combatantManager.getPlayerCombatantIndex(this.player)]
            if(userCombatant.getStatus('No Draw')<=0){
                this.battle.stats.drawn[this.player]+=amount
                if(variants.witch){
                    for(let a=0,la=amount;a<la;a++){
                        this.hand.add(findName('Card\nSlot',types.card),0,0)
                    }
                }else{
                    let amountLeft=amount
                    let sendId=this.reserve.sendAmounts.length
                    let result=this.reserve.sendAbstractBase(this.hand.cards,amountLeft,variant,output,args)
                    amountLeft=this.reserve.sendAmounts[sendId]-result.length
                    for(let a=0,la=result.length;a<la;a++){
                        sent.push(result[a])
                    }
                    if(amountLeft>0&&this.discard.cards.length>0&&!variants.cyclicDraw){
                        this.discard.send(this.reserve.cards,0,-1,2)
                        this.generalShuffle()
                        if(this.reserve.cards.length>0){
                            sendId=this.reserve.sendAmounts.length
                            result=this.reserve.sendAbstractBase(this.hand.cards,amountLeft,variant,output,args)
                            amountLeft=this.reserve.sendAmounts[sendId]-result.length
                            for(let a=0,la=result.length;a<la;a++){
                                sent.push(result[a])
                            }
                        }
                    }
                    this.reserve.parseDrawEffects(this.hand)
                }
            }
        }
        return sent
    }
    drawBottom(amount,spec=0){
        if(!this.tempDraw.active){
            this.battle.relicManager.activate(23,[amount,this.player])
        }
        if(amount>0){
            this.hand.allEffectArgs(31,[amount])
            this.battle.stats.drawn[this.player]+=amount
            if(variants.witch){
                for(let a=0,la=amount;a<la;a++){
                    this.hand.add(findName('Card\nSlot',types.card),0,0)
                }
            }else{
                let amountLeft=amount-this.reserve.cards.length
                let sendId=0
                let sent=0
                if(this.reserve.cards.length>0){
                    sendId=this.reserve.sendAmounts.length
                    sent=this.reserve.send(this.hand.cards,this.reserve.cards.length-min(amountLeft,this.reserve.cards.length),-1,[3,8,13,14,18,5,6,19,9,12][spec]).length
                    amountLeft=this.reserve.sendAmounts[sendId]-sent
                }
                if(amountLeft>0&&this.discard.cards.length>0&&!variants.cyclicDraw){
                    this.discard.send(this.reserve.cards,0,-1,2)
                    this.generalShuffle()
                    if(this.reserve.cards.length>0){
                        sendId=this.reserve.sendAmounts.length
                        sent=this.reserve.send(this.hand.cards,this.reserve.cards.length-min(amountLeft,this.reserve.cards.length),-1,[3,8,13,14,18,5,6,19,9,12][spec]).length
                        amountLeft=this.reserve.sendAmounts[sendId]-sent
                    }
                }
                this.reserve.parseDrawEffects(this.hand)
            }
        }
    }
    drawAbstract(amount,variant,output,args){
        if(!this.tempDraw.active){
            this.battle.relicManager.activate(23,[amount,this.player])
        }
        if(amount>0){
            this.hand.allEffectArgs(31,[amount])
            let userCombatant=this.battle.combatantManager.combatants[this.battle.combatantManager.getPlayerCombatantIndex(this.player)]
            if(userCombatant.getStatus('No Draw')<=0){
                this.battle.stats.drawn[this.player]+=amount
                if(variants.witch){
                    for(let a=0,la=amount;a<la;a++){
                        this.hand.add(findName('Card\nSlot',types.card),0,0)
                    }
                }else{
                    let amountLeft=amount
                    let sendId=0
                    let sent=0
                    if(this.reserve.cards.length>0){
                        sendId=this.reserve.sendAmounts.length
                        sent=this.reserve.sendAbstract(this.hand.cards,amountLeft,variant,output,args)
                        amountLeft=this.reserve.sendAmounts[sendId]-sent
                    }
                    if(amountLeft>0&&this.discard.cards.length>0&&!variants.cyclicDraw&&this.discard.checkAbstract(amountLeft,variant,args)){
                        this.discard.send(this.reserve.cards,0,-1,2)
                        this.generalShuffle()
                        if(this.reserve.cards.length>0){
                            sendId=this.reserve.sendAmounts.length
                            sent=this.reserve.sendAbstract(this.hand.cards,amountLeft,variant,output,args)
                            amountLeft=this.reserve.sendAmounts[sendId]-sent
                        }
                    }
                    this.reserve.parseDrawEffects(this.hand)
                }
            }
        }
    }
    drawInnate(){
        if(!this.tempDraw.active){
            this.battle.relicManager.activate(23,[amount,this.player])
        }
        let total=0
        let extra=0
        let cap=this.reserve.cards.length
        for(let a=0,la=cap;a<la;a++){
            if(this.reserve.cards[a].spec.includes(3)){
                if(variants.witch){
                    this.reserve.cards[a].spec.push(31)
                }
                switch(this.reserve.cards[a].attack){
                    case 3329:
                        extra+=this.reserve.cards[a].effect[2]
                    break
                    case 4976: case 4977: case 4978:
                        extra+=this.reserve.cards[a].effect[1]
                    break
                    case 7276:
                        extra-=this.reserve.cards[a].effect[1]
                        this.reserve.cards[a].additionalSpec.push(-3)
                    break
                    case 8687:
                        extra-=this.reserve.cards[a].effect[1]
                    break
                }
                this.reserve.slideSpecificOver(a)
                a--
                la--
                cap--
                total++
                if(total>=this.drawAmount&&variants.witch){
                    a=la
                }
            }
        }
        for(let a=0,la=total;a<la;a++){
            this.reserve.slideTop()
        }
        this.reserve.send(this.hand.cards,0,total,3)
        return total+extra
    }
    dropFirst(){
        if(this.drops>0){
            this.drops--
            if(this.hand.cards.length>0){
                this.hand.cards[0].deSize=true
                this.hand.cards[0].exhaust=true
            }
        }
    }
    allGroupEffect(effect){
        this.reserve.allEffect(effect)
        this.hand.allEffect(effect)
        this.discard.allEffect(effect)
    }
    allGroupEffectArgs(effect,args){
        this.reserve.allEffectArgs(effect,args)
        this.hand.allEffectArgs(effect,args)
        this.discard.allEffectArgs(effect,args)
    }
    trueAllGroupEffectArgs(effect,args){
        this.deck.allEffectArgs(effect,args)
        this.reserve.allEffectArgs(effect,args)
        this.hand.allEffectArgs(effect,args)
        this.discard.allEffectArgs(effect,args)
    }
    turnDraw(turn){
        this.tempDraw.active=true
        let tempDrawAmount=this.drawAmount+this.tempDraw.main
            -(this.battle.turn.total==1&&(variants.cyclicDraw||game.ascend>=21)?1:0)
            -(this.battle.turn.total==1&&this.battle.relicManager.hasRelic(731,this.player)?this.battle.relicManager.active[731][this.player+1]*4:0)
        if(turn==1){
            tempDrawAmount-=this.drawInnate()
        }
        if(variants.cyclicDraw){
            this.discard.send(this.reserve.cards,0,-1,2)
            this.generalShuffle()
        }
        if(variants.inventor){
            this.tech.copy(this.hand.cards,0,-1,2)
            this.hand.cards[this.hand.cards.length-1].position.x=1200
            this.hand.cards[this.hand.cards.length-1].position.y=500
        }
        if(variants.cardHold){
            tempDrawAmount-=this.hand.cards.length
        }
        if(turn%3==0&&this.battle.modded(67)){
            this.hand.add(findName('Onyx',types.card),0,0)
            tempDrawAmount--
        }
        if(this.battle.relicManager.hasRelic(292,this.player)){
            this.draw(this.battle.relicManager.active[292][this.player+1],5)
            tempDrawAmount-=this.battle.relicManager.active[292][this.player+1]
        }
        if(turn==1&&this.battle.modded(95)){
            this.drawAbstract(tempDrawAmount,1,0,[1])
        }else if(variants.balance){
            let classes=[1,2,1,2,3,11,4]
            for(let a=0,la=tempDrawAmount;a<la;a++){    
                this.drawAbstract(1,0,0,[classes[a%classes.length]])
            }
        }else{
            this.draw(tempDrawAmount)
        }
        if(this.battle.relicManager.hasRelic(306,a)){
            for(let a=0,la=this.battle.relicManager.active[306][a+1];a<la;a++){
                if(this.hand.cards.length-1-a>=0&&!this.hand.cards[this.hand.cards.length-1-a].spec.includes(9)){
                    this.hand.cards[this.hand.cards.length-1-a].spec.push(9)
                }
            }
        }
        if(this.tempDraw.freeze>0){
            this.draw(this.tempDraw.freeze,3)
        }
        if(this.tempDraw.burn>0){
            this.draw(this.tempDraw.burn,2)
        }
        if(this.tempDraw.free>0){
            this.draw(this.tempDraw.free,5)
        }
        if(this.tempDraw.basic>0){
            this.drawAbstract(this.tempDraw.basic,14,0,[])
        }
        if(this.tempDraw.exhaustRandom>0){
            for(let a=0,la=this.tempDraw.exhaustRandom;a<la;a++){
                this.hand.randomEffect(13,[])
            }
        }
        for(let a=0,la=this.tempDraw.class.length;a<la;a++){
            if(this.tempDraw.class[a]>0){
                this.drawAbstract(this.tempDraw.class[a],0,0,[a])
            }
        }
        for(let a=0,la=this.tempDraw.spec.length;a<la;a++){
            if(this.tempDraw.spec[a][1]>0){
                this.drawAbstract(this.tempDraw.spec[a][1],10,0,[this.tempDraw.spec[a][0]])
            }
        }
        for(let a=0,la=this.tempDraw.quickdrawRandom;a<la;a++){
            this.randomEffect(2,79,[22])
        }
        if(this.tempCostDown>0){
            for(let a=0,la=this.tempCostDown;a<la;a++){
                this.randomEffect(2,1,[1])
            }
        }
        if(this.tempDraw.allFree){
            this.allEffect(2,17)
            this.tempDraw.allFree=false
        }
        this.tempDraw.main=0
        this.tempDraw.freeze=0
        this.tempDraw.burn=0
        this.tempDraw.free=0
        this.tempDraw.basic=0
        this.tempDraw.exhaustRandom=0
        this.tempDraw.quickdrawRandom=0
        this.tempDraw.class=[0,0,0,0,0,0,0,0,0,0,0,0]
        this.tempDraw.spec=[]
        this.tempCostDown=0
        let userCombatant=this.battle.combatantManager.combatants[this.battle.combatantManager.getPlayerCombatantIndex(this.player)]
        if(userCombatant.getStatus('Random Card Cost Less Per Turn')>0){
            this.randomEffect(2,1,[userCombatant.getStatus('Random Card Cost Less Per Turn')])
        }
        if(userCombatant.getStatus('Random Attack Cost Less Per Turn')>0){
            this.randomEffect(2,82,[userCombatant.getStatus('Random Attack Cost Less Per Turn'),1])
        }
        if(userCombatant.getStatus('Random Defense Cost Less Per Turn')>0){
            this.randomEffect(2,82,[userCombatant.getStatus('Random Defense Cost Less Per Turn'),2])
        }
        if(userCombatant.getStatus('Random Movement Cost Less Per Turn')>0){
            this.randomEffect(2,82,[userCombatant.getStatus('Random Movement Cost Less Per Turn'),3])
        }
        if(userCombatant.getStatus('Random Skill Cost Less Per Turn')>0){
            this.randomEffect(2,82,[userCombatant.getStatus('Random Skill Cost Less Per Turn'),11])
        }
        if(userCombatant.getStatus('Random Card Cost Less Next Turn')>0){
            this.randomEffect(2,1,[userCombatant.getStatus('Random Card Cost Less Next Turn')])
            userCombatant.status.main[findList('Random Card Cost Less Next Turn',userCombatant.status.name)]=0
        }
        if(userCombatant.getStatus('Random Card Cost More Next Turn')>0){
            this.randomEffect(2,7,[userCombatant.getStatus('Random Card Cost More Next Turn')])
            userCombatant.status.main[findList('Random Card Cost More Next Turn',userCombatant.status.name)]=0
        }
        /*if(turn%4==0&&game.ascend>=24){
            this.reserve.addAbstract(findName('Dazed',types.card),0,constants.playerNumber+1,0,[5],[])
        }*/
        if(turn%3==0&&this.battle.modded(0)){
            this.battle.drop(this.player,findName('Dazed',types.card),0,constants.playerNumber+1)
        }
        if(turn%10==0&&this.battle.modded(29)){
            this.battle.drop(this.player,findName('Stuck',types.card),0,constants.playerNumber+1)
        }
        if(turn%5==0&&this.battle.modded(31)){
            this.battle.drop(this.player,findName('Spiked',types.card),0,constants.playerNumber+1)
        }
        if(turn%3==0&&this.battle.modded(246)){
            this.battle.drop(this.player,findName('Newspaper',types.card),0,constants.playerNumber+1)
        }
        if(turn%10==0&&this.battle.modded(273)){
            this.battle.drop(this.player,findName('Void',types.card),0,constants.playerNumber+1)
        }
        if(this.battle.modded(4)){
            this.hand.randomEffect(7,[1])
        }
        if(this.battle.modded(75)){
            this.hand.randomEffect(22,[])
        }
        if(variants.chooselose){
            this.hand.add(findName('Choose\nor Lose',types.card),0,0)
        }
        if(variants.compress){
            this.hand.add(findName('Compression',types.card),0,0)
        }
        if(variants.unexpected){
            this.addRandomAbstract(2,0,0,4,0,[],[3])
        }
        this.tempDraw.active=false
        this.hand.allEffect(103)
        //this.tempDraw.active=false
    }
    subFatigue(name,bypass,reserve){
        this.interval++
        let override=true
        if((this.numberAbstract(3,[43])<10||this.interval%2==0||bypass||override)&&!this.battle.relicManager.hasRelic(471,this.player)){
            let set=this.battle.relicManager.hasRelic(286,this.player)||reserve?'reserve':'discard'
            this[set].add(findName(name,types.card),0,constants.playerNumber+1)
            this[set].cards[this[set].cards.length-1].spec.push(43)
            this.drop.addDrop(findName(name,types.card),0,constants.playerNumber+1)
            this.drop.cards[this.drop.cards.length-1].spec.push(43)
            if(this.battle.modded(61)&&!this[set].cards[this[set].cards.length-1].spec.includes(33)){
                this[set].cards[this[set].cards.length-1].spec.push(33)
                this[set].cards[this[set].cards.length-1].additionalSpec.push(33)
                this.drop.cards[this.drop.cards.length-1].spec.push(33)
            }
            if(this.battle.modded(120)){
                this[set].cards[this[set].cards.length-1].attack=-35
                this.drop.cards[this.drop.cards.length-1].attack=-35
            }
            if(this.battle.modded(210)&&!this[set].cards[this[set].cards.length-1].spec.includes(2)){
                this[set].cards[this[set].cards.length-1].spec.push(2)
                this[set].cards[this[set].cards.length-1].additionalSpec.push(2)
                this.drop.cards[this.drop.cards.length-1].spec.push(2)
            }
            if(this.battle.modded(211)&&this[set].cards[this[set].cards.length-1].spec.includes(1)){
                this[set].cards[this[set].cards.length-1].spec.splice(this[set].cards[this[set].cards.length-1].spec.indexOf(1),1)
                this[set].cards[this[set].cards.length-1].spec.push(42)
                this[set].cards[this[set].cards.length-1].additionalSpec.push(42)
                this[set].cards[this[set].cards.length-1].limit=2
                this.drop.cards[this.drop.cards.length-1].spec.splice(this.drop.cards[this.drop.cards.length-1].spec.indexOf(1),1)
                this.drop.cards[this.drop.cards.length-1].spec.push(42)
                this.drop.cards[this.drop.cards.length-1].limit=2
            }
            if(this.battle.relicManager.hasRelic(142,this.player)){
                this[set].cards[this[set].cards.length-1].costUp(2,[1])
                this.drop.cards[this.drop.cards.length-1].costUp(2,[1])
            }
            if(this.battle.relicManager.hasRelic(167,this.player)&&floor(random(0,4))<this.battle.relicManager.active[167][this.player+1]){
                this[set].cards[this[set].cards.length-1].costDown(2,[1])
                this.drop.cards[this.drop.cards.length-1].costDown(2,[1])
            }
            if(this.battle.relicManager.hasRelic(904,this.player)&&this.battle.relicManager.detail[904][this.player]<this.battle.relicManager.active[904][this.player+1]){
                this.battle.relicManager.detail[904][this.player]++
                this[set].generalExhaust(this[set].cards.length-1)
            }
        }
    }
    fatigue(bypass=false,reserve=false){
        if(this.battle.relicManager.hasRelic(108,this.player)&&this.battle.relicManager.detail[108][this.player]==0){
            this.battle.relicManager.detail[108][this.player]=1
        }else{
            if(this.battle.modded(30)||this.battle.modded(65)||this.battle.modded(277)){
                if(this.battle.modded(30)){
                    for(let a=0,la=1+floor(random(0,2));a<la;a++){
                        this.subFatigue('Spiked',bypass,reserve)
                    }
                }
                if(this.battle.modded(65)){
                    this.subFatigue('Burn',bypass,reserve)
                }
                if(this.battle.modded(277)){
                    this.subFatigue('Hemorrhage',bypass,reserve)
                    //this.subFatigue('Hazard',bypass,reserve)
                }
            }else{
                this.subFatigue('Fatigue',bypass,reserve)
            }
        }
    }
    heavyFatigue(){
        if(this.battle.relicManager.hasRelic(108,this.player)&&this.battle.relicManager.detail[108][this.player]==0){
            this.battle.relicManager.detail[108][this.player]=1
        }else{
            this.discard.add(findName('Heavy\nFatigue',types.card),0,constants.playerNumber+1)
            this.drop.addDrop(findName('Heavy\nFatigue',types.card),0,constants.playerNumber+1)
            if(this.battle.relicManager.hasRelic(142,this.player)){
                this.discard.cards[this.discard.cards.length-1].cost++
                this.discard.cards[this.discard.cards.length-1].base.cost++
                this.drop.cards[this.drop.cards.length-1].cost++
            }
            if(this.battle.relicManager.hasRelic(167,this.player)&&floor(random(0,4))<this.battle.relicManager.active[167][this.player+1]){
                this.discard.cards[this.discard.cards.length-1].cost--
                this.discard.cards[this.discard.cards.length-1].base.cost--
                this.drop.cards[this.drop.cards.length-1].cost--
            }
        }
    }
    deAbstract(type,value,args){
        let left=value
        left-=this.reserve.deAbstract(type,left,args)
        if(left>0){
            left-=this.discard.deAbstract(type,left,args)
        }
        if(left>0){
            left-=this.hand.deAbstract(type,left,args)
        }
    }
    deAbstractSecondary(type,value,args){
        let left=value
        left-=this.hand.deAbstract(type,left,args)
        if(left>0){
            left-=this.reserve.deAbstract(type,left,args)
        }
        if(left>0){
            left-=this.discard.deAbstract(type,left,args)
        }
    }
    deAbstractAll(type,args){
        let done=0
        done+=this.reserve.deAbstract(type,-1,args)
        done+=this.discard.deAbstract(type,-1,args)
        done+=this.hand.deAbstract(type,-1,args)
        return done
    }
    reCard(name,type){
        this.reserve.reCard(name,type)
        this.discard.reCard(name,type)
        this.hand.reCard(name,type)
    }
    numberAbstract(type,args){
        return this.reserve.numberAbstract(type,args)+this.hand.numberAbstract(type,args)+this.discard.numberAbstract(type,args)
    }
    transformCard(base){
        let result
        if(variants.mtg){
            if((base.list==0||base.list>constants.playerNumber)&&base.rarity>=0){
                let index=floor(random(0,this.listing.mtg[1][base.list][3].length))
                while(this.listing.mtg[0][3][index]==base.type){
                    index=floor(random(0,this.listing.mtg[1][base.list][3].length))
                }
                result=new card(base.layer,base.battle,base.player,base.position.x,base.position.y,this.listing.mtg[1][base.list][3][index],base.level,types.card[this.listing.mtg[1][base.list][3][index]].mtg.color,base.id)
            }else if(base.list>=-1&&base.rarity>=0||base.basic){
                let index=floor(random(0,this.listing.mtg[0][3].length))
                while(this.listing.mtg[0][3][index]==base.type){
                    index=floor(random(0,this.listing.mtg[0][3].length))
                }
                result=new card(base.layer,base.battle,base.player,base.position.x,base.position.y,this.listing.mtg[0][3][index],base.level,types.card[this.listing.mtg[0][3][index]].mtg.color,base.id)
            }else{
                result=new card(base.layer,base.battle,base.player,base.position.x,base.position.y,findName('Garbled',types.card),base.level,[constants.playerNumber+1],base.id)
            }
        }else{
            if(base.list>=0&&base.rarity>=0){
                let index=floor(random(0,this.listing.card[base.list][3].length))
                while(this.listing.card[base.list][3][index]==base.type){
                    index=floor(random(0,this.listing.card[base.list][3].length))
                }
                return new card(base.layer,base.battle,base.player,base.position.x,base.position.y,this.listing.card[base.list][3][index],base.level,base.color,base.id)
            }else if(base.basic){
                let index=floor(random(0,this.listing.card[base.color][3].length))
                while(this.listing.card[base.color][3][index]==base.type){
                    index=floor(random(0,this.listing.card[base.color][3].length))
                }
                result=new card(base.layer,base.battle,base.player,base.position.x,base.position.y,this.listing.card[base.color][3][index],base.level,base.color,base.id)
            }else{
                result=new card(base.layer,base.battle,base.player,base.position.x,base.position.y,findName('Garbled',types.card),base.level,constants.playerNumber+1,base.id)
            }
        }
        this.battle.collectionManager.activate(result.name)
        return result
    }
    transformCardPrism(base){
        if(variants.mtg){
            let index=floor(random(0,this.listing.mtg[1][constants.playerNumber+7][3].length))
            while(this.listing.mtg[1][constants.playerNumber+7][3][index]==base.type){
                index=floor(random(0,this.listing.mtg[1][constants.playerNumber+7][3].length))
            }
            return new card(base.layer,base.battle,base.player,base.position.x,base.position.y,this.listing.mtg[1][constants.playerNumber+7][3][index],base.level,this.battle.standardColorize(this.listing.mtg[1][constants.playerNumber+7][3][index]),base.id)
        }else{
            let index=floor(random(0,this.listing.allPlayerCard[3].length))
            while(this.listing.allPlayerCard[3][index]==base.type){
                index=floor(random(0,this.listing.allPlayerCard[3].length))
            }
            return new card(base.layer,base.battle,base.player,base.position.x,base.position.y,this.listing.allPlayerCard[3][index],base.level,types.card[this.listing.allPlayerCard[3][index]].list,base.id)
        }
    }
    transformCardToBasic(base){
        return new card(base.layer,base.battle,base.player,base.position.x,base.position.y,findName(['Strike','Defend','Step'][floor(random(0,3))],types.card),base.level,base.color,base.id)
    }
    transformCardSpecific(base,name){
        return new card(base.layer,base.battle,base.player,base.position.x,base.position.y,findName(name,types.card),base.level,base.color,base.id)
    }
    clear(){
        this.reserve.cards=[]
        this.hand.cards=[]
        this.discard.cards=[]
        this.drop.cards=[]
        this.exhaust.cards=[]
        this.hand.clear()
    }
    sceneChange(){
        this.greenDiff=0
    }
    reset(){
        this.hand.reset()
    }
    regenDrops(){
        if(variants.cyclicDraw){
            this.drops=min(this.drops+1,this.baseDrops)
        }else if(variants.blackjack){
            this.drops=0
        }
    }
    standardBase(){
        this.checkCompact()
        this.tempDraw={active:false,main:0,freeze:0,burn:0,free:0,exhaustRandom:0,class:[0,0,0,0,0,0,0,0,0,0,0,0],spec:[]}
        this.drawBoost=0
        this.hand.exhausts=0
        if(variants.cyclicDraw){
            this.drops=this.baseDrops
        }else if(variants.blackjack){
            this.drops=0
            this.baseDrops=21
        }
        this.reserve.reset()
    }
    switchCheck(){
        for(let a=0,la=this.carry.length;a<la;a++){
            if(this.carry[a]>0){
                for(let b=0,lb=this.carry[a];b<lb;b++){
                    this.hand.add(findName(['Miracle','Teleport','Redraw','Smite','Dual\nDiscus'][a],types.card),0,0)
                }
                this.carry[a]=0
            }
        }
    }
    checkCompact(){
        this.hand.compact=1
        for(let a=0,la=this.deck.cards.length;a<la;a++){
            if(this.deck.cards[a].attack==1113||this.deck.cards[a].attack==1114){
                this.hand.compact*=0.7
            }
        }
        if(this.battle.relicManager.active[230][this.player+1]>0){
            this.hand.compact*=0.8**this.battle.relicManager.active[230][this.player+1]
        }
        this.reserve.compactSpecial=false
        for(let a=0,la=this.deck.cards.length;a<la;a++){
            if(this.deck.cards[a].attack==10448){
                this.reserve.compactSpecial=true
            }
        }
    }
    display(scene,args){
        switch(scene){
            case 'battle':
                this.layer.push()
                this.layer.translate(0,200-args[0]*200)
                this.hand.display('battle',[])
                this.layer.pop()
                this.drop.display('drop',[])
            break
        }
    }
    update(scene){
        switch(scene){
            case 'battle':
                this.hand.update('battle',[])
                this.drop.update('drop',[])
                if(variants.cyclicDraw&&this.hand.cards.length<this.drawAmount+this.drawBoost&&this.battle.turn.main==this.player){
                    this.draw(this.drawAmount+this.drawBoost-this.hand.cards.length)
                    if(this.hand.cards.length<this.drawAmount){
                        this.discard.sendAbstract(this.hand.cards,-1,2,0,[945])
                    }
                }
                if(this.bufferedTurn>0){
                    this.bufferedTurn-=game.animRate
                    if(this.bufferedTurn<=0&&this.battle.turn.main<this.battle.players){
                        this.discard.allEffectArgs(44,[5050,5051,5163,6511,9416,10285,10917,11448,12315,12316,12317,12327,12328,12371,12407])
                        this.reserve.allEffectArgs(44,[5050,5051,5163,6511,9416,10285,10917,11448,12315,12316,12317,12327,12328,12371,12407])
                        this.battle.newTurn()
                    }
                }
            break
        }
    }
    onClick(scene){
        switch(scene){
            case 'battle':
                this.hand.onClick('battle')
            break
        }
    }
    onKey(scene,key,code){
        switch(scene){
            case 'battle':
                this.hand.onKey('battle',key,code)
            break
        }
    }
}