class disabledRelicManager{
    constructor(){}
    hasRelic(){return false}
}
class relicManager{
    constructor(layer,battle){
        this.layer=layer
        this.battle=battle
        
        this.listing={relic:[[],[],[],[],[]],all:[[],[],[],[],[]]}
        this.active=[]
        this.detail=[]

        this.relics=[]
        this.displayRelics=[]
        this.allRelics=[]
        this.position=[]
        this.total=[]
        this.overTotal=[]
        this.allTotal=[0,0,0,0,0]
        this.up=[]
        this.complete=[]
        this.lost=[]
        this.sinners=[]
        this.stashSkip=[]

        this.initialListing()
        for(let a=0,la=this.battle.players;a<la;a++){
            this.addRelic(0,a)
        }
    }
    save(){
        let composite={
            listing:{
                relic:this.listing.relic,
            },
            active:this.active,
            detail:this.detail,
            relics:[
            ],
            position:this.position,
            total:this.total,
            overTotal:this.overTotal,
            up:this.up,
            lost:this.lost,
        }
        this.relics.forEach(relic=>composite.relics.push(relic.save()))
        return composite
    }
    load(composite){
        this.listing.relic=composite.listing.relic
        this.active=composite.active
        this.detail=composite.detail
        this.position=composite.position
        this.total=composite.total
        this.overTotal=composite.overTotal
        this.up=composite.up
        this.lost=composite.lost
        this.relics=[]
        for(let a=0,la=composite.relics.length;a<la;a++){
            let base=composite.relics[a]
            this.relics.push(new relic(this.layer,this.battle,0,0,0,0,0))
            this.relics[this.relics.length-1].establish(base.player,base.position.x,base.position.y,base.type,base.size,base.active)
        }
        this.genRelicData(this.active.length)
    }
    initialListing(){
        for(let a=0,la=5;a<la;a++){
            for(let b=0,lb=types.relic.length;b<lb;b++){
                let effectiveRarity=types.relic[b].rarity==5?3:types.relic[b].rarity
                if(
                    effectiveRarity==a&&
                    (types.relic[b].list==0||this.battle.player.includes(types.relic[b].list))&&
                    (types.relic[b].mtg==0||types.relic[b].mtg==1&&!variants.mtg||types.relic[b].mtg==2&&variants.mtg)
                ){
                    this.allRelics.push(new relic(this.layer,this.battle,0,0,0,b,1))
                    this.allTotal[a]++
                }
            }
        }
        this.genRelicData(0)
        for(let a=0,la=this.battle.players;a<la;a++){
            this.complete.push(0)
            this.position.push(0)
            this.total.push(0)
            this.overTotal.push(0)
            //this.up.push(false)
            this.up.push(true)
            this.lost.push([])
        }
    }
    everyListing(){
        this.allRelics=[]
        for(let a=0,la=types.relic.length;a<la;a++){
            this.allRelics.push(new relic(this.layer,this.battle,0,0,0,a,1))
        }
    }
    genRelicData(base){
        for(let a=base,la=types.relic.length;a<la;a++){
            if(
                types.relic[a].rarity>=0&&
                (types.relic[a].list==0||this.battle.player.includes(types.relic[a].list))&&
                (types.relic[a].mtg==0||types.relic[a].mtg==1&&!variants.mtg||types.relic[a].mtg==2&&variants.mtg)
            ){
                let effectiveRarity=types.relic[a].rarity==5?3:types.relic[a].rarity
                this.listing.relic[effectiveRarity].push(a)
                this.listing.all[effectiveRarity].push(a)
            }
            this.active.push([])
            for(let b=0,lb=this.battle.players+1;b<lb;b++){
                this.active[a].push(0)
            }
            switch(types.relic[a].id){
                case 4: case 18: case 37: case 38: case 39: case 42: case 43: case 44: case 59: case 60:
                case 63: case 64: case 70: case 73: case 78: case 90: case 93: case 108: case 111: case 118:
                case 139: case 201: case 204: case 205: case 244: case 254: case 293: case 298: case 308: case 317:
                case 321: case 323: case 324: case 336: case 343: case 352: case 361: case 364: case 365: case 366:
                case 367: case 368: case 370: case 374: case 378: case 383: case 384: case 389: case 399: case 414:
                case 439: case 441: case 442: case 450: case 452: case 453: case 457: case 459: case 468: case 470:
                case 473: case 497: case 508: case 521: case 523: case 544: case 545: case 546: case 550: case 553:
                case 569: case 625: case 626: case 634: case 638: case 639: case 645: case 646: case 647: case 648:
                case 649: case 654: case 655: case 656: case 668: case 671: case 677: case 678: case 699: case 700:
                case 712: case 713: case 714: case 716: case 717: case 718: case 724: case 730: case 734: case 736:
                case 741: case 742: case 751: case 753: case 757: case 758: case 775: case 777: case 783: case 796:
                case 806: case 807: case 808: case 810: case 818: case 821: case 825: case 830: case 831: case 833:
                case 836: case 837: case 838: case 839: case 841: case 842: case 845: case 846: case 847: case 848:
                case 862: case 866: case 867: case 868: case 869: case 880: case 883: case 892: case 893: case 900:
                case 904: case 907:
                    this.detail.push([])
                    for(let b=0,lb=this.battle.players;b<lb;b++){
                        this.detail[this.detail.length-1].push(0)
                    }
                break
                case 206: case 295: case 375: case 465: case 484:
                    this.detail.push([])
                    for(let b=0,lb=this.battle.players;b<lb;b++){
                        this.detail[this.detail.length-1].push([0,0])
                    }
                break
                case 458: case 493: case 657: case 658: case 735: case 828:
                    this.detail.push([])
                    for(let b=0,lb=this.battle.players;b<lb;b++){
                        this.detail[this.detail.length-1].push([])
                    }
                break
                case 557: case 558: case 906:
                    this.detail.push([])
                    for(let b=0,lb=this.battle.players;b<lb;b++){
                        this.detail[this.detail.length-1].push([0,0,0])
                    }
                break
                default:
                    this.detail.push(-1)
                break
            }
        }
    }
    setupStash(){
        this.displayRelics=[]
        for(let a=0,la=this.complete.length;a<la;a++){
            this.complete[a]=1+this.battle.relicManager.active[443][a+1]
        }
        if(this.battle.tutorialManager.active){
            for(let a=0,la=3;a<la;a++){
                this.displayRelics.push(new relic(this.layer,this.battle,1-this.battle.players,this.layer.width/2,this.layer.height/2+10-la*50+a*100,findInternal('Placeholder',types.relic),2))
            }
        }else{
            let relics=copyArrayStack(this.listing.relic)
            let possible=game.diff>=20?[0,0,0,0,0,0,1,1,1,2]:[0,0,0,1,1,2]
            for(let a=0,la=relics.length;a<la;a++){
                relics[a]=relics[a].filter(relic=>(types.relic[relic].world[0]<=this.battle.nodeManager.stashWorld&&types.relic[relic].world[1]>=this.battle.nodeManager.stashWorld))
            }
            //for(let a=0,la=this.active[109][0]>0?5:3;a<la;a++){
            for(let a=0,la=3+this.active[109][0]*2;a<la;a++){
                let rarity=possible[floor(random(0,possible.length))]
                if(relics[rarity].length==0){
                    this.displayRelics.push(new relic(this.layer,this.battle,1-this.battle.players,this.layer.width/2,this.layer.height/2+10-la*50+a*100,findName('Menger Square',types.relic),2))
                }else{
                    let index=floor(random(0,relics[rarity].length))
                    let pick=relics[rarity][index]
                    this.displayRelics.push(new relic(this.layer,this.battle,1-this.battle.players,this.layer.width/2,this.layer.height/2+10-la*50+a*100,pick,2))
                    relics[rarity].splice(index,1)
                    if(this.listing.relic[rarity].includes(pick)){
                        this.listing.relic[rarity].splice(this.listing.relic[rarity].indexOf(pick),1)
                    }
                }
            }
        }
    }
    setupBossStash(){
        this.displayRelics=[]
        for(let a=0,la=this.complete.length;a<la;a++){
            this.complete[a]=1
        }
        if(this.battle.tutorialManager.active){
            for(let a=0,la=3;a<la;a++){
                this.displayRelics.push(new relic(this.layer,this.battle,1-this.battle.players,this.layer.width/2+50-la*50+a*100,this.layer.height/2-45,findInternal('Placeholder',types.relic),2))
            }
        }else if(variants.mtg){
            let groups=[[],[],[],[],[],[],[],[]]
            for(let a=0,la=this.listing.relic[4].length;a<la;a++){
                groups[types.relic[this.listing.relic[4][a]].manaColor].push(this.listing.relic[4][a])
            }
            //for(let a=0,la=3;a<la;a++){
            for(let a=0,la=3+this.active[840][0]*2;a<la;a++){
                let index=floor(random(0,groups.length))
                let relicIndex=groups[index][floor(random(0,groups[index].length))]
                this.displayRelics.push(new relic(this.layer,this.battle,1-this.battle.players,this.layer.width/2+50-la*50+a*100,this.layer.height/2-45,relicIndex,2))
                groups.splice(index,1)
                if(this.listing.relic[4].includes(relicIndex)){
                    this.listing.relic[4].splice(this.listing.relic[4].indexOf(relicIndex),1)
                }
            }
        }else{
            let rarity=4
            let possible=this.listing.relic[rarity].filter(relic=>(types.relic[relic].world[0]<=this.battle.nodeManager.stashWorld&&types.relic[relic].world[1]>=this.battle.nodeManager.stashWorld))
            //for(let a=0,la=3;a<la;a++){
            for(let a=0,la=3+this.active[840][0]*2;a<la;a++){
                let index=floor(random(0,possible.length))
                this.displayRelics.push(new relic(this.layer,this.battle,1-this.battle.players,this.layer.width/2+50-la*50+a*100,this.layer.height/2-45,possible[index],2))
                if(this.listing.relic[rarity].includes(possible[index])){
                    this.listing.relic[rarity].splice(this.listing.relic[rarity].indexOf(possible[index]),1)
                }
                possible.splice(index,1)
            }
        }
    }
    delist(relic){
        this.listing.relic=this.listing.relic.map(a=>a.filter(b=>b!=relic))
    }
    addRelic(type,player){
        if(this.active[538][player+1]){
            this.getPlayer(player).heal(5*this.active[538][player+1])
        }
        if(this.active[675][player+1]){
            this.getPlayer(player).heal(2*this.active[675][player+1])
        }
        for(let a=0,la=this.listing.relic.length;a<la;a++){
            for(let b=0,lb=this.listing.relic[a].length;b<lb;b++){
                if(type==this.listing.relic[a][b]){
                    this.listing.relic[a].splice(b,1)
                }
            }
        }
        if(types.relic[type].id==226){
            for(let a=0,la=3;a<la;a++){
                this.loseRandomRelic(player)
            }
        }
        this.active[types.relic[type].id][0]+=1
        this.active[types.relic[type].id][player+1]+=1
        let cancel=false
        for(let a=0,la=this.relics.length;a<la;a++){
            if(this.relics[a].player==player&&this.relics[a].type==type){
                cancel=true
            }
        }
        if(!cancel){
            this.overTotal[player]++
            if(this.battle.players==2){
                this.relics.push(new relic(this.layer,this.battle,player,this.layer.width*player+(25+(this.position[player]%8)*50)*(1-2*player),100+floor(this.position[player]/8)*50,types.relic[type].id,1))
            }else{
                this.relics.push(new relic(this.layer,this.battle,player,25+(this.position[player]%18)*50,100+floor(this.position[player]/18)*50,types.relic[type].id,1))
            }
            this.position[player]++
        }
        this.get(types.relic[type].id,player)
        if(type>0){
            this.battle.stats.relic[player]++
            this.total[player]++
        }
    }
    loseRelic(type,player){
        this.active[types.relic[type].id][0]-=1
        this.active[types.relic[type].id][player+1]-=1
        this.lose(types.relic[type].id,player)
        if(type>0){
            this.total[player]--
        }
    }
    loseRandomRelicMult(player,mult){
        let list=[]
        for(let a=1,la=this.active.length;a<la;a++){
            if(this.active[a][player+1]>=mult){
                list.push(a)
            }
        }
        if(list.length>0){
            let index=list[floor(random(0,list.length))]
            this.active[index][0]-=mult
            this.active[index][player+1]-=mult
            for(let a=0,la=mult;a<la;a++){
                this.lose(index,player)
            }
        }
    }
    loseSetRelic(rarity,player){
        let list=[]
        for(let a=1,la=this.active.length;a<la;a++){
            if(this.active[a][player+1]>0&&types.relic[a].rarity==rarity){
                list.push(a)
            }
        }
        if(list.length>0){
            let index=list[floor(random(0,list.length))]
            this.active[index][0]-=1
            this.active[index][player+1]-=1
            this.lose(index,player)
        }
    }
    loseSetRelicMult(rarity,player,mult){
        let list=[]
        for(let a=1,la=this.active.length;a<la;a++){
            if(this.active[a][player+1]>=mult&&types.relic[a].rarity==rarity){
                list.push(a)
            }
        }
        if(list.length>0){
            let index=list[floor(random(0,list.length))]
            this.active[index][0]-=mult
            this.active[index][player+1]-=mult
            for(let a=0,la=mult;a<la;a++){
                this.lose(index,player)
            }
        }
    }
    loseFirstRelic(player){
        for(let a=0,la=this.relics.length;a<la;a++){
            if(this.relics[a].player==player&&this.active[this.relics[a].type][player+1]>0&&this.relics[a].type!=0){
                this.active[this.relics[a].type][0]-=1
                this.active[this.relics[a].type][player+1]-=1
                this.lose(this.relics[a].type,player)
                a=la
            }
        }
    }
    getRandomRelic(player,amount){
        let list=[]
        let result=[]
        for(let a=1,la=this.active.length;a<la;a++){
            if(this.active[a][player+1]>0){
                list.push(a)
            }
        }
        for(let a=0,la=amount;a<la;a++){
            if(list.length>0){
                let index=floor(random(0,list.length))
                result.push(list[index])
                list.splice(index,1)
            }
        }
        return result
    }
    getRandomRelicRarity(player,amount,rarity){
        let list=[]
        let result=[]
        for(let a=1,la=this.active.length;a<la;a++){
            if(this.active[a][player+1]>0&&rarity.includes(types.relic[a].rarity)){
                list.push(a)
            }
        }
        for(let a=0,la=amount;a<la;a++){
            if(list.length>0){
                let index=floor(random(0,list.length))
                result.push(list[index])
                list.splice(index,1)
            }
        }
        return result
    }
    addRandomRelic(player){
        let possible=game.diff>=20?[0,0,0,0,0,0,1,1,1,2]:[0,0,0,1,1,2]
        let rarity=possible[floor(random(0,possible.length))]
        let res
        if(this.listing.relic[rarity]==0){
            //this.addRelic(findName('Menger Square',types.relic),player)
            res=findName('Menger Square',types.relic)
        }else{
            let possible=this.listing.relic[rarity].filter(relic=>(types.relic[relic].world[0]<=this.battle.nodeManager.stashWorld&&types.relic[relic].world[1]>=this.battle.nodeManager.stashWorld))
            let index=floor(random(0,possible.length))
            //this.addRelic(possible[index],player)
            if(this.listing.relic[rarity].includes(possible[index])){
                this.listing.relic[rarity].splice(this.listing.relic[rarity].indexOf(possible[index]),1)
            }
            res=possible[index]
        }
        if(this.battle.overlayManager.overlays[0][player].active){
            this.battle.overlayManager.overlays[0][player].activate([1,[{type:2,value:[res]}]])
        }else{
            this.battle.overlayManager.overlays[0][player].active=true
            this.battle.overlayManager.overlays[0][player].activate([0,[{type:2,value:[res]}]])
        }
    }
    addRandomRelicMult(player,mult){
        let possible=game.diff>=20?[0,0,0,0,0,0,1,1,1,2]:[0,0,0,1,1,2]
        let rarity=possible[floor(random(0,possible.length))]
        if(this.listing.relic[rarity]==0){
            this.addRelic(findName('Menger Square',types.relic),player)
        }else{
            let possible=this.listing.relic[rarity].filter(relic=>(types.relic[relic].world[0]<=this.battle.nodeManager.stashWorld&&types.relic[relic].world[1]>=this.battle.nodeManager.stashWorld))
            let index=floor(random(0,possible.length))
            let type=possible[index]
            for(let a=0,la=mult;a<la;a++){
                this.addRelic(type,player)
            }
        }
    }
    addSetRelic(rarity,player){
        let res
        if(this.listing.relic[rarity]==0){
            //this.addRelic(findName('Menger Square',types.relic),player)
            res=findName('Menger Square',types.relic),player
        }else{
            let possible=this.listing.relic[rarity].filter(relic=>(types.relic[relic].world[0]<=this.battle.nodeManager.stashWorld&&types.relic[relic].world[1]>=this.battle.nodeManager.stashWorld))
            let index=floor(random(0,possible.length))
            //this.addRelic(possible[index],player)
            res=possible[index],player
        }
        if(this.battle.overlayManager.overlays[0][player].active){
            this.battle.overlayManager.overlays[0][player].activate([1,[{type:2,value:[res]}]])
        }else{
            this.battle.overlayManager.overlays[0][player].active=true
            this.battle.overlayManager.overlays[0][player].activate([0,[{type:2,value:[res]}]])
        }
    }
    addSetRelicMult(rarity,player,mult){
        if(this.listing.relic[rarity]==0){
            this.addRelic(findName('Menger Square',types.relic),player)
        }else{
            let possible=this.listing.relic[rarity].filter(relic=>(types.relic[relic].world[0]<=this.battle.nodeManager.stashWorld&&types.relic[relic].world[1]>=this.battle.nodeManager.stashWorld))
            let index=floor(random(0,possible.length))
            let type=possible[index]
            for(let a=0,la=mult;a<la;a++){
                this.addRelic(type,player)
            }
        }
    }
    makeRelicSelection(rarity,variant){
        /*
        variant 1 - shop, so no iou
        */
        let list=[]
        let relics=copyArrayStack(this.listing.relic)
        for(let a=0,la=relics.length;a<la;a++){
            relics[a]=relics[a].filter(relic=>
                types.relic[relic].world[0]<=this.battle.nodeManager.stashWorld&&
                types.relic[relic].world[1]>=this.battle.nodeManager.stashWorld&&
                !(relic==30&&variant==1)
            )
        }
        for(let a=0,la=rarity.length;a<la;a++){
            if(relics[rarity[a]].length>0){
                let index=floor(random(0,relics[rarity[a]].length))
                let pick=relics[rarity[a]][index]
                list.push(pick)
                relics[rarity[a]].splice(index,1)
                if(this.listing.relic[rarity[a]].includes(pick)){
                    this.listing.relic[rarity[a]].splice(this.listing.relic[rarity[a]].indexOf(pick),1)
                }
            }else{
                list.push(findName('Menger Square',types.relic))
            }
        }
        return list
    }
    getRelicSelection(){
        let relics=copyArrayStack(this.listing.relic)
        for(let a=0,la=relics.length;a<la;a++){
            relics[a]=relics[a].filter(relic=>(types.relic[relic].world[0]<=this.battle.nodeManager.stashWorld&&types.relic[relic].world[1]>=this.battle.nodeManager.stashWorld))
        }
        return relics
    }
    returnLostRelic(player){
        if(this.lost[player].length>0){
            this.addRelic(this.lost[player][this.lost[player].length-1],player)
            this.lost[player].splice(this.lost[player].length-1,1)
        }
    }
    get(type,player){
        switch(type){
            case 5:
                this.getPlayer(player).gainMaxHP(6)
            break
            case 16:
                this.getPlayer(player).gainMaxHP(10)
            break
            case 29:
                this.getPlayer(player).gainMaxHP(16)
            break
            case 30:
                this.battle.addCurrency(600,player)
            break
            case 32:
                this.battle.cardManagers[player].randomEffect(0,2,[1])
                this.battle.cardManagers[player].randomEffect(0,2,[1])
            break
            case 33:
                this.battle.cardManagers[player].randomEffect(0,2,[2])
                this.battle.cardManagers[player].randomEffect(0,2,[2])
            break
            case 34:
                this.battle.cardManagers[player].randomEffect(0,2,[3])
                this.battle.cardManagers[player].randomEffect(0,2,[3])
            break
            case 35:
                this.battle.cardManagers[player].randomEffect(0,2,[4])
                this.battle.cardManagers[player].randomEffect(0,2,[4])
            break
            case 47:
                this.battle.optionManagers[player].addOption(3)
            break
            case 58:
                this.battle.optionManagers[player].addOption(4)
            break
            case 59:
                this.battle.optionManagers[player].addOption(5)
            break
            case 60:
                this.battle.optionManagers[player].addOption(6)
            break
            case 62:
                this.battle.optionManagers[player].addOption(7)
            break
            case 67:
                this.battle.itemManager.addItemSlots(2,player)
            break
            case 77:
                this.battle.itemManager.effectiveness[player]*=2
            break
            case 97:
                this.battle.purchaseManager.costChange(player,0,0.5)
            break
            case 102:
                this.battle.overlayManager.overlays[3][player].takable++
            break
            case 110:
                for(let a=0,la=6;a<la;a++){
                    this.battle.purchaseManager.editSelf(player,1+a,0)
                }
            break
            case 123: case 428:
                this.battle.overlayManager.overlays[12][player].active=true
                this.battle.overlayManager.overlays[12][player].activate([])
            break
            case 125:
                let owner=this.getPlayer(player)
                owner.gainMaxHP(10)
                owner.heal(owner.base.life)
            break
            case 127:
                for(let a=0,la=3;a<la;a++){
                    this.addRandomRelic(player)
                }
                this.battle.cardManagers[player].deck.add(findName('Hoarding',types.card),0,constants.playerNumber+2)
            break
            case 130: case 429:
                this.battle.overlayManager.overlays[14][player].active=true
                this.battle.overlayManager.overlays[14][player].activate([])
            break
            case 132:
                this.battle.addEnergyBase(player)
                this.battle.optionManagers[player].removeOption(1)
            break
            case 133:
                this.battle.addEnergyBase(player)
                this.battle.optionManagers[player].removeOption(2)
            break
            case 134:
                this.battle.addEnergyBase(player)
                this.battle.cardManagers[player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+2,3])
                this.battle.cardManagers[player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+2,3])
            break
            case 131: case 135: case 136: case 137: case 138: case 140: case 141: case 142: case 144: case 145:
            case 146: case 147: case 148: case 170: case 222: case 228: case 234: case 242: case 243: case 280:
            case 281: case 282: case 284: case 285: case 286: case 287: case 288: case 289: case 306: case 335:
            case 339: case 340: case 347: case 358: case 451: case 460: case 466: case 506: case 507: case 514:
            case 523: case 609: case 616: case 617: case 692: case 731: case 732: case 744: case 759: case 762:
            case 776: case 804: case 815: case 816: case 820: case 875:
                //mark e
                this.battle.addEnergyBase(player)
            break
            case 139:
                this.battle.addEnergyBase(player)
                this.battle.cardManagers[player].drawAmount--
            break
            case 143:
                this.battle.addEnergyBase(player)
                this.getPlayer(player).loseMaxHP(10)
            break
            case 150:
                for(let a=0,la=this.battle.cardManagers[player].deck.cards.length;a<la;a++){
                    if(this.battle.cardManagers[player].deck.cards[a].name=='Step'||this.battle.cardManagers[player].deck.cards[a].name=='Step-L'||this.battle.cardManagers[player].deck.cards[a].name=='Step-R'){
                        let base=this.battle.cardManagers[player].deck.cards[a]
                        this.battle.cardManagers[player].deck.cards[a]=new card(base.layer,base.battle,base.player,base.position.x,base.position.y,findName('Swap',types.card),base.level,base.color,base.id)
                    }
                }
            break
            case 151:
                this.battle.overlayManager.overlays[15][player].active=true
                this.battle.overlayManager.overlays[15][player].activate([])
                this.battle.overlayManager.overlays[15][player].args[1]=6
            break
            case 154:
                this.battle.cardManagers[player].allEffect(0,109)
            break
            case 155:
                this.battle.cardManagers[player].drawAmount++
            break
            case 156:
                this.battle.cardManagers[player].drawAmount+=3
            break
            case 157:
                this.battle.itemManager.effectiveness[player]*=5
            break
            case 159:
                this.battle.itemManager.addSetItem(2,player)
                this.battle.addCurrency(300,player)
                this.getPlayer(player).gainMaxHP(10)
                this.battle.overlayManager.overlays[3][player].active=true
                this.battle.overlayManager.overlays[3][player].activate([0,2,0])
                this.battle.cardManagers[player].randomEffect(0,2,[0])
            break
            case 160:
                this.getPlayer(player).gainMaxHP(50)
            break
            case 166:
                this.battle.eventManagers[player].listing.event.push(findName('Great Recession',types.event))
            break
            case 168:
                this.getPlayer(player).gainMaxHP(1)
            break
            case 181:
                for(let a=0,la=2;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,30,[1])
                }
            break
            case 182:
                for(let a=0,la=2;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,30,[2])
                }
            break
            case 183:
                for(let a=0,la=2;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,30,[3])
                }
            break
            case 184:
                this.battle.cardManagers[player].randomEffect(0,30,[4])
            break
            case 185:
                this.battle.cardManagers[player].randomEffect(0,30,[5])
            break
            case 186:
                this.battle.cardManagers[player].randomEffect(0,30,[6])
            break
            case 201:
                this.detail[201][player]+=16
            break
            case 213:
                this.battle.addEnergyBase(player)
                this.battle.cardManagers[player].allEffect(0,65)
            break
            case 214:
                this.battle.addEnergyBase(player)
                for(let a=0,la=5;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,3,[0])
                }
            break
            case 215:
                this.battle.cardManagers[player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+4,3])
            break
            case 216:
                this.battle.purchaseManager.costChange(player,1,0)
            break
            case 218:
                this.battle.overlayManager.overlays[54][player].active=true
                this.battle.overlayManager.overlays[54][player].activate([])
            break
            case 223:
                this.battle.cardManagers[player].deck.cards[this.battle.cardManagers[player].deck.cards.length-1].setCost(2,[0])
                this.battle.cardManagers[player].deck.cards[this.battle.cardManagers[player].deck.cards.length-1].additionalSpec.push(-1)
            break
            case 226:
                this.battle.addEnergyBase(player)
            break
            case 230:
                for(let a=0,la=this.relics.length;a<la;a++){
                    if(this.relics[a].player==player&&this.relics[a].type!=230&&this.active[this.relics[a].type][player+1]>0&&this.relics[a].type!=0){
                        this.loseRelic(this.relics[a].type,player)
                        a=la
                    }
                }
            break
            case 244:
                this.battle.optionManagers[player].addOption(9)
            break
            case 247:
                this.battle.cardManagers[player].addRandomAbstract(0,0,4,1,0,[],[0,0])
            break
            case 254:
                this.battle.optionManagers[player].addOption(10)
            break
            case 265:
                this.battle.optionManagers[player].addOption(11)
            break
            case 267:
                this.battle.purchaseManager.costChange(player,2,0)
            break
            case 268:
                this.battle.purchaseManager.costChange(player,3,0)
            break
            case 269:
                this.battle.purchaseManager.costChange(player,4,0.5)
            break
            case 270:
                //this.battle.purchaseManager.costChange(player,9,0.5)
                this.battle.purchaseManager.costChange(player,10,0.5)
            break
            case 271:
                //this.battle.purchaseManager.costChange(player,10,0.5)
                this.battle.purchaseManager.costChange(player,11,0.5)
            break
            case 272:
                //this.battle.purchaseManager.costChange(player,11,0.5)
                this.battle.purchaseManager.costChange(player,12,0.5)
            break
            case 273:
                //this.battle.purchaseManager.costChange(player,12,0.5)
                this.battle.purchaseManager.costChange(player,13,0.5)
            break
            case 283:
                this.battle.addEnergyBase(player)
                this.battle.loseCurrency(600,player)
            break
            case 275:
                this.battle.overlayManager.overlays[74][player].active=true
                this.battle.overlayManager.overlays[74][player].activate([])
            break
            case 276:
                this.battle.overlayManager.overlays[75][player].active=true
                this.battle.overlayManager.overlays[75][player].activate([])
            break
            case 277:
                this.battle.overlayManager.overlays[76][player].active=true
                this.battle.overlayManager.overlays[76][player].activate([])
            break
            case 278:
                this.battle.overlayManager.overlays[77][player].active=true
                this.battle.overlayManager.overlays[77][player].activate([])
            break
            case 290:
                this.battle.optionManagers[player].addOption(12)
                this.battle.optionManagers[player].removeOption(2)
            break
            case 291:
                this.battle.overlayManager.overlays[25][player].active=true
                this.battle.overlayManager.overlays[25][player].activate([0,[]])
                for(let a=0,la=5;a<la;a++){
                    this.battle.overlayManager.overlays[25][player].activate([1,[{type:1,value:[2,2,12]}]])
                }
            break
            case 294:
                for(let a=0,la=10;a<la;a++){
                    this.battle.cardManagers[player].deck.randomEffect(38,[0])
                }
            break
            case 297:
                this.battle.overlayManager.overlays[179][player].active=true
                this.battle.overlayManager.overlays[179][player].activate()
            break
            case 300:
                this.battle.purchaseManager.costChange(player,5,0.5)
            break
            case 301:
                this.battle.purchaseManager.costChange(player,6,0.5)
            break
            case 302:
                this.battle.purchaseManager.costChange(player,14,0.5)
            break
            case 303:
                this.battle.purchaseManager.costChange(player,15,0.5)
            break
            case 304:
                this.battle.purchaseManager.costChange(player,16,0.5)
            break
            case 305:
                this.battle.purchaseManager.costChange(player,17,0.5)
            break
            case 312:
                this.battle.cardManagers[player].randomEffect(0,2,[11])
                this.battle.cardManagers[player].randomEffect(0,2,[11])
            break
            case 313:
                this.battle.overlayManager.overlays[84][player].active=true
                this.battle.overlayManager.overlays[84][player].activate([])
            break
            case 337:
                this.battle.addEnergyBase(player)
                this.battle.cardManagers[player].deck.removeDupes()
            break
            case 345:
                this.battle.addEnergyBase(player)
                this.battle.purchaseManager.costChange(player,14,2)
                this.battle.purchaseManager.costChange(player,15,2)
                this.battle.purchaseManager.costChange(player,16,2)
                this.battle.purchaseManager.costChange(player,17,2)
            break
            case 351:
                this.battle.overlayManager.overlays[116][player].active=true
                this.battle.overlayManager.overlays[116][player].activate()
            break
            case 388:
                for(let a=0,la=this.battle.itemManager.items[player].length;a<la;a++){
                    this.battle.itemManager.addSetItem(2,player)
                }
            break
            case 390:
                this.battle.addSpecificEnergyBase(player,0)
                this.battle.cardManagers[player].mtgListing()
                for(let a=0,la=5;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,2,[0])
                }
            break
            case 391: case 392: case 393: case 394: case 435:
                this.battle.addSpecificEnergyBase(player,0)
                this.battle.cardManagers[player].mtgListing()
            break
            case 395: case 396: case 397: case 398: case 399: case 436: case 854:
                this.battle.addSpecificEnergyBase(player,1)
                this.battle.cardManagers[player].mtgListing()
            break
            case 400: case 401: case 402: case 403: case 404: case 437:
                this.battle.addSpecificEnergyBase(player,2)
                this.battle.cardManagers[player].mtgListing()
            break
            case 406: case 407: case 408: case 409: case 438:
                this.battle.addSpecificEnergyBase(player,3)
                this.battle.cardManagers[player].mtgListing()
            break
            case 412: case 413: case 414: case 439: case 851:
                this.battle.addSpecificEnergyBase(player,4)
                this.battle.cardManagers[player].mtgListing()
            break
            case 415: case 416: case 418: case 440:
                this.battle.addSpecificEnergyBase(player,5)
                this.battle.cardManagers[player].mtgListing()
            break
            case 420: case 422: case 423: case 424: case 441:
                this.battle.addSpecificEnergyBase(player,6)
                this.battle.cardManagers[player].mtgListing()
            break
            case 405:
                this.battle.addSpecificEnergyBase(player,3)
                this.battle.cardManagers[player].mtgListing()
                this.battle.overlayManager.overlays[15][player].active=true
                this.battle.overlayManager.overlays[15][player].activate([])
                this.battle.overlayManager.overlays[15][player].args[1]=2
            break
            case 410:
                this.battle.addSpecificEnergyBase(player,4)
                this.battle.cardManagers[player].mtgListing()
                this.getPlayer(player).gainMaxHP(10)
            break
            case 411:
                this.battle.addSpecificEnergyBase(player,4)
                this.battle.cardManagers[player].mtgListing()
                this.battle.itemManager.addItemSlots(3,player)
            break
            case 417:
                this.battle.addSpecificEnergyBase(player,5)
                this.battle.cardManagers[player].mtgListing()
                this.addSetRelic(2,player)
            break
            case 419:
                this.battle.addSpecificEnergyBase(player,5)
                this.battle.cardManagers[player].mtgListing()
                this.battle.overlayManager.overlays[119][player].active=true
                this.battle.overlayManager.overlays[119][player].activate([])
                this.battle.overlayManager.overlays[119][player].args[1]=3
            break
            case 421:
                this.battle.addSpecificEnergyBase(player,6)
                this.battle.cardManagers[player].mtgListing()
                this.battle.overlayManager.overlays[25][player].active=true
                this.battle.overlayManager.overlays[25][player].activate([0,[]])
                this.battle.overlayManager.overlays[25][player].activate([1,[{type:1,value:[2,2,12]}]])
            break
            case 425:
                this.battle.addCurrency(200,player)
                this.getPlayer(player).gainMaxHP(5)
                this.battle.cardManagers[player].randomEffect(0,2,[0])
            break
            case 454:
                this.addSetRelicMult(0,player,2)
            break
            case 458:
                this.battle.overlayManager.overlays[134][player].active=true
                this.battle.overlayManager.overlays[134][player].activate([])
            break
            case 459:
                this.battle.overlayManager.overlays[135][player].active=true
                this.battle.overlayManager.overlays[135][player].activate([0,0])
            break
            case 465:
                this.battle.overlayManager.overlays[140][player].active=true
                this.battle.overlayManager.overlays[140][player].activate([])
            break
            case 468:
                this.battle.overlayManager.overlays[141][player].active=true
                this.battle.overlayManager.overlays[141][player].activate([])
            break
            case 493:
                this.battle.overlayManager.overlays[169][player].active=true
                this.battle.overlayManager.overlays[169][player].activate([])
            break
            case 495:
                this.battle.overlayManager.overlays[62][player].active=true
                this.battle.overlayManager.overlays[62][player].activate()
            break
            case 497:
                this.battle.overlayManager.overlays[170][player].active=true
                this.battle.overlayManager.overlays[170][player].activate([0,0])
            break
            case 509:
                this.battle.overlayManager.overlays[171][player].active=true
                this.battle.overlayManager.overlays[171][player].activate([0,0])
            break
            case 510:
                this.battle.overlayManager.overlays[119][player].active=true
                this.battle.overlayManager.overlays[119][player].activate([])
                this.battle.overlayManager.overlays[119][player].args[1]=10
            break
            case 511:
                this.getPlayer(player).gainMaxHP(10)
                this.addSetRelic(4,player)
            break
            case 512:
                this.battle.cardManagers[player].drawAmount++
                this.battle.overlayManager.overlays[25][player].active=true
                this.battle.overlayManager.overlays[25][player].activate([0,[
                    {type:1,value:[0,0,0]},
                    {type:1,value:[0,0,0]},
                    {type:1,value:[0,0,0]},
                    {type:1,value:[0,0,0]},
                    {type:1,value:[0,1,0]},
                    {type:1,value:[0,1,0]},
                    {type:1,value:[0,1,0]},
                    {type:1,value:[0,1,0]},
                    {type:1,value:[0,2,0]},
                    {type:1,value:[0,2,0]},
                ]])
            break
            case 516:
                if(floor(random(0,2))==0){
                    this.battle.addCurrency(this.battle.currency.money[player],player)
                }else{
                    this.battle.loseCurrency(floor(this.battle.currency.money[player]/2),player)
                }
            break
            case 524:
                this.battle.overlayManager.overlays[187][player].active=true
                this.battle.overlayManager.overlays[187][player].activate([1])
            break
            case 525:
                this.battle.overlayManager.overlays[187][player].active=true
                this.battle.overlayManager.overlays[187][player].activate([2])
            break
            case 526:
                this.battle.overlayManager.overlays[187][player].active=true
                this.battle.overlayManager.overlays[187][player].activate([3])
            break
            case 527:
                this.battle.overlayManager.overlays[187][player].active=true
                this.battle.overlayManager.overlays[187][player].activate([4])
            break
            case 528:
                this.battle.overlayManager.overlays[187][player].active=true
                this.battle.overlayManager.overlays[187][player].activate([11])
            break
            case 529: case 910:
                this.battle.purchaseManager.costChange(player,-1,0.5)
            break
            case 531:
                this.battle.purchaseManager.rerollRare()
            break
            case 563:
                this.battle.overlayManager.overlays[91][player].active=true
                this.battle.overlayManager.overlays[91][player].activate()
            break
            case 581:
                this.battle.optionManagers[player].addOption(13)
            break
            case 584:
                this.getPlayer(player).gainMaxHP(2)
            break
            case 597:
                this.battle.overlayManager.overlays[78][player].active=true
                this.battle.overlayManager.overlays[78][player].activate()
            break
            case 598:
                this.battle.overlayManager.overlays[195][player].active=true
                this.battle.overlayManager.overlays[195][player].activate()
            break
            case 605:
                this.battle.purchaseManager.costChange(player,1,0.5)
            break
            case 606:
                this.battle.purchaseManager.costChange(player,2,0.5)
            break
            case 607:
                this.battle.purchaseManager.costChange(player,3,0.5)
            break
            case 610:
                this.battle.overlayManager.overlays[197][player].active=true
                this.battle.overlayManager.overlays[197][player].activate([0,0])
            break
            case 612: case 781:
                this.battle.overlayManager.overlays[15][player].active=true
                this.battle.overlayManager.overlays[15][player].activate([])
                this.battle.overlayManager.overlays[15][player].args[1]=4
            break
            case 622:
                this.getPlayer(player).gainMaxHP(40)
            break
            case 624:
                this.battle.loseEnergyBase(player)
            break
            case 631:
                this.getPlayer(player).gainMaxHP(3)
            break
            case 661: case 792: case 827:
                this.battle.cardManagers[player].drawAmount+=2
            break
            case 699: case 757:
                this.battle.optionManagers[player].addOption(14)
            break
            case 700: case 758:
                this.battle.optionManagers[player].addOption(15)
            break
            case 708:
                this.battle.overlayManager.overlays[211][player].active=true
                this.battle.overlayManager.overlays[211][player].activate([0,0])
            break
            case 726:
                this.battle.addCurrency(1500,player)
            break
            case 729:
                this.battle.overlayManager.overlays[25][player].active=true
                this.battle.overlayManager.overlays[25][player].activate([0,[
                    {type:1,value:[0,0,0]},
                    {type:1,value:[0,0,0]},
                    {type:1,value:[0,1,0]},
                    {type:1,value:[0,1,0]},
                    {type:1,value:[0,2,0]},
                ]])
            break
            case 738:
                this.battle.overlayManager.overlays[215][player].active=true
                this.battle.overlayManager.overlays[215][player].activate([])
                this.battle.overlayManager.overlays[215][player].args[1]=3
            break
            case 739:
                this.battle.overlayManager.overlays[119][player].active=true
                this.battle.overlayManager.overlays[119][player].activate([])
                this.battle.overlayManager.overlays[119][player].args[1]=4
            break
            case 740:
                this.battle.overlayManager.overlays[3][player].active=true
                this.battle.overlayManager.overlays[3][player].activate([0,3,6])
            break
            case 748:
                for(let a=0,la=4;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,30,[5])
                }
            break
            case 749:
                this.battle.overlayManager.overlays[103][player].active=true
                this.battle.overlayManager.overlays[103][player].activate([])
                this.battle.overlayManager.overlays[103][player].args[1]=4
            break
            case 756:
                this.battle.cardManagers[player].deck.basicEffect(1,1)
                this.battle.cardManagers[player].deck.basicEffect(1,2)
            break
            case 761:
                this.battle.overlayManager.overlays[15][player].active=true
                this.battle.overlayManager.overlays[15][player].activate([])
                this.battle.overlayManager.overlays[15][player].args[1]=2
            break
            case 763:
                this.battle.overlayManager.overlays[217][player].active=true
                this.battle.overlayManager.overlays[217][player].activate([])
            break
            case 765:
                for(let a=0,la=this.battle.itemManager.items[player].length;a<la;a++){
                    this.battle.itemManager.addRandomItem(player)
                }
            break
            case 767:
                this.battle.cardManagers[player].addRandomAbstract(0,0,0,0,0,[],[2])
            break
            case 768:
                this.battle.addCurrency(300,player)
            break
            case 769:
                this.battle.addCurrency(600,player)
                this.battle.cardManagers[player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+2,3])
            break
            case 770:
                this.addRandomRelic(player)
                this.addRandomRelic(player)
                this.battle.cardManagers[player].deck.add(findName('Strike',types.card),0,this.battle.player[player])
                this.battle.cardManagers[player].deck.add(findName('Defend',types.card),0,this.battle.player[player])
            break
            case 771:
                this.addRandomRelic(player)
                this.addRandomRelic(player)
                this.battle.cardManagers[player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+2,3])
            break
            case 772:
                this.battle.cardManagers[player].deck.basicEffect(2,1)
                this.battle.cardManagers[player].deck.basicEffect(2,2)
            break
            case 773:
                for(let a=0,la=4;a<la;a++){
                    this.battle.itemManager.addRandomItem(player)
                }
                this.battle.itemManager.addItemSlots(4,player)
            break
            case 774:
                for(let a=0,la=6;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,2,[0])
                }
            break
            case 779:
                this.battle.cardManagers[player].deck.allEffectArgs(95,[1,0,1])
            break
            case 790:
                this.battle.overlayManager.overlays[15][player].active=true
                this.battle.overlayManager.overlays[15][player].activate([])
                this.battle.overlayManager.overlays[15][player].args[1]=4
                this.battle.cardManagers[player].deck.add(findName('Folly',types.card),0,constants.playerNumber+2)
            break
            case 793:
                this.battle.addEnergyBase(player)
                this.battle.cardManagers[player].deck.add(findName('Enthralled',types.card),0,constants.playerNumber+2)
            break
            case 794:
                this.battle.optionManagers[player].addOption(17)
            break
            case 797:
                for(let a=0,la=2;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,30,[10])
                }
            break
            case 798:
                this.battle.cardManagers[player].randomEffect(0,30,[9])
            break
            case 799:
                this.battle.addEnergyBase(player)
                variants.prism=true
            break
            case 800:
                this.battle.overlayManager.overlays[104][player].active=true
                this.battle.overlayManager.overlays[104][player].activate([])
                this.battle.overlayManager.overlays[104][player].args[1]=4
            break
            case 802:
                this.battle.cardManagers[player].randomEffect(0,30,[4])
                this.battle.cardManagers[player].randomEffect(0,30,[5])
                this.battle.cardManagers[player].randomEffect(0,30,[6])
                this.battle.cardManagers[player].randomEffect(0,30,[9])
            break
            case 805:
                this.battle.overlayManager.overlays[25][player].active=true
                this.battle.overlayManager.overlays[25][player].activate([0,[]])
                for(let a=0,la=4;a<la;a++){
                    this.battle.overlayManager.overlays[25][player].activate([1,[{type:1,value:[0,2,12]}]])
                }
            break
            case 809:
                this.battle.optionManagers[player].addOption(18)
            break
            case 828:
                this.battle.overlayManager.overlays[219][player].active=true
                this.battle.overlayManager.overlays[219][player].activate([])
            break
            case 829:
                this.battle.optionManagers[player].addOption(19)
            break
            case 834:
                this.battle.overlayManager.overlays[25][player].active=true
                this.battle.overlayManager.overlays[25][player].activate([0,[]])
                for(let a=0,la=3;a<la;a++){
                    this.battle.overlayManager.overlays[25][player].activate([1,[{type:1,value:[0,2,1]}]])
                }
            break
            case 850:
                this.battle.addSpecificEnergyBase(player,0)
                this.battle.cardManagers[player].mtgListing()
                this.battle.overlayManager.overlays[104][player].active=true
                this.battle.overlayManager.overlays[104][player].activate([])
                this.battle.overlayManager.overlays[104][player].args[1]=2
            break
            case 852:
                this.battle.addSpecificEnergyBase(player,6)
                this.battle.cardManagers[player].mtgListing()
                this.battle.overlayManager.overlays[25][player].active=true
                this.battle.overlayManager.overlays[25][player].activate([0,[]])
                this.battle.overlayManager.overlays[25][player].activate([1,[{type:1,value:[0,2,12]}]])
            break
            case 853:
                this.battle.cardManagers[player].randomEffect(0,30,[1])
                this.battle.cardManagers[player].randomEffect(0,30,[2])
                this.battle.cardManagers[player].randomEffect(0,30,[3])
                this.battle.cardManagers[player].randomEffect(0,30,[10])
            break
            case 870:
                let nodes=this.battle.nodeManager.nodes.filter(node=>node.type==5&&node.reality==0)
                if(nodes.length>0){
                    randin(nodes).reality=6
                }
                nodes=this.battle.nodeManager.nodes.filter(node=>node.type==5&&node.reality==5)
                if(nodes.length>0){
                    randin(nodes).reality=6
                }
            break
            case 878:
                this.battle.cardManagers[player].randomEffect(0,30,[1])
                this.battle.cardManagers[player].randomEffect(0,30,[2])
                this.battle.cardManagers[player].randomEffect(0,30,[3])
                this.battle.cardManagers[player].randomEffect(0,30,[4])
                this.battle.cardManagers[player].randomEffect(0,30,[5])
                this.battle.cardManagers[player].randomEffect(0,30,[6])
                this.battle.cardManagers[player].randomEffect(0,30,[9])
                this.battle.cardManagers[player].randomEffect(0,30,[10])
            break
            case 881:
                this.battle.cardManagers[player].deck.removeAbstract(10,[1])
                this.battle.cardManagers[player].deck.removeAbstract(10,[2])
            break
            case 894:
                this.battle.overlayManager.overlays[25][player].active=true
                this.battle.overlayManager.overlays[25][player].activate([0,[
                    {type:1,value:[0,0,0]},
                    {type:1,value:[0,1,0]},
                    {type:1,value:[0,2,0]},
                ]])
            break
            case 898:
                this.battle.cardManagers[player].deck.allEffectArgs(95,[2,0,2])
            break
            case 907:
                for(let a=0,la=100;a<la;a++){
                    if(this.battle.cardManagers[player].deck.numberAbstract(29,[[1]])>0){
                        this.battle.cardManagers[player].deck.removeAbstract(10,[1])
                        this.battle.cardManagers[player].deck.add(findName('Defend',types.card),0,this.battle.player[player])
                        this.detail[907][player]++
                    }else{
                        break
                    }
                }
            break

            //mark a
        }
        switch(type){
            case 529:
                this.loseRelic(type,player)
            break
            default:
                this.reactivate(type,player)
            break
        }
    }
    lose(type,player){
        switch(type){
            case 5:
                this.getPlayer(player).loseMaxHP(6)
            break
            case 16:
                this.getPlayer(player).loseMaxHP(10)
            break
            case 29:
                this.getPlayer(player).loseMaxHP(16)
            break
            case 30:
                //this.battle.currency.money[player]-=500
                //this.battle.currency.money[player]-=600
                this.battle.loseCurrency(600,player)
            break
            case 32:
                this.battle.cardManagers[player].randomEffect(0,3,[1])
                this.battle.cardManagers[player].randomEffect(0,3,[1])
            break
            case 33:
                this.battle.cardManagers[player].randomEffect(0,3,[2])
                this.battle.cardManagers[player].randomEffect(0,3,[2])
            break
            case 34:
                this.battle.cardManagers[player].randomEffect(0,3,[3])
                this.battle.cardManagers[player].randomEffect(0,3,[3])
            break
            case 35:
                this.battle.cardManagers[player].randomEffect(0,3,[4])
                this.battle.cardManagers[player].randomEffect(0,3,[4])
            break
            case 47:
                this.battle.optionManagers[player].removeOption(3)
            break
            case 58:
                this.battle.optionManagers[player].removeOption(4)
            break
            case 59:
                this.battle.optionManagers[player].removeOption(5)
            break
            case 60:
                this.battle.optionManagers[player].removeOption(6)
            break
            case 62:
                this.battle.optionManagers[player].removeOption(7)
            break
            case 67:
                this.battle.itemManager.removeItemSlots(2,player)
            break
            case 77:
                this.battle.itemManager.effectiveness[player]/=2
            break
            case 97:
                this.battle.purchaseManager.costChange(player,0,2)
            break
            case 102:
                this.battle.overlayManager.overlays[3][player].takable--
            break
            case 110:
                for(let a=0,la=6;a<la;a++){
                    this.battle.purchaseManager.editSelf(player,1+a,1)
                }
            break
            case 123: case 428:
                this.battle.cardManagers[player].deck.unDuplicate()
            break
            case 125:
                this.getPlayer(player).loseMaxHP(10)
            break
            case 127:
                for(let a=0,la=3;a<la;a++){
                    this.loseRandomRelic(player)
                }
                this.battle.cardManagers[player].deck.removeAbstract(1,[findName('Hoarding',types.card)])
            break
            case 130: case 429:
                this.battle.cardManagers[player].deck.unInnate(-1)
            break
            case 132:
                this.battle.loseEnergyBase(player)
                this.battle.optionManagers[player].addOption(1)
            break
            case 133:
                this.battle.loseEnergyBase(player)
                this.battle.optionManagers[player].addOption(2)
            break
            case 134:
                this.battle.loseEnergyBase(player)
                this.battle.cardManagers[player].deck.removeAbstract(2,[[6]])
                this.battle.cardManagers[player].deck.removeAbstract(2,[[6]])
            break
            case 131: case 135: case 136: case 137: case 138: case 140: case 141: case 142: case 144: case 145:
            case 146: case 147: case 148: case 170: case 222: case 228: case 234: case 242: case 243: case 280:
            case 281: case 282: case 284: case 285: case 286: case 287: case 288: case 289: case 306: case 335:
            case 339: case 340: case 347: case 358: case 451: case 460: case 466: case 506: case 507: case 514:
            case 523: case 609: case 616: case 617: case 692: case 731: case 732: case 744: case 759: case 762:
            case 776: case 804: case 815: case 816: case 820: case 875:
                //mark e
                this.battle.loseEnergyBase(player)
            break
            case 139:
                this.battle.loseEnergyBase(player)
                this.battle.cardManagers[player].drawAmount++
            break
            case 143:
                this.battle.loseEnergyBase(player)
                this.getPlayer(player).gainMaxHP(10)
            break
            case 151:
                for(let a=0,la=6;a<la;a++){
                    this.battle.cardManagers[player].deck.unRemove()
                }
            break
            case 154:
                this.battle.cardManagers[player].allEffect(0,108)
            break
            case 155:
                this.battle.cardManagers[player].drawAmount--
            break
            case 156:
                this.battle.cardManagers[player].drawAmount-=3
            break
            case 157:
                this.battle.itemManager.effectiveness[player]/=5
            break
            case 159:
                this.battle.itemManager.loseRandomRelic(player)
                this.battle.loseCurrency(300,player)
                this.getPlayer(player).loseMaxHP(10)
                this.battle.cardManagers[player].deck.removeAbstract(3,[2])
                this.battle.cardManagers[player].randomEffect(0,3,[0])
            break
            case 160:
                this.getPlayer(player).loseMaxHP(50)
            break
            case 166:
                if(this.battle.eventManagers[player].listing.event.includes(findName('Great Recession',types.event))){
                    this.battle.eventManagers[player].listing.event.splice(this.battle.eventManagers[player].listing.event.indexOf(findName('Great Recession',types.event)),1)
                }
            break
            case 168:
                this.getPlayer(player).loseMaxHP(1)
            break
            case 181:
                for(let a=0,la=2;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,31,[1])
                }
            break
            case 182:
                for(let a=0,la=2;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,31,[2])
                }
            break
            case 183:
                for(let a=0,la=2;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,31,[3])
                }
            break
            case 184:
                this.battle.cardManagers[player].randomEffect(0,31,[4])
            break
            case 185:
                this.battle.cardManagers[player].randomEffect(0,31,[5])
            break
            case 186:
                this.battle.cardManagers[player].randomEffect(0,31,[6])
            break
            case 201:
                this.detail[201][player]=min(this.detail[201][player],16*this.active[201][player+1])
            break
            case 211:
                for(let a=0,la=this.relics.length;a<la;a++){
                    if(this.relics[a].player==player&&this.active[this.relics[a].type][player+1]>0&&this.relics[a].type!=0){
                        this.addRelic(this.relics[a].type,player)
                        a=la
                    }
                }
            break
            case 213:
                this.battle.addEnergyBase(player)
            break
            case 214:
                this.battle.addEnergyBase(player)
                for(let a=0,la=5;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,2,[0])
                }
            break
            case 215: case 740:
                this.battle.cardManagers[player].deck.removeAbstract(4,[constants.playerNumber+4])
            break
            case 216:
                this.battle.purchaseManager.costChange(player,1,-1)
            break
            case 217:
                let list=[]
                for(let a=0,la=this.relics.length;a<la;a++){
                    if(this.relics[a].player==player&&this.active[this.relics[a].type][player+1]>0&&this.relics[a].type!=0){
                        list.push(a)
                    }
                }
                if(list.length>0){
                    let type=this.relics[list[floor(random(0,list.length))]].type
                    this.addRelic(type,player)
                }
            break
            case 223:
                this.battle.cardManagers[player].deck.allEffectArgs(40,[-1,99])
            break
            case 226:
                this.battle.loseEnergyBase(player)
                for(let a=0,la=3;a<la;a++){
                    this.returnLostRelic(player)
                }
            break
            case 230:
                for(let a=0,la=this.relics.length;a<la;a++){
                    if(this.relics[a].player==player&&this.relics[a].type!=230&&this.active[this.relics[a].type][player+1]==0&&this.relics[a].type!=0){
                        this.addRelic(this.relics[a].type,player)
                        a=la
                    }
                }
            break
            case 244:
                this.battle.optionManagers[player].removeOption(9)
            break
            case 247:
                this.battle.cardManagers[player].deck.removeAbstract(5,[0,4])
            break
            case 254:
                this.battle.optionManagers[player].removeOption(10)
            break
            case 265:
                this.battle.optionManagers[player].removeOption(11)
            break
            case 267:
                this.battle.purchaseManager.costChange(player,2,-1)
            break
            case 268:
                this.battle.purchaseManager.costChange(player,3,-1)
            break
            case 269:
                this.battle.purchaseManager.costChange(player,4,2)
            break
            case 270:
                //this.battle.purchaseManager.costChange(player,9,2)
                this.battle.purchaseManager.costChange(player,10,2)
            break
            case 271:
                //this.battle.purchaseManager.costChange(player,10,2)
                this.battle.purchaseManager.costChange(player,11,2)
            break
            case 272:
                //this.battle.purchaseManager.costChange(player,11,2)
                this.battle.purchaseManager.costChange(player,12,2)
            break
            case 273:
                //this.battle.purchaseManager.costChange(player,12,2)
                this.battle.purchaseManager.costChange(player,13,2)
            break
            case 275:
                this.battle.cardManagers[player].deck.unInnate(1)
            break
            case 276:
                this.battle.cardManagers[player].deck.unInnate(2)
            break
            case 277:
                this.battle.cardManagers[player].deck.unInnate(3)
            break
            case 278:
                this.battle.cardManagers[player].deck.unInnate(4)
            break
            case 283:
                this.battle.loseEnergyBase(player)
                this.battle.addCurrency(600,player)
            break
            case 290:
                this.battle.optionManagers[player].removeOption(12)
                this.battle.optionManagers[player].addOption(2)
            break
            case 291:
                for(let a=0,la=5;a<la;a++){
                    this.battle.cardManagers[player].deck.removeAbstract(8,[2,2])
                }
            break
            case 294:
                for(let a=0,la=10;a<la;a++){
                    this.battle.cardManagers[player].deck.randomEffect(47,[0])
                }
            break
            case 297:
                this.battle.cardManagers[player].deck.unTrioEdition(6)
            break
            case 300:
                this.battle.purchaseManager.costChange(player,5,2)
            break
            case 301:
                this.battle.purchaseManager.costChange(player,6,2)
            break
            case 302:
                this.battle.purchaseManager.costChange(player,14,2)
            break
            case 303:
                this.battle.purchaseManager.costChange(player,15,2)
            break
            case 304:
                this.battle.purchaseManager.costChange(player,16,2)
            break
            case 305:
                this.battle.purchaseManager.costChange(player,17,2)
            break
            case 312:
                this.battle.cardManagers[player].randomEffect(0,3,[11])
                this.battle.cardManagers[player].randomEffect(0,3,[11])
            break
            case 313:
                this.battle.cardManagers[player].deck.unInnate(11)
            break
            case 337:
                this.battle.loseEnergyBase(player)
                this.battle.cardManagers[player].deck.unRemoveDupes()
            break
            case 345:
                this.battle.loseEnergyBase(player)
                this.battle.purchaseManager.costChange(player,14,0.5)
                this.battle.purchaseManager.costChange(player,15,0.5)
                this.battle.purchaseManager.costChange(player,16,0.5)
                this.battle.purchaseManager.costChange(player,17,0.5)
            break
            case 388:
                for(let a=0,la=this.battle.itemManager.items[player].length;a<la;a++){
                    this.battle.itemManager.loseRandom(player)
                }
            break
            case 390:
                this.battle.loseSpecificEnergyBase(player,0)
                this.battle.cardManagers[player].mtgListing()
                for(let a=0,la=5;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,3,[0])
                }
            break
            case 391: case 392: case 393: case 394: case 435:
                this.battle.loseSpecificEnergyBase(player,0)
                this.battle.cardManagers[player].mtgListing()
            break
            case 395: case 396: case 397: case 398: case 399: case 436: case 854:
                this.battle.loseSpecificEnergyBase(player,1)
                this.battle.cardManagers[player].mtgListing()
            break
            case 400: case 401: case 402: case 403: case 404: case 437:
                this.battle.loseSpecificEnergyBase(player,2)
                this.battle.cardManagers[player].mtgListing()
            break
            case 406: case 407: case 408: case 409: case 438:
                this.battle.loseSpecificEnergyBase(player,3)
                this.battle.cardManagers[player].mtgListing()
            break
            case 412: case 413: case 414: case 439: case 851:
                this.battle.loseSpecificEnergyBase(player,4)
                this.battle.cardManagers[player].mtgListing()
            break
            case 415: case 416: case 418: case 440:
                this.battle.loseSpecificEnergyBase(player,5)
                this.battle.cardManagers[player].mtgListing()
            break
            case 420: case 421: case 422: case 423: case 424: case 441:
                this.battle.loseSpecificEnergyBase(player,6)
                this.battle.cardManagers[player].mtgListing()
            break
            case 405:
                this.battle.loseSpecificEnergyBase(player,3)
                this.battle.cardManagers[player].mtgListing()
                this.battle.cardManagers[player].deck.unRemove()
                this.battle.cardManagers[player].deck.unRemove()
            break
            case 410:
                this.battle.loseSpecificEnergyBase(player,4)
                this.battle.cardManagers[player].mtgListing()
                this.getPlayer(player).loseMaxHP(10)
            break
            case 411:
                this.battle.loseSpecificEnergyBase(player,4)
                this.battle.cardManagers[player].mtgListing()
                this.battle.itemManager.removeItemSlots(3,player)
            break
            case 417:
                this.battle.loseSpecificEnergyBase(player,5)
                this.battle.cardManagers[player].mtgListing()
                this.loseSetRelic(2,player)
            break
            case 419:
                this.battle.loseSpecificEnergyBase(player,5)
                this.battle.cardManagers[player].mtgListing()
                this.battle.cardManagers[player].allEffect(0,108)
            break
            case 421:
                this.battle.loseSpecificEnergyBase(player,6)
                this.battle.cardManagers[player].mtgListing()
                this.battle.cardManagers[player].deck.removeAbstract(8,[2,2])
            break
            case 425:
                this.battle.loseCurrency(200,player)
                this.getPlayer(player).loseMaxHP(5)
                this.battle.cardManagers[player].randomEffect(0,3,[0])
            break
            case 454:
                this.loseSetRelicMult(0,player,2)
            break
            case 459:
                this.battle.cardManagers[player].deck.removeAbstract(0,[this.detail[459][player]])
            break
            case 465:
                this.battle.cardManagers[player].deck.unRemove()
            break
            case 468:
                this.battle.relicManager.loseRelic(this.detail[468][player],player)
            break
            case 495:
                this.battle.cardManagers[player].deck.unCostDown(3,[1])
            break
            case 497:
                this.battle.cardManagers[player].deck.removeAbstract(0,[this.detail[497][player]])
            break
            case 509:
                this.battle.cardManagers[player].deck.unInnateExpense(-1)
            break
            case 510:
                for(let a=0,la=10;a<la;a++){
                    this.battle.cardManagers[player].addRandomAbstract(0,0,0,0,0,[],[3])
                }
            break
            case 511:
                this.getPlayer(player).loseMaxHP(10)
                this.loseSetRelic(4,player)
            break
            case 512:
                this.battle.cardManagers[player].drawAmount--
                let point=this.battle.cardManagers[player].deck.cards.length
                for(let a=0,la=10;a<la;a++){
                    if(point-1-a>=0){
                        this.battle.cardManagers[player].deck.remove(point-1-a)
                    }
                }
            break
            case 531:
                this.battle.purchaseManager.rerollRareReverse()
            break
            case 563:
                this.battle.cardManagers[player].deck.unArbitrary(-1,4)
            break
            case 581:
                this.battle.optionManagers[player].removeOption(13)
            break
            case 584:
                this.getPlayer(player).loseMaxHP(2)
            break
            case 586:
                this.battle.cardManagers[player].deck.copySelf(this.battle.cardManagers[player].deck.cards.length-1)
            break
            case 597:
                this.battle.cardManagers[player].deck.unTrioEdition(4)
            break
            case 598:
                this.battle.cardManagers[player].deck.unDuoEdition(4)
            break
            case 605:
                this.battle.purchaseManager.costChange(player,1,2)
            break
            case 606:
                this.battle.purchaseManager.costChange(player,2,2)
            break
            case 607:
                this.battle.purchaseManager.costChange(player,3,2)
            break
            case 610:
                this.battle.cardManagers[player].deck.unDoubleEffect(1)
            break
            case 612: case 781:
                for(let a=0,la=4;a<la;a++){
                    this.battle.cardManagers[player].deck.unRemove()
                }
            break
            case 622:
                this.getPlayer(player).loseMaxHP(40)
            break
            case 624:
                this.battle.addEnergyBase(player)
            break
            case 631:
                this.getPlayer(player).loseMaxHP(3)
            break
            case 661: case 792: case 827:
                this.battle.cardManagers[player].drawAmount-=2
            break
            case 699: case 757:
                this.battle.optionManagers[player].removeOption(14)
            break
            case 700: case 758:
                this.battle.optionManagers[player].removeOption(15)
            break
            case 708:
                this.battle.cardManagers[player].deck.unTripleEffect(1)
            break
            case 726:
                this.battle.loseCurrency(1500,player)
            break
            case 729:
                let point729=this.battle.cardManagers[player].deck.cards.length
                for(let a=0,la=5;a<la;a++){
                    if(point729-1-a>=0){
                        this.battle.cardManagers[player].deck.remove(point729-1-a)
                    }
                }
            break
            case 738:
                for(let a=0,la=3;a<la;a++){
                    this.battle.cardManagers[player].addRandomAbstract(0,0,0,0,0,[],[3])
                }
            break
            case 739:
                for(let a=0,la=4;a<la;a++){
                    this.battle.cardManagers[player].addRandomAbstract(0,0,0,0,0,[],[3])
                }
            break
            case 748:
                for(let a=0,la=4;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,31,[5])
                }
            break
            case 749:
                for(let a=0,la=4;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,3,[0])
                }
            break
            case 756:
                this.battle.cardManagers[player].deck.add(findName('Strike',types.card),0,this.battle.player[player])
                this.battle.cardManagers[player].deck.add(findName('Defend',types.card),0,this.battle.player[player])
            break
            case 761:
                this.battle.cardManagers[player].deck.unRemove()
                this.battle.cardManagers[player].deck.unRemove()
            break
            case 763:
                this.battle.cardManagers[player].deck.unInnateRetain(-1)
            break
            case 765:
                for(let a=0,la=this.battle.itemManager.items[player].length;a<la;a++){
                    this.battle.itemManager.loseRandom(player)
                }
            break
            case 767:
                this.battle.cardManagers[player].deck.removeAbstract(3,[2])
            break
            case 768:
                this.battle.loseCurrency(300,player)
            break
            case 769:
                this.battle.loseCurrency(600,player)
                this.battle.cardManagers[player].deck.removeAbstract(2,[[6]])
            break
            case 770:
                this.loseRandomRelic(player)
                this.loseRandomRelic(player)
                this.battle.cardManagers[player].deck.removeAbstract(10,[1])
                this.battle.cardManagers[player].deck.removeAbstract(10,[2])
            break
            case 771:
                this.loseRandomRelic(player)
                this.loseRandomRelic(player)
                this.battle.cardManagers[player].deck.removeAbstract(2,[[6]])
            break
            case 772:
                this.battle.cardManagers[player].deck.basicEffect(3,1)
                this.battle.cardManagers[player].deck.basicEffect(3,2)
            break
            case 773:
                this.battle.itemManager.removeItemSlots(4,player)
                for(let a=0,la=4;a<la;a++){
                    this.battle.itemManager.loseRandom(player)
                }
            break
            case 774:
                for(let a=0,la=6;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,3,[0])
                }
            break
            case 779:
                this.battle.cardManagers[player].deck.allEffectArgs(95,[1,1,0])
            break
            case 790:
                for(let a=0,la=4;a<la;a++){
                    this.battle.cardManagers[player].deck.unRemove()
                }
                //this.battle.cardManagers[player].deck.removeAbstract(1,[findName('Folly',types.card)])
                //can't remove folly lol
            break
            case 793:
                this.battle.loseEnergyBase(player)
                this.battle.cardManagers[player].deck.removeAbstract(1,[findName('Enthralled',types.card)])
            break
            case 794:
                this.battle.optionManagers[player].removeOption(17)
            break
            case 797:
                for(let a=0,la=2;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,31,[10])
                }
            break
            case 798:
                this.battle.cardManagers[player].randomEffect(0,31,[9])
            break
            case 799:
                this.battle.loseEnergyBase(player)
                variants.prism=false
            break
            case 800:
                for(let a=0,la=4;a<la;a++){
                    if(this.battle.cardManagers[player].deck.numberAbstract(19,[2])>0){
                        this.battle.cardManagers[player].deck.randomEffect(47,[0])
                    }else{
                        this.battle.cardManagers[player].deck.randomEffect(3,[0])
                    }
                }
            break
            case 802:
                this.battle.cardManagers[player].randomEffect(0,31,[4])
                this.battle.cardManagers[player].randomEffect(0,31,[5])
                this.battle.cardManagers[player].randomEffect(0,31,[6])
                this.battle.cardManagers[player].randomEffect(0,31,[9])
            break
            case 805:
                for(let a=0,la=4;a<la;a++){
                    this.battle.cardManagers[player].deck.removeAbstract(3,[2])
                }
            break
            case 809:
                this.battle.optionManagers[player].removeOption(18)
            break
            case 828:
                for(let a=0,la=3;a<la;a++){
                    this.battle.cardManagers[player].deck.unRemove()
                }
            break
            case 829:
                this.battle.optionManagers[player].removeOption(19)
            break
            case 834:
                for(let a=0,la=3;a<la;a++){
                    this.battle.cardManagers[player].deck.removeAbstract(11,[2,0])
                }
            break
            case 850:
                this.battle.loseSpecificEnergyBase(player,0)
                this.battle.cardManagers[player].mtgListing()
                for(let a=0,la=2;a<la;a++){
                    if(this.battle.cardManagers[player].deck.numberAbstract(19,[2])>0){
                        this.battle.cardManagers[player].deck.randomEffect(47,[0])
                    }else{
                        this.battle.cardManagers[player].deck.randomEffect(3,[0])
                    }
                }
            break
            case 852:
                this.battle.loseSpecificEnergyBase(player,6)
                this.battle.cardManagers[player].mtgListing()
                this.battle.cardManagers[player].deck.removeAbstract(3,[2])
            break
            case 853:
                this.battle.cardManagers[player].randomEffect(0,31,[1])
                this.battle.cardManagers[player].randomEffect(0,31,[2])
                this.battle.cardManagers[player].randomEffect(0,31,[3])
                this.battle.cardManagers[player].randomEffect(0,31,[10])
            break
            case 870:
                let bounce=0
                this.battle.nodeManager.nodes.filter(node=>node.type==5&&node.reality==6).forEach(node=>{
                    node.reality=bounce++%2*5
                    if(node.reality==0){
                        node.realityConstruct()
                    }
                })
            break
            case 878:
                this.battle.cardManagers[player].randomEffect(0,31,[1])
                this.battle.cardManagers[player].randomEffect(0,31,[2])
                this.battle.cardManagers[player].randomEffect(0,31,[3])
                this.battle.cardManagers[player].randomEffect(0,31,[10])
                this.battle.cardManagers[player].randomEffect(0,31,[4])
                this.battle.cardManagers[player].randomEffect(0,31,[5])
                this.battle.cardManagers[player].randomEffect(0,31,[6])
                this.battle.cardManagers[player].randomEffect(0,31,[9])
            break
            case 881:
                this.battle.cardManagers[player].deck.add(findName('Strike',types.card),0,this.battle.player[player])
                this.battle.cardManagers[player].deck.add(findName('Defend',types.card),0,this.battle.player[player])
            break
            case 894:
                let point894=this.battle.cardManagers[player].deck.cards.length
                for(let a=0,la=3;a<la;a++){
                    if(point894-1-a>=0){
                        this.battle.cardManagers[player].deck.remove(point894-1-a)
                    }
                }
            break
            case 898:
                this.battle.cardManagers[player].deck.allEffectArgs(95,[2,2,0])
            break
            case 907:
                for(let a=0,la=this.detail[907][player];a<la;a++){
                    this.battle.cardManagers[player].deck.removeAbstract(10,[2])
                    this.battle.cardManagers[player].deck.add(findName('Strike',types.card),0,this.battle.player[player])
                }
            break
            case 910:
                this.battle.purchaseManager.costChange(player,-1,2)
            break

            //mark l
        }
        this.deactivate(type,player)
        this.lost[player].push(type)
    }
    sellEffect(type,player){
        switch(type){
            case 236:
                this.addRandomRelic(player)
            break
            case 604:
                this.battle.nodeManager.freeMove[0]++
            break
        }
    }
    deactivate(type,player){
        if(this.active[type][player+1]<=0){
            for(let a=0,la=this.relics.length;a<la;a++){
                if(this.relics[a].type==type){
                    this.relics[a].active=false
                }
            }
        }
    }
    reactivate(type,player){
        if(this.active[type][player+1]>0){
            for(let a=0,la=this.relics.length;a<la;a++){
                if(this.relics[a].type==type){
                    this.relics[a].active=true
                }
            }
        }
    }
    loseRandomRelic(player){
        //let possible=[]
        let possible=[[],[]]
        for(let a=0,la=this.relics.length;a<la;a++){
            if(this.relics[a].player==player&&this.active[this.relics[a].type][player+1]>0&&this.relics[a].active&&this.relics[a].type>0){
                if(this.relics[a].rarity!=4){
                    possible[0].push(this.relics[a].type)
                }
                possible[1].push(this.relics[a].type)
            }
        }
        for(let a=0,la=possible.length;a<la;a++){
            if(possible[a].length>0){
                this.loseRelic(randin(possible[a]),player)
                break
                //this.loseRelic(possible[floor(random(0,possible.length))],player)
            }
        }
    }
    /*loseRandomRelic(player){
        let list=[]
        for(let a=1,la=this.active.length;a<la;a++){
            if(this.active[a][player+1]>0){
                list.push(a)
            }
        }
        if(list.filter(a=>types.relic[a].rarity!=4).length>0){
            let index=randin(list.filter(a=>types.relic[a].rarity!=4))
            this.active[index][0]-=1
            this.active[index][player+1]-=1
            this.lose(index,player)
        }else if(list.length>0){
            //let index=list[floor(random(0,list.length))]
            let index=randin(list)
            this.active[index][0]-=1
            this.active[index][player+1]-=1
            this.lose(index,player)
        }
    }*/
    clearRelicsSin(player){
        for(let a=0,la=this.relics.length;a<la;a++){
            if(this.relics[a].player==player&&this.relics[a].rarity!=4&&this.active[this.relics[a].type][player+1]>0&&this.relics[a].active&&this.relics[a].type>0){
                for(let b=0,lb=this.active[this.relics[a].type][player+1];b<lb;b++){
                    this.active[this.relics[a].type][0]-=1
                    this.active[this.relics[a].type][player+1]-=1
                    this.sinners.push([this.relics[a].type,player])
                    this.deactivate(this.relics[a].type,player)
                }
            }
        }
    }
    returnRelicsSin(){
        for(let a=0,la=this.sinners.length;a<la;a++){
            this.active[this.sinners[a][0]][0]++
            this.active[this.sinners[a][0]][this.sinners[a][1]+1]++
            this.reactivate(this.sinners[a][0],this.sinners[a][1])
        }
        this.sinners=[]
    }
    rollEdition(roll,player){
        //return this.battle.relicManager.hasRelic(213,this.player)?0:roll==0?6:roll==1?5:roll==2?4:roll>=3&&roll<=5?3:roll>=6&&roll<=8?2:roll>=9&&roll<=11?1:this.battle.relicManager.hasRelic(322,this.player)&&roll>=12&&roll<=11+this.battle.relicManager.active[322][this.player+1]*12?8:0
        return this.battle.relicManager.hasRelic(213,player)?0:roll==0?4:roll==1?5:roll==2?6:roll==3?9:roll>=4&&roll<=6?1:roll>=7&&roll<=9?2:roll>=10&&roll<=12?3:roll>=13&&roll<=15?10:this.battle.relicManager.hasRelic(322,this.player)&&roll>=16&&roll<=15+this.battle.relicManager.active[322][this.player+1]*8?8:0
    }
    hasRelic(type,player=-1){
        return type>=0?this.active[type][player+1]>0:false
    }
    getPlayer(id){
        return this.battle.combatantManager.combatants[this.battle.combatantManager.getPlayerCombatantIndex(id)]
    }
    activate(type,args){
        let pl
        switch(type){
            case 0://start of general turn [turn,class]
                switch(args[0]){
                    case 1:
                        for(let a=0,la=this.battle.players;a<la;a++){
                            pl=this.getPlayer(a)
                            if(this.active[6][a+1]>0){
                                pl.statusEffect('Strength',this.active[6][a+1])
                            }
                            if(this.active[7][a+1]>0){
                                pl.statusEffect('Dexterity',this.active[7][a+1])
                            }
                            if(this.active[21][a+1]>0){
                                pl.statusEffect('Buffer',this.active[21][a+1])
                            }
                            if(this.active[31][a+1]>0){
                                pl.statusEffect('Vigor',8*this.active[31][a+1])
                            }
                            if(this.active[36][a+1]>0){
                                pl.addBlock(10*this.active[36][a+1])
                            }
                            if(this.active[45][a+1]>0&&args[1]==2){
                                pl.heal(pl.base.life)
                            }
                            if(this.active[57][a+1]>0){
                                pl.statusEffect('Armor',6*this.active[57][a+1])
                            }
                            if(this.active[60][a+1]>0){
                                pl.statusEffect('Strength',this.detail[60][a])
                            }
                            if(this.active[61][a+1]>0){
                                pl.statusEffect('Counter All Combat',3*this.active[61][a+1])
                            }
                            if(this.active[86][a+1]>0){
                                pl.statusEffect('Free Attack',this.active[86][a+1])
                            }
                            if(this.active[89][a+1]>0){
                                pl.statusEffect('Take Half Damage',2*this.active[89][a+1])
                            }
                            if(this.active[111][a+1]>0&&args[1]!=2){
                                this.detail[111][a]++
                                if(this.detail[111][a]<=3){
                                    this.battle.combatantManager.allEffect(2,[1])
                                }
                                if(this.detail[111][a]>=3){
                                    this.loseRelic(111,a)
                                }
                            }
                            if(this.active[149][a+1]>0){
                                pl.statusEffect('Free Card',6*this.active[149][a+1])
                            }
                            if(this.active[188][a+1]>0){
                                if(floor(random(0,10))==0){
                                    this.loseRelic(188,a)
                                }else{
                                    pl.statusEffect('Strength',3*this.active[188][a+1])
                                }
                            }
                            if(this.active[200][a+1]>0){
                                pl.statusEffect('Strength',this.active[200][a+1]*floor(this.total[a]/10))
                            }
                            if(this.active[201][a+1]>0&&this.detail[201][a]>0){
                                pl.statusEffect('Vigor',this.detail[201][a])
                                this.detail[201][a]--
                            }
                            if(this.active[209][a+1]>0){
                                pl.statusEffect('Strength',2*this.active[209][a+1]*floor(this.battle.currency.money[a]/500))
                            }
                            if(this.active[222][a+1]>0){
                                pl.statusEffect('Return Buffer',this.active[222][a+1])
                            }
                            if(this.active[224][a+1]>0){
                                pl.statusEffect('Conditioning',this.active[224][a+1])
                            }
                            if(this.active[239][a+1]>0){
                                for(let b=0,lb=this.active[239][a+1];b<lb;b++){
                                    this.battle.itemManager.addItem(findName(['Cream Paper','Pink Paper'][floor(random(0,2))],types.item),a)
                                }
                            }
                            if(this.active[242][a+1]>0){
                                pl.statusEffect('Miss',2*this.active[242][a])
                            }
                            if(this.active[228][a+1]>0){
                                pl.statusEffect('Anti-Control',this.active[228][a+1])
                            }
                            if(this.active[256][a+1]>0){
                                pl.statusEffect('Fragile Damage Up',this.active[256][a+1]*2)
                            }
                            if(this.active[320][a+1]>0){
                                pl.statusEffect('Strength',this.active[320][a+1]*this.battle.cardManagers[a].deck.numberAbstract(4,[[6]]))
                            }
                            if(this.active[328][a+1]>0){
                                pl.statusEffect('Single Attack Mortal',3*this.active[328][a+1])
                            }
                            if(this.active[329][a+1]>0){
                                pl.statusEffect('Single Attack Remove Block',this.active[329][a+1])
                            }
                            if(this.active[334][a+1]>0){
                                pl.statusEffect('Free Defense',this.active[334][a+1])
                            }
                            if(this.active[355][a+1]>0){
                                pl.statusEffect('Double Damage',this.active[355][a+1])
                            }
                            if(this.active[358][a+1]>0){
                                pl.statusEffect('Colorless Cost Up',this.active[358][a+1])
                            }
                            if(this.active[400][a+1]>0){
                                pl.statusEffect('Free Card',this.active[400][a+1])
                            }
                            if(this.active[408][a+1]>0){
                                pl.statusEffect('Triple Damage',this.active[408][a])
                            }
                            if(this.active[412][a+1]>0){
                                pl.statusEffect('Armor',3*this.active[412][a+1])
                            }
                            if(this.active[418][a+1]>0){
                                pl.statusEffect('Strength',2*this.active[418][a+1])
                            }
                            if(this.active[382][a+1]>0){
                                pl.statusEffect('Skill Cost Down',this.active[382][a+1])
                            }
                            if(this.active[435][a+1]>0){
                                pl.statusEffect('Colorless Neutral Convert',999)
                            }
                            if(this.active[436][a+1]>0){
                                pl.statusEffect('Block Up',2*this.active[436][a+1])
                            }
                            if(this.active[445][a+1]>0){
                                pl.statusEffect('Single Attack Weak',2*this.active[445][a+1])
                            }
                            if(this.active[455][a+1]>0){
                                pl.statusEffect('Lasting Single Counter',12*this.active[455][a+1])
                            }
                            if(this.active[460][a+1]>0){
                                pl.statusEffect('Damage Down',this.active[460][a+1])
                                pl.statusEffect('Block Down',this.active[460][a+1])
                            }
                            if(this.active[502][a+1]>0){
                                if(floor(random(0,3))==0){
                                    pl.statusEffect('Strength',3*this.active[502][a+1])
                                }else if(floor(random(0,2))==0){
                                    pl.statusEffect('Armor',10*this.active[502][a+1])
                                }else{
                                    this.battle.addCurrency(50*this.active[502][a+1],a)
                                }
                            }
                            if(this.active[520][a+1]>0){
                                pl.statusEffect('Vigor',ceil((pl.base.life-pl.life)*0.5*this.active[520][a+1]))
                            }
                            if(this.active[535][a+1]>0){
                                pl.statusEffect('Strength',3*this.active[535][a+1])
                            }
                            if(this.active[536][a+1]>0){
                                pl.statusEffect('Dexterity',3*this.active[536][a+1])
                            }
                            if(this.active[537][a+1]>0){
                                pl.statusEffect('Single Attack No Block',this.active[537][a+1])
                            }
                            if(this.active[122][a+1]>0){
                                pl.statusEffect('Control',this.active[122][a+1])
                            }
                            if(this.active[564][a+1]>0){
                                pl.statusEffect('Retain Hand',this.active[564][a+1])
                            }
                            if(this.active[574][a+1]>0){
                                pl.addBlock(2*this.active[574][a+1])
                            }
                            if(this.active[577][a+1]>0){
                                pl.statusEffect('Free Power',this.active[577][a+1])
                            }
                            if(this.active[578][a+1]>0){
                                pl.statusEffect('Strength',2*this.active[578][a+1])
                            }
                            if(this.active[609][a+1]>0){
                                pl.statusEffect('Power Cost Up',this.active[609][a+1])
                            }
                            if(this.active[613][a+1]>0){
                                pl.statusEffect('Fatigue Cost Down',this.active[613][a+1])
                            }
                            if(this.active[630][a+1]>0){
                                pl.addBlock(4*this.active[630][a+1])
                            }
                            if(this.active[637][a+1]>0){
                                pl.statusEffect('Vigor',4*this.active[637][a+1])
                            }
                            if(this.active[640][a+1]>0){
                                pl.statusEffect('Counter All Combat',this.active[640][a+1])
                            }
                            if(this.active[670][a+1]>0&&args[1]==2){
                                pl.statusEffect('Strength',2*this.active[670][a+1])
                            }
                            if(this.active[674][a+1]>0){
                                pl.statusEffect('Single Attack Frail',this.active[674][a+1])
                            }
                            if(this.active[686][a+1]>0){
                                pl.statusEffect('Lasting Single Counter',5*this.active[686][a+1])
                            }
                            if(this.active[701][a+1]>0&&pl.life<pl.base.life/2){
                                pl.statusEffect('Strength',3*this.active[701][a+1])
                            }
                            if(this.active[702][a+1]>0&&pl.life<pl.base.life/2){
                                pl.statusEffect('Dexterity',3*this.active[702][a+1])
                            }
                            if(this.active[715][a+1]>0){
                                pl.statusEffect('Armor',4*this.active[715][a+1])
                            }
                            if(this.active[719][a+1]>0){
                                pl.statusEffect('Vigil',12*this.active[719][a+1])
                            }
                            if(this.active[733][a+1]>0){
                                pl.statusEffect('Single Attack Vulnerable',2*this.active[733][a+1])
                            }
                            if(this.active[759][a+1]>0){
                                pl.statusEffect('Unblocked Return Buffer',this.active[759][a+1])
                            }
                            if(this.active[766][a+1]>0&&(args[1]==1||args[1]==2)){
                                pl.statusEffect('Strength',2*this.active[766][a+1])
                            }
                            if(this.active[784][a+1]>0){
                                pl.addBlock(20*this.active[784][a+1])
                                pl.statusEffect('Retain Block',this.active[784][a+1])
                            }
                            if(this.active[786][a+1]>0){
                                for(let b=0,lb=this.battle.itemManager.items[a].length;b<lb;b++){
                                    this.battle.itemManager.addRandomItem(a)
                                }
                            }
                            if(this.active[811][a+1]>0){
                                pl.statusEffect('Strength',this.active[811][a+1])
                                pl.statusEffect('Dexterity',this.active[811][a+1])
                            }
                            if(this.active[817][a+1]>0){
                                pl.addBlock(40*this.active[817][a+1])
                                pl.statusEffect('Retain Block',2*this.active[817][a+1])
                            }
                            if(this.active[814][a+1]>0){
                                pl.statusEffect('Damage Taken Down',5*this.active[814][a+1])
                            }
                            if(this.active[851][a+1]>0){
                                pl.statusEffect('Armor',6*this.active[851][a+1])
                            }
                            if(this.active[820][a+1]>0){
                                pl.statusEffect('Mortal',this.active[820][a+1])
                            }
                            if(this.active[822][a+1]>0){
                                pl.statusEffect('Armor',12*this.active[822][a+1])
                                pl.statusEffect('Counter All Combat',6*this.active[822][a+1])
                            }
                            if(this.active[835][a+1]>0){
                                pl.statusEffect('Armor',12*this.active[835][a+1])
                                pl.statusEffect('Counter All Combat',12*this.active[835][a+1])
                            }
                            if(this.active[854][a+1]>0){
                                pl.statusEffect('Damage Taken Down',3*this.active[854][a+1])
                            }
                            if(this.active[863][a+1]>0){
                                pl.statusEffect('Extra Turn',this.active[863][a+1])
                            }
                            if(this.active[888][a+1]>0){
                                this.battle.combatantManager.highestEffect(2,[8,a,3*this.active[888][a+1]])
                            }
                        }
                        if(this.active[96][0]>0&&args[1]==1){
                            this.battle.combatantManager.allEffect(1,[1-this.active[96][0]*0.2])
                        }
                        if(this.active[137][0]>0){
                            this.battle.combatantManager.allEffect(3,[this.active[137][0]*2])
                        }
                        if(this.active[146][0]>0){
                            this.battle.combatantManager.allEffect(4,[this.active[146][0]])
                        }
                        if(this.active[147][0]>0){
                            this.battle.combatantManager.allEffect(5,[1+this.active[147][0]*0.2])
                        }
                        if(this.active[241][0]>0){
                            this.battle.combatantManager.allEffect(35,[this.active[241][0]])
                        }
                        if(this.active[255][0]>0&&current.counter.enemy>=3){
                            this.battle.combatantManager.randomEnemyEffect(13,[2*this.active[255][0]])
                        }
                        if(this.active[281][0]>0&&args[1]==1){
                            this.battle.combatantManager.allEffect(3,[this.active[281][0]*5])
                        }
                        if(this.active[287][0]>0){
                            for(let a=0,la=this.active[287][0];a<la;a++){
                                let tile=this.battle.tileManager.getRandomTilePosition()
                                if(tile!=-1){
                                    this.battle.addCombatant(tile,findName(['Duck','Blue Duck','Management Autoduck','Void Duck'][this.battle.nodeManager.world],types.combatant),0,0,false)
                                    this.battle.counter.enemy++
                                    this.battle.combatantManager.recount()
                                    this.battle.tileManager.activate()
                                    this.battle.updateTargetting()
                                }
                            }
                        }
                        if(this.active[340][0]>0){
                            this.battle.combatantManager.allEffect(48,['Invisible',999])
                            this.battle.updateTargetting()
                            this.battle.tileManager.activate()
                        }
                        if(this.active[447][0]>0&&args[1]==2){
                            this.battle.combatantManager.allEffect(48,['Weak',2*this.active[447][0],'Vulnerable',2*this.active[447][0],'Frail',2*this.active[447][0]])
                        }
                        if(this.active[496][0]>0){
                            this.battle.combatantManager.allEffect(48,['Temporary Speed Up',-this.active[496][0]])
                        }
                        if(this.active[540][0]>0){
                            this.battle.combatantManager.allEffect(48,['Weak',this.active[540][0]])
                        }
                        if(this.active[541][0]>0){
                            this.battle.combatantManager.allEffect(48,['Vulnerable',this.active[541][0]])
                        }
                        if(this.active[542][0]>0){
                            this.battle.combatantManager.allEffect(48,['Frail',this.active[542][0]])
                        }
                        if(this.active[543][0]>0){
                            this.battle.combatantManager.allEffect(49,[5*this.active[543][0]])
                        }
                        if(this.active[560][0]>0){
                            this.battle.combatantManager.allEffect(48,['Double Debuff',this.active[560][0]])
                        }
                        if(this.active[578][0]>0){
                            this.battle.combatantManager.allEffect(48,['Strength',this.active[578][0]])
                        }
                        if(this.active[616][0]>0){
                            this.battle.combatantManager.allEffect(48,['Control',this.active[616][0]])
                        }
                        if(this.active[643][0]>0){
                            this.battle.combatantManager.allEffect(49,[2*this.active[643][0]])
                        }
                        if(this.active[683][0]>0){
                            this.battle.combatantManager.randomEnemyEffect(23,['Weak',this.active[683][0]])
                        }
                        if(this.active[684][0]>0){
                            this.battle.combatantManager.randomEnemyEffect(23,['Vulnerable',this.active[684][0]])
                        }
                        if(this.active[685][0]>0){
                            this.battle.combatantManager.randomEnemyEffect(23,['Frail',this.active[685][0]])
                        }
                        if(this.active[692][0]>0){
                            this.battle.combatantManager.allEffect(48,['Intangible',this.active[692][0]])
                        }
                        if(this.active[704][0]>0&&(args[1]==1||args[1]==2)){
                            this.battle.combatantManager.allEffect(48,['Weak',2*this.active[704][0]])
                        }
                        if(this.active[705][0]>0&&(args[1]==1||args[1]==2)){
                            this.battle.combatantManager.allEffect(48,['Vulnerable',2*this.active[705][0]])
                        }
                        if(this.active[706][0]>0&&(args[1]==1||args[1]==2)){
                            this.battle.combatantManager.allEffect(48,['Frail',2*this.active[706][0]])
                        }
                        if(this.active[816][0]>0&&args[1]==2){
                            this.battle.combatantManager.allEffect(3,[this.active[816][0]*5])
                        }
                        if(this.active[865][0]>0&&args[1]==2){
                            this.battle.combatantManager.allEffect(1,[1-this.active[865][0]*0.2])
                        }
                        if(this.active[873][0]>0&&(args[1]==1||args[1]==2)){
                            this.battle.combatantManager.allEffect(48,['Stun',this.active[873][0]])
                        }
                        for(let a=0,la=this.battle.players;a<la;a++){
                            if(this.battle.modded(113)){
                                pl.statusEffect(['Weak','Vulnerable'][floor(random(0,2))],2)
                            }
                            if(this.battle.modded(133)){
                                pl.statusEffect('Weak',floor(this.battle.currency.money[a]/100))
                            }
                            if(this.battle.modded(157)){
                                pl.statusEffect('No Damage',1)
                            }
                            if(this.battle.modded(158)){
                                pl.statusEffect('No Block',1)
                            }
                            if(this.battle.modded(206)){
                                pl.statusEffect('Damage Down',1)
                            }
                            if(this.battle.modded(209)){
                                pl.statusEffect('Block Down',1)
                            }
                            if(this.battle.modded(253)){
                                pl.statusEffect('Miss',1)
                            }
                            if(this.battle.modded(264)){
                                pl.statusEffect('Cannot Move',1)
                            }
                        }
                        if(this.battle.modded(11)){
                            this.battle.combatantManager.fullAllEffect(3,[3])
                        }
                        if(this.battle.modded(194)){
                            this.battle.dropDrawShuffle(floor(random(0,this.battle.players)),findName('Mail',types.card),0,constants.playerNumber+1)
                        }
                    break
                    case 2:
                        for(let a=0,la=this.battle.players;a<la;a++){
                            pl=this.getPlayer(a)
                            if(this.active[41][a+1]>0){
                                pl.addBlock(16*this.active[41][a+1])
                            }
                            if(this.active[348][a+1]>0){
                                pl.heal(2*this.active[348][a+1])
                            }
                            if(this.active[380][a+1]>0){
                                pl.heal(2*this.active[380][a+1])
                            }
                        }
                        for(let a=0,la=this.battle.players;a<la;a++){
                            pl=this.getPlayer(a)
                            if(this.battle.modded(264)){
                                pl.statusEffect('Cannot Move',1)
                            }
                        }
                    break
                    case 3:
                        for(let a=0,la=this.battle.players;a<la;a++){
                            pl=this.getPlayer(a)
                            if(this.active[112][a+1]>0){
                                pl.addBlock(24*this.active[112][a+1])
                            }
                            if(this.active[472][a+1]>0){
                                pl.statusEffect('Free Card',this.active[472][a+1])
                            }
                            if(this.active[519][a+1]>0){
                                pl.statusEffect('Retain Block',this.active[519][a+1])
                            }
                            if(this.active[889][a+1]>0){
                                pl.multiplyStatusClass(2,[0,2])
                            }
                        }
                        for(let a=0,la=this.battle.players;a<la;a++){
                            pl=this.getPlayer(a)
                            if(this.battle.modded(266)){
                                pl.statusEffect('Cannot Move',1)
                            }
                        }
                        if(this.battle.modded(60)){
                            this.battle.combatantManager.allEffect(3,[3])
                        }
                    break
                    case 4:
                        for(let a=0,la=this.battle.players;a<la;a++){
                            pl=this.getPlayer(a)
                            if(this.battle.modded(267)){
                                pl.statusEffect('Cannot Move',1)
                            }
                        }
                        if(this.battle.modded(168)){
                            this.battle.combatantManager.allEffect(29,[1])
                        }
                        if(this.battle.modded(233)){
                            this.battle.combatantManager.allEffect(48,['Take Credit',1])
                        }
                    break
                    case 5:
                        for(let a=0,la=this.battle.players;a<la;a++){
                            pl=this.getPlayer(a)
                            if(this.active[319][a+1]>0){
                                pl.statusEffect('Buffer',this.active[319][a+1])
                            }
                            if(this.active[409][a+1]>0){
                                pl.statusEffect('Strength',2*this.active[409][a+1])
                                pl.statusEffect('Dexterity',2*this.active[409][a+1])
                            }
                            if(this.active[663][a+1]>0){
                                pl.statusEffect('Strength',this.active[663][a+1])
                            }
                            if(this.active[664][a+1]>0){
                                pl.statusEffect('Dexterity',this.active[664][a+1])
                            }
                        }
                        for(let a=0,la=this.battle.players;a<la;a++){
                            pl=this.getPlayer(a)
                            if(this.battle.modded(268)){
                                pl.statusEffect('Cannot Move',1)
                            }
                        }
                        if(this.battle.modded(58)){
                            this.battle.quickReinforce('Management Soldier')
                        }
                        if(this.battle.modded(198)){
                            this.battle.quickReinforce('Gangster')
                        }
                        if(this.battle.modded(172)){
                            this.battle.combatantManager.allEffect(40,[[1,3]])
                        }
                        if(this.battle.modded(237)){
                            this.battle.tileManager.fireAreaZigzag(0,10,pl.tilePosition,6)
                        }
                    break
                    case 6:
                        for(let a=0,la=this.battle.players;a<la;a++){
                            pl=this.getPlayer(a)
                            if(this.active[506][a+1]>0){
                                pl.loseHealth(6*this.active[506][a+1])
                            }
                        }
                        for(let a=0,la=this.battle.players;a<la;a++){
                            pl=this.getPlayer(a)
                            if(this.battle.modded(269)){
                                pl.statusEffect('Cannot Move',1)
                            }
                        }
                    break
                    case 7:
                        if(this.active[174][0]>0){
                            this.battle.combatantManager.allEffect(19,[52*this.active[174][0]])
                        }
                        for(let a=0,la=this.battle.players;a<la;a++){
                            pl=this.getPlayer(a)
                            if(this.battle.modded(270)){
                                pl.statusEffect('Cannot Move',1)
                            }
                        }
                    break
                    case 10:
                        for(let a=0,la=this.battle.players;a<la;a++){
                            pl=this.getPlayer(a)
                            if(this.active[318][a+1]>0){
                                pl.statusEffect('Extra Turn',this.active[318][a+1])
                            }
                        }
                    break
                    case 20:
                        for(let a=0,la=this.battle.players;a<la;a++){
                            pl=this.getPlayer(a)
                            if(this.battle.modded(175)){
                                pl.life=0
                            }
                        }
                    break
                }
                for(let a=0,la=this.battle.players;a<la;a++){
                    pl=this.getPlayer(a)
                    if(this.active[84][a+1]>0&&args[0]>=2){
                        pl.addBlock(4*this.active[84][a+1])
                    }
                    if(this.active[88][a+1]>0){
                        pl.addBlock(this.active[88][a+1]*(this.battle.counter.enemy-this.battle.counter.killed))
                    }
                    if(this.active[90][a+1]>0){
                        this.detail[90][a]++
                        if(this.detail[90][a]%8==7){
                            pl.statusEffect('Intangible',this.active[90][a+1])
                        }
                    }
                    if(this.active[105][a+1]>0){
                        let ownerCombatant=pl
                        if(ownerCombatant.life<ownerCombatant.base.life/2){
                            ownerCombatant.statusEffect('Strength',this.active[105][a+1])
                        }
                    }
                    if(this.active[148][a+1]>0&&args[0]>=2){
                        pl.statusEffect('Dexterity',-this.active[148][a+1])
                    }
                    if(this.active[193][a+1]>0&&this.battle.cardManagers[a].reserve.cards.length>this.battle.cardManagers[a].discard.cards.length){
                        pl.addBlock(3*this.active[193][a+1])
                    }
                    if(this.active[196][a+1]>0&&args[0]%2==1){
                        pl.addBlock(5*this.active[196][a+1])
                    }
                    if(this.active[197][a+1]>0&&args[0]%2==0){
                        pl.addBlock(5*this.active[197][a+1])
                    }
                    if(this.active[204][a+1]>0){
                        if(args[0]>1&&this.detail[204][a]==0){
                            pl.statusEffect('Double Damage',this.active[204][a+1])
                        }
                        this.detail[204][a]=0
                    }
                    if(this.active[227][a+1]>0&&args[0]%2==0){
                        pl.statusEffect('Vigor',4*this.active[227][a+1])
                    }
                    if(this.active[517][a+1]>0&&args[0]%2==1){
                        pl.statusEffect('Vigor',4*this.active[517][a+1])
                    }
                    if(this.active[298][a+1]>0){
                        this.detail[298][a]++
                        if(this.detail[298][a]%6==5){
                            pl.statusEffect('Extra Turn',this.active[298][a+1])
                        }
                    }
                    if(this.active[308][a+1]>0&&this.detail[308][a]<10){
                        this.detail[308][a]++
                        pl.addBlock(10*this.active[308][a+1])
                    }
                    if(this.active[450][a+1]>0){
                        if(args[0]>1&&this.detail[450][a]==0){
                            pl.statusEffect('Temporary Strength',5*this.active[450][a+1])
                        }
                        this.detail[450][a]=0
                    }
                    if(this.active[473][a+1]>0){
                        this.detail[473][a]++
                        if(this.detail[473][a]%6==5){
                            pl.statusEffect('Control',this.active[473][a+1])
                        }
                    }
                    if(this.active[474][a+1]>0&&args[1]==1){
                        pl.addBlock(this.active[474][a+1]*4)
                    }
                    if(this.active[533][a+1]>0&&this.battle.itemManager.total[a]==0){
                        pl.addBlock(this.active[533][a+1]*4)
                    }
                    if(this.active[634][a+1]>0){
                        this.detail[634][a]++
                        if(this.detail[634][a]%6==5){
                            pl.statusEffect('Intangible',this.active[634][a+1])
                        }
                    }
                    if(this.active[727][a+1]>0){
                        pl.addBlock(10*this.active[727][a+1])
                    }
                    if(this.active[728][a+1]>0&&args[0]>=2){
                        pl.addBlock(10*this.active[728][a+1])
                    }
                    if(this.active[755][a+1]>0&&this.battle.itemManager.total[a]==0){
                        pl.addBlock(this.active[755][a+1]*6)
                    }
                    if(this.active[780][a+1]>0){
                        pl.statusEffect('Strength',this.active[780][a+1])
                    }
                    if(this.active[812][a+1]>0){
                        pl.statusEffect('Control',this.active[812][a+1])
                    }
                    if(this.active[815][a+1]>0&&pl.getStatus('Half Block')<this.active[815][a+1]){
                        pl.statusEffect('Half Block',this.active[815][a+1]-pl.getStatus('Half Block'))
                    }
                    if(this.active[828][a+1]>0&&args[0]<=this.detail[828][a].length){
                        let base=this.detail[828][a][args[0]-1]
                        this.battle.cardManagers[a].hand.cards.push(new card(
                            this.layer,this.battle,base.player,base.position.x,base.position.y,
                            findName(base.name,types.card),base.level,base.color,base.id,base.cost,
                            base.additionalSpec,base.name,base.list,base.effect,base.attack,
                            base.target,base.spec,base.cardClass,base.limit,undefined,
                            false,base.colorful,base.edition,base.base.cost,base.drawn,
                            base.fuel,base.edited.cost,base.edited.costComplete,base.nonCalc,base.costDownTrigger,
                            base.costUpTrigger,base.baseCostDownTrigger,base.baseCostUpTrigger,base.debut,base.evolve,
                            base.rewinding
                        ))
                        last(this.battle.cardManagers[a].hand.cards).position.x=1200
                        last(this.battle.cardManagers[a].hand.cards).position.y=500
                    }
                    if(this.active[866][a]>0){
                        this.detail[866][a]++
                        if(this.detail[866][a]%3==2){
                            this.battle.combatantManager.allEffect(48,['Weak',this.active[866][a]])
                        }
                    }
                    if(this.active[867][a]>0){
                        this.detail[867][a]++
                        if(this.detail[867][a]%3==2){
                            this.battle.combatantManager.allEffect(48,['Vulnerable',this.active[867][a]])
                        }
                    }
                    if(this.active[868][a]>0){
                        this.detail[868][a]++
                        if(this.detail[868][a]%3==2){
                            this.battle.combatantManager.allEffect(48,['Frail',this.active[868][a]])
                        }
                    }
                }
                if(args[0]%3==0&&this.battle.modded(23)){
                    this.battle.combatantManager.allEffect(3,[1])
                }
                if(this.battle.modded(59)){
                    this.detail[59][0]++
                    if(this.detail[59][0]%3==0){
                        for(let a=0,la=this.battle.players;a<la;a++){
                            this.battle.loseEnergy(1,a)
                        }
                    }
                }
                if(this.battle.modded(118)){
                    this.battle.combatantManager.allEffect(25,[10])
                }
                if(args[0]%5==0&&this.battle.modded(151)){
                    this.battle.quickReinforce('Duck')
                }
                if(this.active[384][a+1]>0){this.detail[384][a]=0}
            break
            case 1://end of combat [encounterclass]
                for(let a=0,la=this.battle.players;a<la;a++){
                    pl=this.getPlayer(a)
                    if(this.active[1][a+1]>0){
                        pl.heal(2*this.active[1][a+1])
                    }
                    if(this.active[19][a+1]>0){
                        if(pl.life<pl.base.life/2){
                            pl.heal(12*this.active[19][a+1])
                        }
                    }
                    if(this.active[153][a+1]>0){
                        pl.heal(8*this.active[153][a+1])
                    }
                    if(this.active[258][a+1]>0&&args[0]==1){
                        pl.gainMaxHP(5*this.active[258][a+1])
                    }
                    if(this.active[413][a+1]>0){
                        pl.heal(4*this.active[413][a+1])
                    }
                    if(this.active[457][a+1]>0&&this.detail[457][a]==0){
                        pl.heal(4*this.active[457][a+1])
                    }
                    if(this.active[592][a+1]>0&&this.battle.nodeManager.world==2){
                        pl.heal(6*this.active[592][a+1])
                    }
                    if(this.active[628][a+1]>0){
                        pl.heal(this.active[628][a+1])
                    }
                    if(this.active[737][a+1]>0&&args[0]==1){
                        for(let b=0,lb=this.active[737][a+1];b<lb;b++){
                            this.battle.cardManagers[a].randomEffect(0,2,[0])
                        }
                    }
                    if(this.active[783][a+1]>0&&this.detail[783][a]<5){
                        this.detail[783][a]++
                    }
                    if(this.active[787][a+1]>0){
                        pl.heal(12*this.active[787][a+1])
                    }
                    if(this.active[825][a+1]>0&&this.detail[825][a]<5){
                        this.detail[825][a]++
                    }
                    if(this.active[859][a+1]>0&&args[0]==1){
                        pl.heal(8*this.active[859][a+1])
                    }
                    if(this.active[860][a+1]>0&&args[0]==1){
                        pl.gainMaxHP(4*this.active[860][a+1])
                    }
                    if(this.active[880][a+1]>0&&this.detail[880][a]==0){
                        this.battle.addCurrency(50*this.active[880][a+1],a)
                    }
                    if(this.active[908][a+1]>0){
                        pl.gainMaxHP(this.active[908][a+1])
                    }
                    if(this.battle.modded(224)){
                        pl.loseMaxHP(1)
                    }
                    if(args[0]==1){
                        this.battle.cardManagers[a].trueAllGroupEffectArgs(65,[10567])
                    }
                }
            break
            case 2://start of player turn [turn,player,played]
                pl=this.getPlayer(args[1])
                switch(args[0]){
                    case 1:
                        if(this.active[2][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].draw(2*this.active[2][args[1]+1])
                        }
                        if(this.active[3][args[1]+1]>0){
                            this.battle.addSpecificEnergy(this.active[3][args[1]+1],args[1],6)
                        }
                        if(this.active[8][args[1]+1]>0){
                            for(let a=0,la=this.active[8][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.add(findName('Emergency\nMove',types.card),0,0)
                            }
                        }
                        if(this.active[9][args[1]+1]>0){
                            for(let a=0,la=this.active[9][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.add(findName('Redraw',types.card),0,0)
                            }
                        }
                        if(this.active[10][args[1]+1]>0){
                            for(let a=0,la=this.active[10][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.add(findName('Miracle',types.card),0,0)
                            }
                        }
                        if(this.active[22][args[1]+1]>0){
                            for(let a=0,la=this.active[22][args[1]+1];a<la;a++){
                                //this.battle.cardManagers[args[1]].hand.add(findName('Selective\nRedraw',types.card),0,0)
                                this.battle.cardManagers[args[1]].hand.add(findName('Prepared',types.card),0,0)
                            }
                        }
                        if(this.active[38][args[1]+1]>0&&this.detail[38][args[1]]==1){
                            this.detail[38][args[1]]=0
                            this.battle.addSpecificEnergy(3*this.active[38][args[1]+1],args[1],6)
                        }
                        if(this.active[52][args[1]+1]>0){
                            for(let a=0,la=4*this.active[52][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.add(findName('Shiv',types.card),0,0)
                            }
                        }
                        if(this.active[87][args[1]+1]>0){
                            if(options.oldDuplicate){
                                pl.statusEffect('Double Play',this.active[87][args[1]+1])
                            }else{
                                this.battle.cardManagers[args[1]].hand.duplicate(this.active[87][args[1]+1])
                            }
                        }
                        if(this.active[93][args[1]+1]>0&&this.detail[93][args[1]]==1){
                            this.detail[93][args[1]]=0
                            this.battle.addSpecificEnergy(3*this.active[93][args[1]+1],args[1],6)
                        }
                        if(this.active[126][args[1]+1]>0){
                            this.battle.overlayManager.overlays[10][args[1]].active=true
                            this.battle.overlayManager.overlays[10][args[1]].activate([0,0,1])
                        }
                        if(this.active[144][args[1]+1]>0){
                            for(let a=0,la=this.active[144][args[1]+1];a<la;a++){
                                this.battle.dropDrawShuffle(args[1],findName('Electrocuted',types.card),0,constants.playerNumber+1)
                            }
                        }
                        if(this.active[156][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].allEffect(2,5)
                        }
                        if(this.active[158][args[1]+1]>0){
                            for(let a=0,la=3*this.active[158][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.add(findName('Miracle',types.card),0,0)
                            }
                        }
                        if(this.active[220][args[1]+1]>0&&this.battle.itemManager.total[args[1]]>0){
                            this.battle.cardManagers[args[1]].draw(this.battle.itemManager.total[args[1]]*this.active[220][args[1]+1])
                        }
                        if(this.active[237][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].draw(this.active[237][args[1]+1],9)
                        }
                        if(this.active[257][args[1]+1]>0){
                            for(let a=0,la=this.active[257][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.add(findName('Madness',types.card),0,0)
                            }
                        }
                        if(this.active[261][args[1]+1]>0){
                            for(let a=0,la=4*this.active[261][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.randomEffect(2,[0])
                            }
                        }
                        if(this.active[285][args[1]+1]>0){
                            for(let a=0,la=this.active[285][args[1]+1];a<la;a++){
                                this.battle.dropDrawShuffle(args[1],findName('Trough',types.card),0,constants.playerNumber+1)
                            }
                        }
                        if(this.active[348][args[1]+1]>0){
                            this.battle.addSpecificEnergy(this.active[348][args[1]+1],args[1],6)
                        }
                        if(this.active[356][args[1]+1]>0){
                            for(let a=0,la=this.active[356][args[1]+1];a<la;a++){
                                this.battle.dropDrawShuffle(args[1],findName('Protocol',types.card),0,0)
                            }
                        }
                        if(this.active[360][args[1]+1]>0){
                            this.battle.addSpecificEnergy(this.active[360][args[1]+1]*2,args[1],3)
                        }
                        if(this.active[365][args[1]+1]>0&&this.detail[365][args[1]]==1){
                            this.detail[365][args[1]]=0
                            for(let a=0,la=5;a<la;a++){
                                this.battle.addSpecificEnergy(this.active[365][args[1]+1],args[1],a+1)
                            }
                        }
                        if(this.active[370][args[1]+1]>0&&this.detail[370][args[1]]==1){
                            this.detail[370][args[1]]=0
                            for(let a=0,la=5;a<la;a++){
                                this.battle.addSpecificEnergy(this.active[370][args[1]+1],args[1],a+1)
                            }
                        }
                        if(this.active[380][args[1]+1]>0){
                            this.battle.addSpecificEnergy(this.active[380][a+1],args[1],6)
                        }
                        if(this.active[392][args[1]+1]>0){
                            for(let a=0,la=this.active[392][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.add(findName('Pristine',types.card),0,0)
                            }
                        }
                        if(this.active[397][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].hand.upgrade(3*this.active[397][args[1]+1])
                        }
                        if(this.active[392][args[1]+1]>0){
                            for(let a=0,la=this.active[392][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.add(findName('Pristine',types.card),0,0)
                            }
                        }
                        if(this.active[401][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].draw(this.active[401][args[1]+1])
                        }
                        if(this.active[402][args[1]+1]>0){
                            for(let a=0,la=2*this.active[402][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.add(findName('Astrology',types.card),0,0)
                            }
                        }
                        if(this.active[418][args[1]+1]>0){
                            for(let a=0,la=2*this.active[418][args[1]+1];a<la;a++){
                                this.battle.dropDrawShuffle(args[1],findName('Burn',types.card),0,constants.playerNumber+1)
                            }
                        }
                        if(this.active[433][args[1]+1]>0){
                            for(let a=0,la=this.active[433][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.add(findName('Emergency\nPush',types.card),0,0)
                            }
                        }
                        if(this.active[437][args[1]+1]>0){
                            for(let a=0,la=this.active[437][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.addAbstract(findName('Teleport',types.card),0,0,0,[0,4],[[4]])
                            }
                        }
                        if(this.active[438][args[1]+1]>0){
                            for(let a=0,la=2*this.active[438][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.add(findName('Occult',types.card),0,0)
                            }
                        }
                        if(this.active[456][args[1]+1]>0){
                            this.battle.overlayManager.overlays[133][args[1]].active=true
                            this.battle.overlayManager.overlays[133][args[1]].activate()
                            this.battle.overlayManager.overlays[133][args[1]].args[2]=this.active[456][args[1]+1]
                        }
                        if(this.active[462][args[1]+1]>0){
                            for(let a=0,la=this.active[462][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].addRandomAbstract(2,0,0,0,2,[0],[3,1,1,[[1,4]]])
                            }
                        }
                        if(this.active[485][args[1]+1]>0){
                            for(let a=0,la=this.active[485][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.add(findName('Emergency\nDraw',types.card),0,0)
                            }
                        }
                        if(this.active[500][args[1]+1]>0){
                            pl.statusEffect('Intangible',this.active[500][args[1]+1])
                        }
                        if(this.active[501][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].drawAbstract(this.active[501][args[1]+1],0,3,[4])
                        }
                        if(this.active[507][args[1]+1]>0){
                            for(let a=0,la=this.active[507][args[1]+1];a<la;a++){
                                this.battle.dropDrawShuffle(args[1],findName('Stuck',types.card),0,constants.playerNumber+1)
                            }
                        }
                        if(this.active[530][args[1]+1]>0){
                            this.battle.overlayManager.overlays[10][args[1]].active=true
                            this.battle.overlayManager.overlays[10][args[1]].activate([0,[1,0],57,[0],[]])
                        }
                        if(this.active[532][args[1]+1]>0){
                            for(let a=0,la=this.active[532][args[1]+1];a<la;a++){
                                let index=floor(random(0,this.battle.cardManagers[args[1]].deck.cards.length))
                                for(let b=0,lb=3;b<lb;b++){
                                    this.battle.cardManagers[args[1]].deck.copy(this.battle.cardManagers[args[1]].hand.cards,index,index+1,1)
                                }
                            }
                        }
                        if(this.active[572][args[1]+1]>0){
                            this.battle.overlayManager.overlays[10][args[1]].active=true
                            //this.battle.overlayManager.overlays[10][args[1]].activate([0,[0,0],57,[0],[[1,1]]])
                            this.battle.overlayManager.overlays[10][args[1]].activate([0,[0,3],57,[0],[[1,1]]])
                        }
                        if(this.active[582][args[1]+1]>0){
                            for(let a=0,la=this.active[582][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].addRandomAbstract(2,0,0,2,7,[],[3,89])
                            }
                        }
                        if(this.active[584][args[1]+1]>0){
                            pl.statusEffect('Temporary Strength',2*this.active[584][args[1]+1])
                        }
                        if(this.active[591][args[1]+1]>0){
                            if(options.oldDuplicate){
                                pl.statusEffect('Double Play',this.active[591][a+1])
                            }else{
                                this.battle.cardManagers[args[1]].hand.duplicate(this.active[591][args[1]+1])
                            }
                        }
                        if(this.active[615][args[1]+1]>0){
                            this.battle.addSpecificEnergy(3*this.active[615][args[1]+1],args[1],6)
                        }
                        if(this.active[620][args[1]+1]>0){
                            for(let a=0,la=this.active[620][args[1]+1];a<la;a++){
                                let index=floor(random(0,this.battle.cardManagers[args[1]].deck.cards.length))
                                for(let b=0,lb=3;b<lb;b++){
                                    this.battle.cardManagers[args[1]].deck.copy(this.battle.cardManagers[args[1]].hand.cards,index,index+1,3)
                                }
                            }
                        }
                        if(this.active[627][args[1]+1]>0){
                            pl.statusEffect('Temporary Strength',3*this.active[627][args[1]+1])
                        }
                        if(this.active[629][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].draw(this.active[629][args[1]+1])
                        }
                        if(this.active[638][args[1]+1]>0&&this.detail[638][args[1]]==1){
                            this.detail[638][args[1]]=0
                            this.battle.addSpecificEnergy(this.active[638][args[1]+1],args[1],6)
                        }
                        if(this.active[639][args[1]+1]>0&&this.detail[639][args[1]]==1){
                            this.detail[639][args[1]]=0
                            this.battle.addSpecificEnergy(3*this.active[639][args[1]+1],args[1],0)
                        }
                        if(this.active[655][args[1]+1]>0&&this.detail[655][args[1]]==1){
                            this.detail[655][args[1]]=0
                            this.battle.addSpecificEnergy(this.active[655][args[1]+1],args[1],6)
                        }
                        if(this.active[656][args[1]+1]>0&&this.detail[656][args[1]]==1){
                            this.detail[656][args[1]]=0
                            this.battle.addSpecificEnergy(3*this.active[656][args[1]+1],args[1],0)
                        }
                        if(this.active[662][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].drawAbstract(this.active[662][args[1]+1],21,3,[])
                        }
                        if(this.active[699][args[1]+1]>0&&this.detail[699][args[1]]>0){
                            this.battle.cardManagers[args[1]].draw(this.active[699][args[1]+1]*this.detail[699][args[1]])
                            this.battle.addSpecificEnergy(this.active[699][args[1]+1]*this.detail[699][args[1]],args[1],6)
                        }
                        if(this.active[700][args[1]+1]>0&&this.detail[700][args[1]]>0){
                            this.battle.cardManagers[args[1]].draw(this.active[700][args[1]+1]*this.detail[700][args[1]])
                            this.battle.addSpecificEnergy(this.active[700][args[1]+1]*this.detail[700][args[1]],args[1],6)
                        }
                        if(this.active[723][args[1]+1]>0&&(this.battle.encounter.class==1||this.battle.encounter.class==2)){
                            this.battle.cardManagers[args[1]].draw(2*this.active[723][args[1]+1])
                            this.battle.addSpecificEnergy(this.active[723][args[1]+1],args[1],6)
                        }
                        if(this.active[744][args[1]+1]>0){
                            this.battle.loseEnergy(this.active[744][args[1]+1]*3,args[1])
                        }
                        if(this.active[762][args[1]+1]>0){
                            for(let a=0,la=this.active[762][args[1]+1]*3;a<la;a++){
                                this.battle.dropDrawShuffle(args[1],findName('Dazed',types.card),0,constants.playerNumber+1)
                            }
                        }
                        if(this.active[776][args[1]+1]>0){
                            this.battle.loseEnergy(this.active[776][args[1]+1],args[1])
                        }
                        if(this.active[778][args[1]+1]>0){
                            this.battle.addSpecificEnergy(this.active[778][args[1]+1]*4,args[1],6)
                        }
                        if(this.active[789][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].hand.duplicateSelect(this.active[789][args[1]+1])
                        }
                        if(this.active[795][args[1]+1]>0){
                            this.battle.overlayManager.overlays[10][args[1]].active=true
                            //this.battle.overlayManager.overlays[10][args[1]].activate([0,[0,0],57,[5],[]])
                            this.battle.overlayManager.overlays[10][args[1]].activate([3,[0,0],57,[5],[]])
                        }
                        if(this.active[872][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].allEffectArgs(2,21,[this.active[872][args[1]+1]])
                        }
                        if(this.active[874][args[1]+1]>0){
                            this.battle.overlayManager.overlays[10][args[1]].active=true
                            this.battle.overlayManager.overlays[10][args[1]].activate([0,[0,3],57,[0],[[1,4]]])
                        }
                        if(this.active[897][args[1]+1]>0){
                            this.battle.addSpecificEnergy(this.active[897][args[1]+1],args[1],6)
                        }
                        if(this.active[899][args[1]+1]>0){
                            pl.statusEffect('Dodge',this.active[899][args[1]+1])
                        }
                        if(this.active[905][args[1]+1]>0){
                            for(let a=0,la=this.active[905][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].allEffect(2,4)
                            }
                        }
                        if(this.battle.modded(62)){
                            for(let a=0,la=3;a<la;a++){
                                this.battle.cardManagers[args[1]].fatigue()
                            }
                        }
                        if(this.battle.modded(216)){
                            for(let a=0,la=2;a<la;a++){
                                this.battle.dropDrawShuffle(args[1],findName('Electrocuted',types.card),0,constants.playerNumber+1)
                            }
                        }
                        if(this.battle.modded(230)){
                            this.battle.cardManagers[args[1]].allEffect(2,5)
                            this.battle.cardManagers[args[1]].allEffect(2,115)
                        }
                        if(this.battle.modded(231)){
                            this.battle.dropDrawShuffle(args[1],findName('Colorblind',types.card),0,constants.playerNumber+1)
                        }
                    break
                    case 2:
                        if(this.active[72][args[1]+1]>0){
                            this.battle.addSpecificEnergy(2*this.active[72][args[1]+1],args[1],6)
                        }
                        if(this.active[114][args[1]+1]>0){
                            for(let a=0,la=this.active[114][args[1]+1];a<la;a++){
                                if(this.battle.cardManagers[args[1]].discard.cards.length>0){
                                    let pos=floor(random(0,this.battle.cardManagers[args[1]].discard.cards.length))
                                    this.battle.cardManagers[args[1]].discard.send(this.battle.cardManagers[args[1]].hand.cards,pos,pos+1,1)
                                }
                            }
                        }
                        if(this.active[309][args[1]+1]>0){
                            pl.statusEffect('Temporary Strength',5*this.active[309][args[1]+1])
                            pl.statusEffect('Temporary Dexterity',5*this.active[309][args[1]+1])
                        }
                        if(this.active[369][args[1]+1]>0){
                            this.battle.addSpecificEnergy(3*this.active[369][args[1]+1],args[1],0)
                        }
                        if(this.active[401][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].draw(this.active[401][args[1]+1])
                        }
                        if(this.active[615][args[1]+1]>0){
                            this.battle.addSpecificEnergy(2*this.active[615][args[1]+1],args[1],6)
                        }
                        if(this.active[776][args[1]+1]>0){
                            this.battle.loseEnergy(this.active[776][args[1]+1],args[1])
                        }
                        if(this.active[897][args[1]+1]>0){
                            this.battle.addSpecificEnergy(2*this.active[897][args[1]+1],args[1],6)
                        }
                    break
                    case 3:
                        if(this.active[401][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].draw(this.active[401][args[1]+1])
                        }
                        if(this.active[348][args[1]+1]>0){
                            pl.statusEffect('Temporary Strength',3*this.active[348][args[1]+1])
                        }
                        if(this.active[380][args[1]+1]>0){
                            pl.statusEffect('Temporary Strength',3*this.active[380][args[1]+1])
                        }
                        if(this.active[551][args[1]+1]>0){
                            pl.statusEffect('Strength',this.active[551][args[1]+1])
                            pl.statusEffect('Dexterity',this.active[551][args[1]+1])
                        }
                        if(this.active[555][args[1]+1]>0){
                            this.battle.addSpecificEnergy(3*this.active[555][args[1]+1],args[1],6)
                        }
                        if(this.active[556][args[1]+1]>0){
                            this.battle.addSpecificEnergy(3*this.active[556][args[1]+1],args[1],6)
                        }
                        if(this.active[615][args[1]+1]>0){
                            this.battle.addSpecificEnergy(this.active[615][args[1]+1],args[1],6)
                        }
                        if(this.active[679][args[1]+1]>0){
                            this.battle.addSpecificEnergy(this.active[679][args[1]+1],args[1],6)
                        }
                        if(this.active[680][args[1]+1]>0){
                            this.battle.addSpecificEnergy(this.active[680][args[1]+1],args[1],6)
                        }
                        if(this.active[861][args[1]+1]>0){
                            this.battle.addSpecificEnergy(3*this.active[861][args[1]+1],args[1],6)
                            this.battle.cardManagers[args[1]].draw(3*this.active[861][args[1]+1])
                            this.battle.combatantManager.allEffect(48,['Vulnerable',3*this.active[861][args[1]+1]])
                        }
                        if(this.active[897][args[1]+1]>0){
                            this.battle.addSpecificEnergy(3*this.active[897][args[1]+1],args[1],6)
                        }
                    break
                    case 4:
                        if(this.active[207][args[1]+1]>0){
                            if(options.oldDuplicate){
                                pl.statusEffect('Double Play',this.active[207][a+1])
                            }else{
                                this.battle.cardManagers[args[1]].hand.duplicate(3*this.active[207][args[1]+1])
                            }
                        }
                    break
                    case 6: case 9:
                        if(this.active[248][args[1]+1]>0){
                            pl.statusEffect('Temporary Strength',4*this.active[248][args[1]+1])
                            pl.addBlock(20*this.active[248][args[1]+1])
                        }
                    break
                    case 10:
                        if(this.active[589][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].deAbstract(1,10*this.active[589][args[1]+1],[])
                        }
                    break
                }
                if(args[0]>1){
                    if(this.active[82][args[1]+1]>0&&args[2][0]<4){
                        this.battle.cardManagers[args[1]].draw(2*this.active[82][args[1]+1])
                    }
                    if(this.active[332][args[1]+1]>0&&args[2][0]<4){
                        this.battle.addEnergy(this.active[332][args[1]+1],args[1])
                    }
                    if(this.active[379][args[1]+1]>0&&args[2][0]<4){
                        this.battle.addSpecificEnergy(this.active[379][args[1]+1],args[1],5)
                    }
                }
                if(this.active[4][args[1]+1]>0){
                    this.detail[4][args[1]]++
                    if(this.detail[4][args[1]]%5==4){
                        this.battle.addSpecificEnergy(this.active[4][args[1]+1],args[1],6)
                    }
                }
                if(this.active[37][args[1]+1]>0){
                    if(args[0]>1&&this.detail[37][args[1]]==0){
                        this.battle.addSpecificEnergy(this.active[37][args[1]+1],args[1],6)
                    }
                    this.detail[37][args[1]]=0
                }
                if(this.active[70][args[1]+1]>0){
                    this.detail[70][args[1]]++
                    if(this.detail[70]%3==2){
                        this.battle.cardManagers[args[1]].draw(this.active[70][args[1]+1])
                    }
                }
                if(this.active[115][args[1]+1]>0){
                    for(let a=0,la=this.active[115][args[1]+1];a<la;a++){
                        this.battle.cardManagers[args[1]].hand.add(findName('Back\nUp',types.card),0,0)
                    }
                }
                if(this.active[120][args[1]+1]>0){
                    let manager=this.battle.cardManagers[args[1]]
                    for(let a=0,la=this.active[120][args[1]+1];a<la;a++){
                        if(manager.reserve.cards.length>0&&manager.reserve.cards[0].class==1){
                            manager.reserve.send(manager.hand.cards,0,1,21)
                        }
                    }
                }
                if(this.active[139][args[1]+1]>0){
                    this.detail[139][args[1]]++
                    if(this.detail[139]%2==0){
                        this.battle.cardManagers[args[1]].draw(this.active[139][args[1]+1])
                    }
                }
                if(this.active[152][args[1]+1]>0&&(this.battle.encounter.class==1||this.battle.encounter.class==2)){
                    this.battle.addSpecificEnergy(2*this.active[152][args[1]+1],args[1],6)
                }
                if(this.active[161][args[1]+1]>0){
                    for(let a=0,la=this.active[161][args[1]+1];a<la;a++){
                        this.battle.cardManagers[args[1]].randomEffect(2,2,[0])
                    }
                }
                if(this.active[162][args[1]+1]>0){
                    for(let a=0,la=this.active[162][args[1]+1];a<la;a++){
                        this.battle.cardManagers[args[1]].randomEffect(2,4,[0])
                    }
                }
                if(this.active[178][args[1]+1]>0&&this.battle.cardManagers[args[1]].discard.cards.length>this.battle.cardManagers[args[1]].reserve.cards.length){
                    this.battle.addSpecificEnergy(this.active[178][args[1]+1],args[1],6)
                }
                if(this.active[205][args[1]+1]>0){
                    this.detail[205][args[1]]=''
                }
                if(this.active[206][args[1]+1]>0){
                    this.detail[206][args[1]][0]=0
                    this.detail[206][args[1]][1]=0
                }
                if(this.active[266][args[1]+1]>0){
                    if(args[0]%2==0){
                        this.battle.addSpecificEnergy(this.active[266][args[1]+1],args[1],6)
                    }else{
                        this.battle.cardManagers[args[1]].draw(2*this.active[266][args[1]+1])
                    }
                }
                if(this.active[280][args[1]+1]>0&&floor(random(0,6))==0){
                    this.battle.loseEnergy(this.active[280][args[1]+1],args[1])
                }
                if(this.active[299][args[1]+1]>0){
                    if(options.oldDuplicate){
                        pl.statusEffect('Double Play',this.active[299][a+1])
                    }else{
                        this.battle.cardManagers[args[1]].hand.duplicate(this.active[299][args[1]+1])
                    }
                }
                if(this.active[314][args[1]+1]>0){
                    for(let a=0,la=2*this.active[314][args[1]+1];a<la;a++){
                        this.battle.cardManagers[args[1]].randomEffect(2,1,[1])
                    }
                }
                if(this.active[330][args[1]+1]>0&&pl.life<5){
                    pl.statusEffect('Strength',this.active[330][args[1]+1])
                    pl.permanentStrength+=this.active[330][args[1]+1]
                    this.loseRelic(330,args[1])
                }
                if(this.active[344][args[1]+1]>0){
                    for(let a=0,la=this.active[344][args[1]+1];a<la;a++){
                        this.battle.cardManagers[args[1]].randomEffect(2,1,[1])
                    }
                }
                if(this.active[352][args[1]+1]>0){
                    this.detail[352][args[1]]++
                    if(this.detail[352]%3==2){
                        this.battle.cardManagers[args[1]].hand.duplicate(this.active[352][args[1]+1])
                    }
                }
                if(this.active[361][args[1]+1]>0){
                    this.detail[361][args[1]]++
                    if(this.detail[361][args[1]]%5==4){
                        this.battle.addSpecificEnergy(this.active[361][args[1]+1]*2,args[1],4)
                    }
                }
                if(this.active[364][args[1]+1]>0){
                    if(args[0]>1&&this.detail[364][args[1]]==0){
                        this.battle.addSpecificEnergy(this.active[364][args[1]+1]*2,args[1],2)
                    }
                    this.detail[364][args[1]]=0
                }
                if(this.active[371][args[1]+1]>0&&this.battle.cardManagers[args[1]].discard.cards.length>this.battle.cardManagers[args[1]].reserve.cards.length){
                    this.battle.addSpecificEnergy(this.active[371][args[1]+1],args[1],4)
                }
                if(this.active[374][args[1]+1]>0){
                    this.detail[374][args[1]]=''
                }
                if(this.active[375][args[1]+1]>0){
                    this.detail[375][args[1]][0]=0
                    this.detail[375][args[1]][1]=0
                }
                if(this.active[389][args[1]+1]>0){
                    this.detail[389][args[1]]=variants.mtg?[]:-1
                }
                if(this.active[404][args[1]+1]>0){
                    for(let a=0,la=this.active[404][args[1]+1]-this.battle.cardManagers[args[1]].hand.numberAbstract(4,[[3]]);a<la;a++){
                        this.battle.cardManagers[args[1]].hand.add(findName('Stride',types.card),0,0)
                    }
                }
                if(this.active[414][args[1]+1]>0){
                    this.detail[414][args[1]]++
                    if(this.detail[414]%3==2){
                        pl.statusEffect('Dodge',this.active[414][args[1]+1])
                    }
                }
                if(this.active[416][args[1]+1]>0&&(this.battle.encounter.class==1||this.battle.encounter.class==2)){
                    this.battle.addSpecificEnergy(this.active[416][args[1]+1],args[1],5)
                }
                for(let a=0,la=5;a<la;a++){
                    if(this.active[425+a][args[1]+1]>0){
                        this.battle.addSpecificEnergy(this.active[425+a][args[1]+1],args[1],floor(random(0,7)))
                    }
                }
                if(this.active[434][args[1]+1]>0){
                    for(let a=0,la=this.active[434][args[1]+1];a<la;a++){
                        this.battle.cardManagers[args[1]].hand.add(findName('Free\nMove',types.card),0,0)
                    }
                }
                if(this.active[439][args[1]+1]>0){
                    this.detail[439][args[1]]++
                    if(this.detail[439][args[1]]%3==2){
                        pl.statusEffect('Strength',this.active[439][args[1]+1])
                    }
                }
                if(this.active[441][args[1]+1]>0){
                    this.detail[441][args[1]]++
                    if(this.detail[441][args[1]]%12==11){
                        for(let a=0,la=5;a<la;a++){
                            this.battle.addSpecificEnergy(this.active[441][args[1]+1],args[1],a+1)
                        }
                    }
                }
                if(this.active[442][args[1]+1]>0){
                    this.battle.addSpecificEnergy(this.active[442][args[1]+1],args[1],floor(random(0,7)))
                }
                if(this.active[446][args[1]+1]>0){
                    let userCombatant=this.getPlayer(args[1])
                    this.battle.combatantManager.areaAbstract(0,[5*this.active[446][args[1]+1]],userCombatant.tilePosition,[7],[0,1],false,0)
                    current.particleManager.particles.push(new particle(this.battle.layer,userCombatant.position.x,userCombatant.position.y-50,174,[5,0,0]))
                    current.particleManager.particles.push(new particle(this.battle.layer,userCombatant.position.x,userCombatant.position.y-50,174,[5,20,5]))
                    current.particleManager.particles.push(new particle(this.battle.layer,userCombatant.position.x,userCombatant.position.y-50,174,[5,10,10]))
                    current.particleManager.particles.push(new particle(this.battle.layer,userCombatant.position.x,userCombatant.position.y-50,174,[5,30,15]))
                }
                if(this.active[451][args[1]+1]>0){
                    for(let a=0,la=this.active[451][args[1]+1];a<la;a++){
                        this.battle.cardManagers[args[1]].randomEffect(2,7,[1])
                    }
                }
                if(this.active[470][args[1]+1]>0){
                    this.detail[470][args[1]]++
                    if(this.detail[470]%3==2){
                        pl.statusEffect('Temporary Strength',this.active[470][args[1]+1]*3)
                    }
                }
                if(this.active[484][args[1]+1]>0){
                    this.detail[484][args[1]][0]=''
                }
                if(this.active[503][args[1]+1]>0&&args[0]<=5){
                    this.battle.cardManagers[args[1]].draw(this.active[503][args[1]+1])
                }
                if(this.active[508][args[1]+1]>0&&this.detail[508][args[1]]==0){
                    this.battle.addSpecificEnergy(this.active[508][args[1]+1],args[1],6)
                }
                if(this.active[522][args[1]+1]>0&&pl.life<pl.base.life*0.9){
                    this.battle.addSpecificEnergy(this.active[522][args[1]+1],args[1],6)
                }
                if(this.active[523][args[1]+1]>0){
                    this.detail[523][args[1]]++
                    if(this.detail[523]%3==2){
                        this.battle.tileManager.tiles[this.battle.tileManager.getTileIndex(pl.tilePosition.x,pl.tilePosition.y)].fire[0]+=10*this.active[523][args[1]+1]
                    }
                }
                if(this.active[557][args[1]+1]>0){
                    this.detail[557][args[1]][0]=0
                    this.detail[557][args[1]][1]=0
                    this.detail[557][args[1]][2]=0
                }
                if(this.active[558][args[1]+1]>0){
                    this.detail[558][args[1]][0]=0
                    this.detail[558][args[1]][1]=0
                    this.detail[558][args[1]][2]=0
                }
                if(this.active[624][args[1]+1]>0){
                    for(let a=0,la=2*this.active[624][args[1]+1];a<la;a++){
                        this.battle.cardManagers[args[1]].randomEffect(2,1,[1])
                    }
                }
                if(this.active[625][args[1]+1]>0){
                    this.detail[625][args[1]]++
                    if(this.detail[625][args[1]]%9==8){
                        this.battle.addSpecificEnergy(this.active[625][args[1]+1],args[1],6)
                    }
                }
                if(this.active[626][args[1]+1]>0){
                    this.detail[626][args[1]]++
                    if(this.detail[626][args[1]]%9==8){
                        this.battle.addSpecificEnergy(this.active[626][args[1]+1]*2,args[1],0)
                    }
                }
                if(this.active[645][args[1]+1]>0){
                    this.detail[645][args[1]]++
                    if(this.detail[645][args[1]]%6==5){
                        this.battle.addSpecificEnergy(this.active[645][args[1]+1],args[1],6)
                    }
                }
                if(this.active[646][args[1]+1]>0){
                    this.detail[646][args[1]]++
                    if(this.detail[646][args[1]]%6==5){
                        this.battle.addSpecificEnergy(this.active[646][args[1]+1]*2,args[1],4)
                    }
                }
                if(this.active[654][args[1]+1]>0){
                    this.detail[654][args[1]]++
                    if(this.detail[654]%6==5){
                        this.battle.cardManagers[args[1]].draw(this.active[654][args[1]+1])
                    }
                }
                if(this.active[660][args[1]+1]>0){
                    for(let a=0,la=this.active[660][args[1]+1];a<la;a++){
                        this.battle.cardManagers[args[1]].randomEffect(3,94,[this.battle.cardManagers[args[1]].hand.cards,1])
                    }
                }
                if(this.active[671][args[1]+1]>0){
                    this.detail[671][args[1]]++
                    if(this.detail[671]%6==5){
                        this.battle.cardManagers[args[1]].draw(3*this.active[671][args[1]+1])
                    }
                }
                if(this.active[707][args[1]+1]>0&&(this.battle.encounter.class==1||this.battle.encounter.class==2)){
                    this.battle.addSpecificEnergy(this.active[707][args[1]+1],args[1],6)
                }
                if(this.active[730][args[1]+1]>0){
                    this.detail[730][args[1]]++
                    if(this.detail[730]%3==2){
                        this.battle.cardManagers[args[1]].drawAbstract(this.active[730][args[1]+1],0,0,[2])
                    }
                }
                if(this.active[736][args[1]+1]>0){
                    this.detail[736][args[1]]++
                    if(this.detail[736]%3==2){
                        pl.statusEffect('Counter All',this.active[736][args[1]+1]*15)
                    }
                }
                if(this.active[753][args[1]+1]>0){
                    if(args[0]>1&&this.detail[753][args[1]]==0){
                        this.battle.cardManagers[args[1]].draw(this.active[753][args[1]+1])
                    }
                    this.detail[753][args[1]]=0
                }
                if(this.active[757][args[1]+1]>0&&this.detail[757][args[1]]>0&&this.detail[757][args[1]]>=args[0]){
                    this.battle.cardManagers[args[1]].draw(2*this.active[757][args[1]+1])
                    this.battle.addSpecificEnergy(this.active[757][args[1]+1],args[1],6)
                }
                if(this.active[758][args[1]+1]>0&&this.detail[758][args[1]]>0&&this.detail[758][args[1]]>=args[0]){
                    this.battle.cardManagers[args[1]].draw(2*this.active[758][args[1]+1])
                    this.battle.addSpecificEnergy(this.active[758][args[1]+1],args[1],6)
                }
                if(this.active[760][args[1]+1]>0&&args[0]<=3){
                    this.battle.cardManagers[args[1]].draw(2*this.active[760][args[1]+1])
                }
                if(this.active[777][args[1]+1]>0){
                    this.detail[777][args[1]]++
                    if(this.detail[777]%3==2){
                        pl.statusEffect('Double Damage',this.active[777][a+1])
                    }
                }
                if(this.active[780][args[1]+1]>0){
                    this.battle.cardManagers[args[1]].hand.exhaust(this.active[780][args[1]+1])
                }
                if(this.active[782][args[1]+1]>0&&this.battle.getCurrency(args[1])>=5*this.active[782][args[1]+1]){
                    this.battle.addSpecificEnergy(this.active[782][args[1]+1],args[1],6)
                    this.battle.loseCurrency(5*this.active[782][args[1]+1],args[1])
                }
                if(this.active[783][args[1]+1]>0&&this.detail[783][args[1]]<5){
                    this.battle.addSpecificEnergy(this.active[783][args[1]+1],args[1],6)
                }
                if(this.active[788][args[1]+1]>0){
                    this.battle.overlayManager.overlays[10][args[1]].active=true
                    this.battle.overlayManager.overlays[10][args[1]].activate([0,[0,0],57,[0],[[1,1]]])
                }
                if(this.active[792][args[1]+1]>0){
                    pl.statusEffect('No Draw',1)
                }
                if(this.active[803][args[1]+1]>0){
                    if(args[0]%2==0){
                        this.battle.addSpecificEnergy(this.active[803][args[1]+1],args[1],6)
                    }else{
                        this.battle.cardManagers[args[1]].draw(this.active[803][args[1]+1])
                    }
                }
                if(this.active[804][args[1]+1]>0&&floor(random(0,6))==0){
                    this.battle.loseEnergy(2*this.active[804][args[1]+1],args[1])
                }
                if(this.active[807][args[1]+1]>0){
                    this.detail[807][args[1]]++
                    if(this.detail[807]%3==2){
                        pl.statusEffect('Double Damage Turn',this.active[807][a+1])
                    }
                }
                if(this.active[810][args[1]+1]>0){
                    if(args[0]>1&&this.detail[810][args[1]]==0){
                        this.battle.addSpecificEnergy(this.active[810][args[1]+1],args[1],6)
                    }
                    this.detail[810][args[1]]=0
                }
                if(this.active[813][args[1]+1]>0&&args[0]<=5){
                    this.battle.addEnergy(this.active[813][args[1]+1],args[1])
                    this.battle.cardManagers[args[1]].draw(this.active[813][args[1]+1])
                }
                if(this.active[819][args[1]+1]>0&&pl.life>=pl.base.life*0.5){
                    this.battle.addSpecificEnergy(this.active[819][args[1]+1],args[1],6)
                }
                if(this.active[823][args[1]+1]>0&&this.battle.combatantManager.numberAbstract(4,[1])>0){
                    this.battle.addSpecificEnergy(this.active[823][args[1]+1],args[1],6)
                }
                if(this.active[825][args[1]+1]>0&&this.detail[825][args[1]]<5){
                    this.battle.addSpecificEnergy(this.active[825][args[1]+1],args[1],6)
                }
                if(this.active[826][args[1]+1]>0){
                    this.battle.cardManagers[args[1]].drawAbstract(this.active[826][args[1]+1],1,0,[0])
                }
                if(this.active[827][args[1]+1]>0){
                    for(let a=0,la=this.active[827][args[1]+1]*2;a<la;a++){
                        this.battle.drop(args[1],findName('Dazed',types.card),0,constants.playerNumber+1)
                    }
                }
                if(this.active[841][args[1]+1]>0){
                    this.detail[841][args[1]]++
                    if(this.detail[841]%3==2){
                        pl.addBlock(6*this.active[841][args[1]+1])
                    }
                }
                if(this.active[842][args[1]+1]>0){
                    this.detail[842][args[1]]++
                    if(this.detail[842]%3==2){
                        pl.statusEffect('Vigor',6*this.active[842][args[1]+1])
                    }
                }
                if(this.active[845][args[1]+1]>0){
                    this.detail[845][args[1]]++
                    if(this.detail[845]%3==2){
                        pl.statusEffect('Temporary Dexterity',this.active[845][args[1]+1]*3)
                    }
                }
                if(this.active[846][args[1]+1]>0){
                    this.detail[846][args[1]]++
                    if(this.detail[846]%3==2){
                        pl.statusEffect('Take Half Damage',this.active[846][args[1]+1])
                    }
                }
                if(this.active[847][args[1]+1]>0){
                    this.detail[847][args[1]]++
                    if(this.detail[847]%3==2){
                        pl.statusEffect('Counter All',this.active[847][args[1]+1]*20)
                    }
                }
                if(this.active[848][args[1]+1]>0){
                    this.detail[848][args[1]]++
                    if(this.detail[848]%3==2){
                        pl.statusEffect('Double Block Turn',this.active[848][a+1])
                    }
                }
                if(this.active[853][args[1]+1]>0){
                    this.battle.addSpecificEnergy(this.active[853][args[1]+1],args[1],floor(random(0,7)))
                }
                if(this.active[890][args[1]+1]>0){
                    this.battle.cardManagers[args[1]].hand.upgrade(this.active[890][args[1]+1])
                }
                if(this.active[891][args[1]+1]>0){
                    if(args[0]%2==0){
                        pl.statusEffect('Temporary Strength',4*this.active[891][a+1])
                    }else{
                        pl.statusEffect('Temporary Dexterity',4*this.active[891][a+1])
                    }
                }
                if(this.active[892][args[1]+1]>0){
                    if(args[0]>1&&this.detail[892][args[1]]==1){
                        this.battle.addSpecificEnergy(this.active[892][args[1]+1],args[1],6)
                    }
                    this.detail[892][args[1]]=0
                }
                if(this.active[893][args[1]+1]>0){
                    if(args[0]>1&&this.detail[893][args[1]]==1){
                        this.battle.addSpecificEnergy(this.active[893][args[1]+1]*2,args[1],2)
                    }
                    this.detail[893][args[1]]=0
                }
                if(this.active[895][args[1]+1]>0&&args[0]<=3){
                    this.battle.addEnergy(this.active[895][args[1]+1],args[1])
                    this.battle.cardManagers[args[1]].draw(this.active[895][args[1]+1])
                }
                if(this.active[896][args[1]+1]>0&&pl.getStatus('Double Damage')<this.active[896][args[1]+1]){
                    pl.statusEffect('Double Damage',this.active[896][args[1]+1]-pl.getStatus('Double Damage'))
                }
                if(this.active[906][args[1]+1]>0){
                    this.detail[906][args[1]][0]=0
                    this.detail[906][args[1]][1]=0
                    this.detail[906][args[1]][2]=0
                }
                if(this.battle.modded(143)){
                    pl.statusEffect(['Burn','Freeze','Shock'][floor(random(0,3))],1)
                }
                if(this.battle.modded(176)){
                    this.battle.cardManagers[args[1]].randomEffect(2,43,[])
                }
            break
            case 3://enemy dies [id]
                for(let a=0,la=this.battle.players;a<la;a++){
                    pl=this.getPlayer(a)
                    if(this.active[17][a+1]>0){
                        this.battle.cardManagers[a].draw(this.active[17][a+1])
                        this.battle.addSpecificEnergy(this.active[17][a+1],a,6)
                    }
                    if(this.active[94][a+1]>0){
                        pl.statusEffect('Strength',this.active[94][a+1])
                    }
                    if(this.active[95][a+1]>0){
                        pl.statusEffect('Dexterity',this.active[95][a+1])
                    }
                    if(this.active[116][a+1]>0){
                        this.battle.addCurrency(20*this.active[116][a+1],a)
                    }
                    if(this.active[362][a+1]>0){
                        this.battle.cardManagers[a].draw(this.active[362][a+1])
                        this.battle.addSpecificEnergy(this.active[362][a+1]*2,a,5)
                    }
                    if(this.active[463][a+1]>0){
                        pl.statusEffect('Temporary Strength',5*this.active[463][a+1])
                    }
                    if(this.active[476][a+1]>0){
                        pl.addBlock(6*this.active[476][a+1])
                    }
                    if(this.active[576][a+1]>0){
                        pl.statusEffect('Temporary Dexterity',5*this.active[576][a+1])
                    }
                    if(this.active[644][a+1]>0){
                        pl.addBlock(3*this.active[644][a+1])
                    }
                    if(this.active[650][a+1]>0){
                        pl.statusEffect('Temporary Strength',this.active[650][a+1])
                    }
                    if(this.active[651][a+1]>0){
                        pl.statusEffect('Temporary Dexterity',this.active[651][a+1])
                    }
                    if(this.active[669][a+1]>0&&pl.getStatus('Intangible')==0){
                        pl.statusEffect('Intangible',this.active[669][a+1])
                    }
                    if(this.active[709][a+1]>0){
                        this.battle.addSpecificEnergy(this.active[709][a+1],a,6)
                    }
                    if(this.active[710][a+1]>0){
                        this.battle.addSpecificEnergy(this.active[710][a+1]*2,a,5)
                    }
                    if(this.active[711][a+1]>0){
                        this.battle.cardManagers[a].draw(this.active[711][a+1])
                    }
                }
                if(this.active[514][0]>0){
                    this.battle.combatantManager.allEffect(62,['Cannot Die',1,args[0]])
                }
                if(this.battle.modded(15)){
                    for(let a=0,la=this.battle.players;a<la;a++){
                        this.battle.loseCurrency(10,a)
                    }
                }
            break
            case 4://playing card [class,player,card,turnPlayed]
                pl=this.getPlayer(args[1])
                if(this.active[18][args[1]+1]>0){
                    this.detail[18][args[1]]++
                    if(this.detail[18][args[1]]%15==0){
                        this.battle.cardManagers[args[1]].draw(this.active[18][args[1]+1])
                    }
                }
                if(this.active[140][args[1]+1]>0&&args[3][0]>=7){
                    this.battle.cardManagers[this.battle.turn.main].allEffect(2,2)
                    this.battle.setEnergy(0,this.battle.turn.main)
                }
                if(this.active[194][args[1]+1]>0&&args[2].rarity==2){
                    this.battle.cardManagers[args[1]].draw(this.active[194][args[1]+1])
                }
                if(this.active[205][args[1]+1]>0){
                    if(args[2].getCost(0)<1){
                        this.detail[205][args[1]]=''
                    }else{
                        if(this.detail[205][args[1]]==args[2].name){
                            this.battle.addSpecificEnergy(this.active[205][args[1]+1],args[1],6)
                            this.detail[205][args[1]]=''
                        }else{
                            this.detail[205][args[1]]=args[2].name
                        }
                    }
                }
                if(this.active[206][args[1]+1]>0){
                    if(args[2].getCost(0)<=this.detail[206][args[1]][1]){
                        this.detail[206][args[1]][0]=1
                    }else{
                        this.detail[206][args[1]][0]++
                        if(this.detail[206][args[1]][0]>=3){
                            this.battle.addSpecificEnergy(this.active[206][args[1]+1],args[1],6)
                        }
                    }
                    this.detail[206][args[1]][1]=max(args[2].getCost(0),0)
                }
                if(this.active[235][args[1]+1]>0&&args[2].edition!=0){
                    pl.addBlock(2*this.active[235][args[1]+1])
                }
                if(this.active[245][args[1]+1]>0&&args[2].getCost(0)>=3){
                    pl.statusEffect('Energy Next Turn',this.active[245][args[1]+1])
                }
                if(args[2].name=='Fatigue'){
                    if(this.active[251][args[1]+1]>0){
                        this.battle.cardManagers[this.battle.turn.main].draw(this.active[251][args[1]+1])
                    }
                    if(this.active[279][args[1]+1]>0){
                        pl.addBlock(3*this.active[279][args[1]+1])
                    }
                    if(this.active[568][args[1]+1]>0){
                        pl.statusEffect('Vigor',2*this.active[568][args[1]+1])
                    }
                    if(this.active[682][args[1]+1]>0){
                        pl.statusEffect('Vigor',this.active[682][args[1]+1])
                    }
                    if(this.active[667][args[1]+1]>0){
                        pl.addBlock(this.active[667][args[1]+1])
                    }
                    if(this.active[858][args[1]+1]>0){
                        this.battle.cardManagers[args[1]].randomEffect(2,1,[this.active[858][args[1]+1]])
                    }
                }
                if(this.active[293][args[1]+1]>0){
                    this.detail[293][args[1]]++
                    if(this.detail[293][args[1]]%3==0){
                        this.battle.cardManagers[this.battle.turn.main].draw(this.active[293][args[1]+1])
                    }
                }
                if(this.active[296][args[1]+1]>0&&args[3][0]==3){
                    this.battle.addSpecificEnergy(this.active[296][args[1]+1],args[1],6)
                }
                if(this.active[327][args[1]+1]>0&&args[3][0]==6){
                    this.battle.combatantManager.allEffect(43,[3*this.active[327][args[1]+1],pl.id])
                }
                if(this.active[338][args[1]+1]>0&&(args[2].rarity==2&&args[2].list==constants.playerNumber+4||args[2].rarity==2&&args[2].list==constants.playerNumber+5)){
                    this.battle.cardManagers[this.battle.turn.main].draw(2*this.active[338][args[1]+1])
                }
                if(this.active[374][args[1]+1]>0){
                    if(args[2].getCost(0)<1){
                        this.detail[374][args[1]]=''
                    }else{
                        if(this.detail[374][args[1]]==args[2].name){
                            this.battle.addSpecificEnergy(this.active[374][args[1]+1],args[1],0)
                            this.detail[374][args[1]]=''
                        }else{
                            this.detail[374][args[1]]=args[2].name
                        }
                    }
                }
                if(this.active[375][args[1]+1]>0){
                    if(args[2].getCost(0)<=this.detail[375][args[1]][1]){
                        this.detail[375][args[1]][0]=1
                    }else{
                        this.detail[375][args[1]][0]++
                        if(this.detail[375][args[1]][0]>=3){
                            this.battle.addSpecificEnergy(this.active[375][args[1]+1],args[1],0)
                        }
                    }
                    this.detail[375][args[1]][1]=max(args[2].getCost(0),0)
                }
                if(this.active[376][args[1]+1]>0&&args[2].getCost(0)>=3){
                    this.battle.addSpecificEnergy(this.active[376][args[1]+1],args[1],0)
                }
                if(this.active[389][args[1]+1]>0){
                    if(
                        variants.mtg&&arrayCompare(this.detail[389][args[1]],args[2].color)||
                        !variants.mtg&&this.detail[389][args[1]]==args[2].color
                    ){
                        pl.statusEffect('Temporary Strength',2*this.active[389][args[1]+1])
                    }
                    this.detail[389][args[1]]=variants.mtg?copyArray(args[2].color):args[2].color
                }
                if(this.active[423][args[1]+1]>0&&args[2].getCost(0)>=5){
                    this.battle.addSpecificEnergy(this.active[423][args[1]+1],args[1],6)
                }
                if(this.active[430][args[1]+1]>0&&(variants.mtg&&args[2].cost.includes(-3)||!variants.mtg&&args[2].cost==-1)){
                    this.battle.addSpecificEnergy(this.active[430][args[1]+1],args[1],6)
                }
                if(this.active[431][args[1]+1]>0&&(variants.mtg&&args[2].cost.includes(-3)||!variants.mtg&&args[2].cost==-1)){
                    this.battle.addSpecificEnergy(this.active[431][args[1]+1],args[1],0)
                }
                if(this.active[484][args[1]+1]>0&&this.detail[484][args[1]][1]==0){
                    if(args[2].getCost(0)<1){
                        this.detail[484][args[1]][0]=''
                    }else{
                        if(this.detail[484][args[1]][0]==args[2].name){
                            this.battle.cardManagers[args[1]].hand.addAbstract(args[2].type,args[2].level,args[2].color,args[2].edition,[4],[[4]])
                            this.detail[484][args[1]][0]=''
                            this.detail[484][args[1]][1]++
                        }else{
                            this.detail[484][args[1]][0]=args[2].name
                        }
                    }
                }
                if(this.active[499][args[1]+1]>0&&args[2].level==0){
                    pl.addBlock(this.active[499][args[1]+1])
                }
                if(this.active[513][args[1]+1]>0&&args[3][0]==1&&this.battle.attackManager.relPos[0]==0){
                    this.battle.addSpecificEnergy(this.active[513][args[1]+1],args[1],6)
                }
                if(this.active[562][args[1]+1]>0&&args[2].spec.includes(15)){
                    pl.heal(4*this.active[562][args[1]+1])
                }
                if(this.active[569][args[1]+1]>0){
                    this.detail[569][args[1]]++
                    if(this.detail[569][args[1]]%20==0){
                        this.battle.cardManagers[args[1]].draw(this.active[569][args[1]+1])
                    }
                }
                if(this.active[579][args[1]+1]>0&&args[2].spec.includes(3)){
                    this.battle.cardManagers[args[1]].draw(this.active[579][args[1]+1])
                }
                if(this.active[636][args[1]+1]>0&&args[2].spec.includes(3)){
                    pl.addBlock(this.active[636][args[1]+1])
                }
                if(this.active[647][args[1]+1]>0){
                    this.detail[647][args[1]]++
                    if(this.detail[647][args[1]]%10==0){
                        this.battle.cardManagers[args[1]].draw(this.active[647][args[1]+1])
                    }
                }
                if(this.active[648][args[1]+1]>0){
                    this.detail[648][args[1]]++
                    if(this.detail[648][args[1]]%30==0){
                        this.battle.cardManagers[args[1]].draw(this.active[648][args[1]+1])
                    }
                }
                if(this.active[734][args[1]+1]>0){
                    this.detail[734][args[1]]++
                    if(this.detail[734][args[1]]%4==0){
                        this.battle.cardManagers[this.battle.turn.main].draw(this.active[734][args[1]+1])
                    }
                }
                if(this.active[750][args[1]+1]>0&&args[2].getCost(0)>=3){
                    this.battle.combatantManager.areaAbstract(0,[5*this.active[750][args[1]+1]],pl.tilePosition,[7],[0,1],false,0)
                }
                if(this.active[752][args[1]+1]>0&&args[2].getCost(0)>=3){
                    this.battle.addEnergy(this.active[752][args[1]+1],args[1])
                }
                if(this.active[785][args[1]+1]>0&&args[3][0]==5){
                    pl.statusEffect('Temporary Free Card',this.active[785][args[1]+1])
                }
                if(this.active[821][args[1]+1]>0){
                    this.detail[821][args[1]]++
                    if(this.detail[821][args[1]]%12==0){
                        this.battle.addSpecificEnergy(this.active[821][args[1]],args[1],6)
                    }
                }
                if(this.active[832][args[1]+1]>0&&args[2].getCost(0)>=3){
                    this.battle.cardManagers[args[1]].drawAbstract(this.active[832][args[1]+1],1,0,[0])
                }
                if(this.active[836][args[1]+1]>0){
                    this.detail[836][args[1]]++
                    if(this.detail[836][args[1]]%12==0){
                        this.battle.cardManagers[args[1]].draw(this.active[836][args[1]+1])
                    }
                }
                if(this.active[901][args[1]+1]>0&&args[2].edition!=0){
                    pl.addBlock(3*this.active[901][args[1]+1])
                }
                switch(args[0]){
                    case 1:
                        if(this.active[37][args[1]+1]>0&&this.detail[37][args[1]]==0){
                            this.detail[37][args[1]]=1
                        }
                        if(this.active[42][args[1]+1]>0){
                            this.detail[42][args[1]]++
                            if(this.detail[42][args[1]]%8==0){
                                pl.statusEffect('Strength',this.active[42][args[1]+1])
                            }
                        }
                        if(this.active[43][args[1]+1]>0){
                            this.detail[43][args[1]]++
                            if(this.detail[43][args[1]]%8==0){
                                pl.statusEffect('Dexterity',this.active[43][args[1]+1])
                            }
                        }
                        if(this.active[44][args[1]+1]>0){
                            this.detail[44][args[1]]++
                            if(this.detail[44][args[1]]%3==0){
                                pl.addBlock(4*this.active[44][args[1]+1])
                            }
                        }
                        if(this.active[63][args[1]]>0){
                            this.detail[63][args[1]]++
                            if(this.detail[63][args[1]]%12==0){
                                pl.tempStatus[0]*=2
                                //pl.statusEffect('Double Damage',this.active[63][args[1]])
                            }
                        }
                        if(this.active[64][args[1]+1]>0){
                            this.detail[64][args[1]]++
                            if(this.detail[64][args[1]]%12==0){
                                this.battle.addSpecificEnergy(this.active[64][args[1]],args[1],6)
                            }
                        }
                        if(this.active[71][args[1]+1]>0){
                            pl.statusEffect('Temporary Dexterity',this.active[71][args[1]])
                        }
                        if(this.active[204][args[1]+1]>0&&this.detail[204][args[1]]==0){
                            this.detail[204][args[1]]=1
                        }
                        if(this.active[225][args[1]+1]>0&&args[2].rarity==1){
                            pl.heal(this.active[225][args[1]+1])
                        }
                        if(this.active[295][args[1]+1]>0){
                            this.detail[295][args[1]][0]++
                            if(this.detail[295][args[1]][0]%3==0){
                                pl.statusEffect('Strength',this.active[295][args[1]+1])
                            }
                        }
                        if(this.active[331][args[1]+1]>0&&args[2].basic){
                            pl.heal(this.active[331][args[1]+1])
                        }
                        if(this.active[364][args[1]+1]>0&&this.detail[364][args[1]]==0){
                            this.detail[364][args[1]]=1
                        }
                        if(this.active[368][args[1]+1]>0){
                            this.detail[368][args[1]]++
                            if(this.detail[368][args[1]]%8==0){
                                this.battle.addSpecificEnergy(this.active[368][args[1]],args[1],1)
                            }
                        }
                        if(this.active[399][args[1]+1]>0){
                            this.detail[399][args[1]]++
                            if(this.detail[399]%3==2){
                                this.battle.cardManagers[args[1]].deAbstract(1,this.active[399][args[1]+1],[])
                            }
                        }
                        if(this.active[450][args[1]+1]>0&&this.detail[450][args[1]]==0){
                            this.detail[450][args[1]]=1
                        }
                        if(this.active[494][args[1]+1]>0){
                            pl.statusEffect('Temporary Strength',this.active[494][args[1]+1])
                        }
                        if(this.active[545][args[1]+1]>0){
                            this.detail[545][args[1]]++
                            if(this.detail[545]%3==0){
                                //let userCombatant=pl
                                this.battle.combatantManager.areaAbstract(0,[5*this.active[545][args[1]+1]],pl.tilePosition,[7],[0,1],false,0)
                                /*current.particleManager.particles.push(new particle(this.battle.layer,userCombatant.position.x,userCombatant.position.y-50,174,[5,0,0]))
                                current.particleManager.particles.push(new particle(this.battle.layer,userCombatant.position.x,userCombatant.position.y-50,174,[5,20,5]))
                                current.particleManager.particles.push(new particle(this.battle.layer,userCombatant.position.x,userCombatant.position.y-50,174,[5,10,10]))
                                current.particleManager.particles.push(new particle(this.battle.layer,userCombatant.position.x,userCombatant.position.y-50,174,[5,30,15]))*/
                            }
                        }
                        if(this.active[550][args[1]+1]>0&&this.detail[550][args[1]]==0){
                            this.detail[550][args[1]]=1
                        }
                        if(this.active[557][args[1]+1]>0){
                            if(this.detail[557][args[1]][0]==0&&this.detail[557][args[1]][1]>0&&this.detail[557][args[1]][2]>0){
                                this.battle.addSpecificEnergy(this.active[557][args[1]+1],args[1],6)
                            }
                            this.detail[557][args[1]][0]++
                        }
                        if(this.active[558][args[1]+1]>0){
                            if(this.detail[558][args[1]][0]==0&&this.detail[558][args[1]][1]>0&&this.detail[558][args[1]][2]>0){
                                this.battle.addSpecificEnergy(this.active[558][args[1]+1],args[1],6)
                            }
                            this.detail[558][args[1]][0]++
                        }
                        if(this.active[677][args[1]+1]>0){
                            this.detail[677][args[1]]++
                            if(this.detail[677]%3==0){
                                //let userCombatant=pl
                                this.battle.combatantManager.areaAbstract(0,[this.active[677][args[1]+1]],pl.tilePosition,[7],[0,1],false,0)
                            }
                        }
                        if(this.active[716][args[1]+1]>0){
                            this.detail[716][args[1]]++
                            if(this.detail[716][args[1]]%6==0){
                                pl.statusEffect('Strength',this.active[716][args[1]+1])
                            }
                        }
                        if(this.active[717][args[1]+1]>0){
                            this.detail[717][args[1]]++
                            if(this.detail[717][args[1]]%6==0){
                                pl.statusEffect('Dexterity',this.active[717][args[1]+1])
                            }
                        }
                        if(this.active[718][args[1]+1]>0){
                            this.detail[718][args[1]]++
                            if(this.detail[718][args[1]]%3==0){
                                pl.addBlock(6*this.active[718][args[1]+1])
                            }
                        }
                        if(this.active[753][args[1]+1]>0&&this.detail[753][args[1]]==0){
                            this.detail[753][args[1]]=1
                        }
                        if(this.active[883][args[1]+1]>0){
                            this.detail[883][args[1]]++
                            if(this.detail[883]%3==2){
                                this.battle.cardManagers[args[1]].deAbstract(1,this.active[883][args[1]+1],[])
                            }
                        }
                        if(this.active[906][args[1]+1]>0){
                            if(this.detail[906][args[1]][0]==0&&this.detail[906][args[1]][1]>0&&this.detail[906][args[1]][2]>0){
                                this.getPlayer(args[1]).statusEffect('Strength',this.active[906][args[1]+1])
                            }
                            this.detail[906][args[1]][0]++
                        }
                    break
                    case 2:
                        if(this.active[73][args[1]+1]>0){
                            this.detail[73][args[1]]++
                            if(this.detail[73][args[1]]%3==0){
                                pl.statusEffect('Metallicize',2*this.active[73][args[1]+1])
                            }
                        }
                        if(this.active[78][args[1]+1]>0){
                            this.detail[78][args[1]]++
                            if(this.detail[78][args[1]]%16==0){
                                pl.statusEffect('Buffer',this.active[78][args[1]+1])
                            }
                        }
                        if(this.active[295][args[1]+1]>0){
                            this.detail[295][args[1]][1]++
                            if(this.detail[295][args[1]][1]%3==0){
                                pl.statusEffect('Dexterity',this.active[295][args[1]+1])
                            }
                        }
                        if(this.active[331][args[1]+1]>0&&args[2].basic){
                            pl.heal(this.active[331][args[1]+1])
                        }
                        if(this.active[452][args[1]+1]>0){
                            this.detail[452][args[1]]++
                            if(this.detail[452][args[1]]%8==0){
                                this.battle.addSpecificEnergy(this.active[452][args[1]],args[1],6)
                            }
                        }
                        if(this.active[453][args[1]+1]>0){
                            this.detail[453][args[1]]++
                            if(this.detail[453][args[1]]%6==0){
                                this.battle.addSpecificEnergy(this.active[453][args[1]],args[1],6)
                            }
                        }
                        if(this.active[546][args[1]+1]>0){
                            this.detail[546][args[1]]++
                            if(this.detail[546]%3==0){
                                //let userCombatant=pl
                                this.battle.combatantManager.areaAbstract(0,[5*this.active[546][args[1]+1]],pl.tilePosition,[7],[0,1],false,0)
                                /*current.particleManager.particles.push(new particle(this.battle.layer,userCombatant.position.x,userCombatant.position.y-50,174,[5,0,0]))
                                current.particleManager.particles.push(new particle(this.battle.layer,userCombatant.position.x,userCombatant.position.y-50,174,[5,20,5]))
                                current.particleManager.particles.push(new particle(this.battle.layer,userCombatant.position.x,userCombatant.position.y-50,174,[5,10,10]))
                                current.particleManager.particles.push(new particle(this.battle.layer,userCombatant.position.x,userCombatant.position.y-50,174,[5,30,15]))*/
                            }
                        }
                        if(this.active[557][args[1]+1]>0){
                            if(this.detail[557][args[1]][1]==0&&this.detail[557][args[1]][0]>0&&this.detail[557][args[1]][2]>0){
                                this.battle.addSpecificEnergy(this.active[557][args[1]+1],args[1],6)
                            }
                            this.detail[557][args[1]][1]++
                        }
                        if(this.active[558][args[1]+1]>0){
                            if(this.detail[558][args[1]][1]==0&&this.detail[558][args[1]][0]>0&&this.detail[558][args[1]][2]>0){
                                this.battle.addSpecificEnergy(this.active[558][args[1]+1],args[1],6)
                            }
                            this.detail[558][args[1]][1]++
                        }
                        if(this.active[566][args[1]+1]>0){
                            pl.statusEffect('Temporary Strength',this.active[566][args[1]])
                        }
                        if(this.active[567][args[1]+1]>0){
                            pl.statusEffect('Temporary Dexterity',this.active[567][args[1]])
                        }
                        if(this.active[678][args[1]+1]>0){
                            this.detail[678][args[1]]++
                            if(this.detail[678]%3==0){
                                //let userCombatant=pl
                                this.battle.combatantManager.areaAbstract(0,[this.active[678][args[1]+1]],po.tilePosition,[7],[0,1],false,0)
                            }
                        }
                        if(this.active[751][args[1]]>0){
                            this.detail[751][args[1]]++
                            if(this.detail[751][args[1]]%12==0){
                                pl.tempStatus[7]*=2
                                //pl.statusEffect('Conditioning',this.active[751][args[1]])
                            }
                        }
                        if(this.active[830][args[1]+1]>0){
                            this.detail[830][args[1]]++
                            if(this.detail[830][args[1]]%12==0){
                                this.battle.addSpecificEnergy(this.active[830][args[1]],args[1],6)
                            }
                        }
                        if(this.active[831][args[1]+1]>0){
                            this.detail[831][args[1]]++
                            if(this.detail[831][args[1]]%8==0){
                                this.battle.addSpecificEnergy(this.active[831][args[1]],args[1],6)
                            }
                        }
                        if(this.active[906][args[1]+1]>0){
                            if(this.detail[906][args[1]][1]==0&&this.detail[906][args[1]][0]>0&&this.detail[906][args[1]][2]>0){
                                this.getPlayer(args[1]).statusEffect('Strength',this.active[906][args[1]+1])
                            }
                            this.detail[906][args[1]][1]++
                        }
                    break
                    case 3:
                        if(this.active[557][args[1]+1]>0){
                            if(this.detail[557][args[1]][2]==0&&this.detail[557][args[1]][0]>0&&this.detail[557][args[1]][1]>0){
                                this.battle.addSpecificEnergy(this.active[557][args[1]+1],args[1],6)
                            }
                            this.detail[557][args[1]][2]++
                        }
                        if(this.active[558][args[1]+1]>0){
                            if(this.detail[558][args[1]][2]==0&&this.detail[558][args[1]][0]>0&&this.detail[558][args[1]][1]>0){
                                this.battle.addSpecificEnergy(this.active[558][args[1]+1],args[1],6)
                            }
                            this.detail[558][args[1]][2]++
                        }
                        if(this.active[906][args[1]+1]>0){
                            if(this.detail[906][args[1]][2]==0&&this.detail[906][args[1]][0]>0&&this.detail[906][args[1]][1]>0){
                                this.getPlayer(args[1]).statusEffect('Strength',this.active[906][args[1]+1])
                            }
                            this.detail[906][args[1]][2]++
                        }
                    break
                    case 4:
                        if(this.active[20][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].randomEffect(2,1,[this.active[20][args[1]+1]])
                        }
                        if(this.active[27][args[1]+1]>0){
                            pl.heal(2*this.active[27][args[1]+1])
                        }
                        if(this.active[335][args[1]+1]>0){
                            pl.statusEffect('Vulnerable',this.active[335][args[1]+1])
                        }
                        if(this.active[359][args[1]+1]>0){
                            this.battle.cardManagers[args[1]].draw(this.active[359][args[1]+1])
                        }
                        if(this.active[403][args[1]+1]>0){
                            this.battle.addSpecificEnergy([this.active[403][args[1]+1]],args[1],2)
                        }
                        if(this.active[442][args[1]+1]>0&&this.detail[442][args[1]]<this.active[442][args[1]+1]){
                            this.detail[442][args[1]]++
                            this.battle.cardManagers[args[1]].hand.cards.push(copyCardNewAbstract(args[[2]],0,[[-1]]))
                        }
                        if(this.active[466][args[1]+1]>0){
                            for(let a=0,la=this.active[466][args[1]+1];a<la;a++){
                                this.battle.cardManagers[args[1]].hand.randomEffect(0)
                            }
                        }
                        if(this.active[467][args[1]+1]>0){
                            pl.addBlock(6*this.active[467][args[1]+1])
                        }
                        if(this.active[565][0]>0){
                            this.battle.combatantManager.allEffect(48,['Weak',this.active[565][0]])
                        }
                        if(this.active[703][args[1]+1]>0){
                            this.battle.combatantManager.allEffect(43,[8*this.active[703][args[1]+1]],pl.id)
                        }
                        if(this.active[879][args[1]+1]>0){
                            pl.statusEffect('Strength',this.active[879][args[1]+1])
                        }
                        if(this.active[884][0]>0){
                            this.battle.combatantManager.allEffect(48,['Vulnerable',this.active[884][0]])
                        }
                        if(this.battle.modded(84)){
                            pl.loseHealth(3)
                        }
                    break
                    case 11:
                        if(this.active[343][args[1]+1]>0){
                            this.detail[343][args[1]]++
                            if(this.detail[343][args[1]]%8==0){
                                this.battle.cardManagers[args[1]].draw(2*this.active[343][args[1]+1])
                            }
                        }
                        if(this.active[548][args[1]+1]>0){
                            pl.statusEffect('Temporary Strength',this.active[548][args[1]+1])
                        }
                        if(this.active[553][args[1]+1]>0){
                            this.detail[553][args[1]]++
                            if(this.detail[553][args[1]]%8==0){
                                pl.addBlock(6*this.active[553][args[1]+1])
                            }
                        }
                        if(this.active[588][args[1]+1]>0){
                            pl.statusEffect('Temporary Dexterity',this.active[588][args[1]+1])
                        }
                        if(this.active[712][args[1]+1]>0){
                            this.detail[712][args[1]]++
                            if(this.detail[712]%6==0){
                                this.battle.combatantManager.areaAbstract(0,[5*this.active[712][args[1]+1]],pl.tilePosition,[7],[0,1],false,0)
                            }
                        }
                        if(this.active[713][args[1]+1]>0){
                            this.detail[713][args[1]]++
                            if(this.detail[713][args[1]]%6==0){
                                this.battle.cardManagers[args[1]].draw(2*this.active[713][args[1]+1])
                            }
                        }
                        if(this.active[714][args[1]+1]>0){
                            this.detail[714][args[1]]++
                            if(this.detail[714][args[1]]%6==0){
                                pl.addBlock(6*this.active[714][args[1]+1])
                            }
                        }
                        if(this.active[810][args[1]+1]>0&&this.detail[810][args[1]]==0){
                            this.detail[810][args[1]]=1
                        }
                        if(this.active[837][args[1]+1]>0){
                            this.detail[837][args[1]]++
                            if(this.detail[837]%3==0){
                                this.battle.combatantManager.areaAbstract(0,[5*this.active[837][args[1]+1]],pl.tilePosition,[7],[0,1],false,0)
                            }
                        }
                        if(this.active[838][args[1]+1]>0){
                            this.detail[838][args[1]]++
                            if(this.detail[838][args[1]]%3==0){
                                pl.addBlock(6*this.active[838][args[1]+1])
                            }
                        }
                        if(this.active[839][args[1]+1]>0){
                            this.detail[839][args[1]]++
                            if(this.detail[839][args[1]]%3==0){
                                this.battle.cardManagers[args[1]].draw(this.active[839][args[1]+1])
                            }
                        }
                    break
                }
            break
            case 5://adding card [player,card]
                pl=this.getPlayer(args[0])
                if(this.active[40][args[0]+1]>0){
                    this.battle.addCurrency(20*this.active[40][args[0]+1],args[0])
                }
                if(this.active[274][args[0]+1]>0){
                    pl.gainMaxHP(this.active[274][args[0]+1])
                }
                if(this.active[337][args[0]+1]>0){
                    this.battle.cardManagers[args[0]].deck.removeDupes()
                }
                if(this.active[539][args[0]+1]>0){
                    pl.heal(5*this.active[539][args[0]+1])
                }
                if(this.active[547][args[0]+1]>0&&args[1].class==4){
                    //this.battle.overlayManager.overlays[25][args[0]].active=true
                    //this.battle.overlayManager.overlays[25][args[0]].activate([0,reward])
                    this.battle.overlayManager.overlays[0][args[0]].active=true
                    let reward=[]
                    for(let a=0,la=this.active[547][args[0]+1];a<la;a++){
                        reward.push({type:1,value:[random(0,1)<this.battle.nodeManager.world*(game.ascend>=12&&game.diff>=9?0.125:0.25)?1:0,this.hasRelic(164,a)?floor(random(0,2.25)):floor(random(0,1.5)),0]})
                    }
                    this.battle.overlayManager.overlays[0][args[0]].activate([1,reward])
                }
                if(this.active[676][args[0]+1]>0){
                    pl.heal(this.active[676][args[0]+1])
                }
                if(this.active[687][args[0]+1]>0){
                    pl.heal(3*this.active[687][args[0]+1])
                }
                if(this.active[688][args[0]+1]>0&&args[1].edition!=0){
                    pl.heal(10*this.active[688][args[0]+1])
                }
                if(this.active[689][args[0]+1]>0&&args[1].edition!=0){
                    this.battle.addCurrency(50*this.active[689][args[0]+1],args[0])
                }
            break
            case 6://taking damage [player,damage]
                pl=this.getPlayer(args[0])
                if(this.active[39][args[0]+1]>0&&this.detail[39][args[0]]==0){
                    this.detail[39][args[0]]=1
                    this.battle.cardManagers[args[0]].draw(3*this.active[39][args[0]+1])
                }
                if(this.active[48][args[0]+1]>0){
                    pl.statusEffect('Block Next Turn',3*this.active[48][args[0]+1])
                }
                if(this.active[366][args[0]+1]>0&&this.detail[366][args[0]]==0){
                    this.detail[366][args[0]]=1
                    if(this.battle.turn.main<=args[0]){
                        this.battle.addSpecificEnergy(this.active[366][args[0]+1],args[0],6)
                    }else{
                        pl.statusEffect('Energy Next Turn',this.active[366][args[0]+1])
                    }
                }
                if(this.active[367][args[0]+1]>0&&this.detail[367][args[0]]==0){
                    this.detail[367][args[0]]=1
                    if(this.battle.turn.main<=args[0]){
                        this.battle.addSpecificEnergy(this.active[367][args[0]+1]*2,args[0],1)
                    }else{
                        pl.statusEffect('(W) Next Turn',this.active[367][args[0]+1])
                    }
                }
            break
            case 7://entering node [node]
                for(let a=0,la=this.relics.length;a<la;a++){
                    if(this.relics[a].active){
                        switch(this.relics[a].type){
                            case 321:
                                if(this.detail[321][this.relics[a].player]==0){
                                    this.relics[a].value+=20
                                }else{
                                    this.relics[a].value=floor(this.relics[a].value*0.9)
                                }
                            break
                            case 534:
                                if(floor(random(0,5))==0){
                                    let type=535+floor(random(0,2))
                                    this.active[534][0]--
                                    this.active[534][this.relics[a].player+1]--
                                    this.active[type][0]++
                                    this.active[type][this.relics[a].player+1]++
                                    this.relics[a].type=type
                                    this.relics[a].base()
                                }
                            break
                            case 535:
                                if(floor(random(0,5))==0){
                                    let type=534+floor(random(0,2))*2
                                    this.active[535][0]--
                                    this.active[535][this.relics[a].player+1]--
                                    this.active[type][0]++
                                    this.active[type][this.relics[a].player+1]++
                                    this.relics[a].type=type
                                    this.relics[a].base()
                                }
                            break
                            case 536:
                                if(floor(random(0,5))==0){
                                    let type=534+floor(random(0,2))
                                    this.active[536][0]--
                                    this.active[536][this.relics[a].player+1]--
                                    this.active[type][0]++
                                    this.active[type][this.relics[a].player+1]++
                                    this.relics[a].type=type
                                    this.relics[a].base()
                                }
                            break
                        }
                    }
                }
                for(let a=0,la=this.battle.players;a<la;a++){
                    pl=this.getPlayer(a)
                    if(this.active[91][a+1]>0&&args[0]!=4){
                        this.battle.addCurrency(20*this.active[91][a+1],a)
                    }
                    if(this.active[166][a+1]>0){
                        this.battle.addCurrency(10*this.active[166][a+1],a)
                    }
                    if(this.active[210][a+1]>0&&this.battle.currency.money[a]>=1000){
                        this.battle.addCurrency(40*this.active[210][a+1],a)
                    }
                    if(this.active[221][a+1]>0&&this.battle.nodeManager.world>=2){
                        this.battle.addCurrency(1000*this.active[221][a+1],a)
                        for(let b=0,lb=this.active[221][a+1];b<lb;b++){
                            this.loseRelic(221,a)
                        }
                    }
                    if(this.active[346][a+1]>0&&args[0]!=4){
                        for(let b=0,lb=this.active[346][a+1];b<lb;b++){
                            this.battle.itemManager.addRandomItem(a)
                        }
                    }
                    if(this.active[657][a+1]>0&&this.battle.nodeManager.world>=2){
                        for(let b=0,lb=max(this.active[657][a+1],this.detail[657][a].length);b<lb;b++){
                            this.battle.cardManagers[a].deck.add(...this.detail[657][a][b])
                        }
                        for(let b=0,lb=this.active[657][a+1];b<lb;b++){
                            this.loseRelic(657,a)
                        }
                    }
                    if(this.active[658][a+1]>0&&this.battle.nodeManager.world>=2){
                        for(let b=0,lb=max(this.active[658][a+1],this.detail[658][a].length);b<lb;b++){
                            this.addRelic(this.detail[658][a][b],a)
                        }
                        for(let b=0,lb=this.active[658][a+1];b<lb;b++){
                            this.loseRelic(658,a)
                        }
                    }
                    if(this.active[735][a+1]>0&&this.battle.nodeManager.world>=2){
                        for(let b=0,lb=max(this.active[735][a+1],this.detail[735][a].length);b<lb;b++){
                            switch(this.detail[735][a][b][0]){
                                case 0:
                                    this.battle.cardManagers[a].deck.add(...this.detail[735][a][b][1])
                                break
                                case 1:
                                    this.addRelic(this.detail[735][a][b][1],a)
                                break
                            }
                        }
                        for(let b=0,lb=this.active[735][a+1];b<lb;b++){
                            this.loseRelic(735,a)
                        }
                    }
                    if(this.active[871][a+1]>0&&this.battle.nodeManager.world>=2){
                        this.battle.itemManager.addSetItem(2,a)
                        this.battle.addCurrency(300,a)
                        this.getPlayer(a).gainMaxHP(10)
                        this.battle.overlayManager.overlays[3][a].active=true
                        this.battle.overlayManager.overlays[3][a].activate([0,2,0])
                        this.battle.cardManagers[a].randomEffect(0,2,[0])
                        this.loseRelic(871,a)
                    }
                    if(this.active[903][a+1]>0){
                        this.battle.addCurrency(20*this.active[903][a+1],a)
                    }
                    switch(args[0]){
                        case 1://elite
                            if(this.active[825][a+1]>0&&this.detail[825][a]>0){
                                this.detail[825][a]=0
                            }
                        break
                        case 3://rest
                            if(this.active[38][a+1]>0&&this.detail[38][a]==0){
                                this.detail[38][a]=1
                            }
                            if(this.active[262][a+1]>0&&this.battle.currency.money[a]<=500){
                                pl.heal(20*this.active[262][a+1])
                            }
                            if(this.active[308][a+1]>0&&this.detail[308][a]>0){
                                this.detail[308][a]=0
                            }
                            if(this.active[310][a+1]>0){
                                this.battle.overlayManager.overlays[25][a].active=true
                                this.battle.overlayManager.overlays[25][a].activate([0,[]])
                                for(let b=0,lb=this.active[310][a+1];b<lb;b++){
                                    this.battle.overlayManager.overlays[25][a].activate([1,[{type:1,value:[0,0,0]}]])
                                }
                            }
                            if(this.active[325][a+1]>0){
                                pl.gainMaxHP(2*this.active[325][a+1])
                            }
                            if(this.active[365][a+1]>0&&this.detail[365][a]==0){
                                this.detail[365][a]=1
                            }
                            if(this.active[552][a+1]>0){
                                for(let b=0,lb=this.active[552][a+1];b<lb;b++){
                                    this.battle.itemManager.addRandomItem(a)
                                }
                            }
                            if(this.active[638][a+1]>0&&this.detail[365][a]==0){
                                this.detail[638][a]=1
                            }
                            if(this.active[639][a+1]>0&&this.detail[639][a]==0){
                                this.detail[639][a]=1
                            }
                            if(this.active[690][a+1]>0){
                                pl.gainMaxHP(this.active[690][a+1])
                            }
                            if(this.active[783][a+1]>0&&this.detail[783][a]>0){
                                this.detail[783][a]=0
                            }
                            if(this.battle.modded(183)){
                                pl.loseHealth(10)
                            }
                        break
                        case 4://shop
                            if(this.active[91][a+1]>0){
                                this.loseRelic(91,a)
                            }
                            if(this.active[92][a+1]>0){
                                pl.heal(10*this.active[92][a+1])
                            }
                            if(this.active[93][a+1]>0&&this.detail[93][a]==0){
                                this.detail[93][a]=1
                            }
                            if(this.active[118][a+1]>0&&this.detail[118][a]==1){
                                this.detail[118][a]=0
                            }
                            if(this.active[263][a+1]>0){
                                this.battle.addCurrency(50*this.active[263][a+1],a)
                            }
                            if(this.active[326][a+1]>0){
                                pl.gainMaxHP(2*this.active[326][a+1])
                            }
                            if(this.active[346][a+1]>0){
                                this.loseRelic(346,a)
                            }
                            if(this.active[370][a+1]>0&&this.detail[370][a]==0){
                                this.detail[370][a]=1
                            }
                            if(this.active[642][a+1]>0){
                                this.battle.addCurrency(20*this.active[642][a+1],a)
                            }
                            if(this.active[655][a+1]>0&&this.detail[655][a]==0){
                                this.detail[655][a]=1
                            }
                            if(this.active[656][a+1]>0&&this.detail[656][a]==0){
                                this.detail[656][a]=1
                            }
                            if(this.active[665][a+1]>0){
                                pl.heal(4*this.active[665][a+1])
                            }
                            if(this.active[691][a+1]>0){
                                pl.gainMaxHP(this.active[691][a+1])
                            }
                            if(this.active[882][a+1]>0){
                                pl.heal(10*this.active[882][a+1])
                                this.battle.addCurrency(50*this.active[882][a+1],a)
                            }
                            if(this.battle.modded(184)){
                                pl.loseHealth(10)
                            }
                        break
                        case 6:
                            if(this.active[483][a+1]>0){
                                pl.heal(20*this.active[483][a+1])
                            }
                        break
                    }
                    if(this.active[321][a+1]>0&&this.detail[321][a]==0&&floor(random(0,10))==0){this.detail[321][a]=1}
                }
                if(this.battle.modded(39)){
                    for(let a=0,la=this.battle.players;a<la;a++){
                        this.battle.loseCurrency(5,a)
                    }
                }
            break
            case 8://skipping card [player,cards]
                if(this.active[49][args[0]+1]>0){
                    this.getPlayer(args[0]).gainMaxHP(2*this.active[49][args[0]+1])
                }
                if(this.active[101][args[0]+1]>0){
                    this.battle.addCurrency(10*this.active[101][args[0]+1],args[0])
                }
                if(this.active[521][args[0]+1]>0){
                    this.detail[521][args[0]]=1
                }
                if(this.active[796][args[0]+1]>0){
                    this.detail[796][args[0]]++
                    if(this.detail[796][args[0]]%3==0){
                        this.addRandomRelic(args[0])
                    }
                }
                if(this.active[886][args[0]+1]>0){
                    this.battle.addCurrency(80*this.active[886][args[0]+1],args[0])
                }
                if(this.active[900][args[0]+1]>0){
                    this.detail[900][args[0]]=1
                }
            break
            case 9://end of player turn [turn,player]
                if(this.active[68][args[1]+1]>0||this.active[632][args[1]+1]>0){
                    let player=this.getPlayer(args[1])
                    if(player.block<=0){
                        player.addBlock(6*this.active[68][args[1]+1]+3*this.active[632][args[1]+1])
                    }
                }
                if(this.active[469][args[1]+1]>0){
                    let player=this.getPlayer(args[1])
                    if(player.block>0){
                        player.addBlock(2*this.active[469][args[1]+1])
                    }
                }
                if(this.active[549][args[1]+1]>0){
                    let player=this.getPlayer(args[1])
                    if(player.block>=20){
                        player.addBlock(6*this.active[549][args[1]+1])
                    }
                }
                if(this.active[550][args[1]+1]>0){
                    if(this.detail[550][args[1]]==0){
                        this.getPlayer(args[1]).addBlock(8*this.active[550][args[1]+1])
                    }
                    this.detail[550][args[1]]=0
                }
                if(this.active[747][args[1]+1]>0&&this.battle.cardManagers[args[1]].hand.cards.length==0){
                    this.battle.combatantManager.areaAbstract(0,[20*this.active[747][args[1]+1]],this.getPlayer(args[1]).tilePosition,[7],[0,1],false,0)
                }
                if(this.active[892][args[1]+1]>0&&this.detail[892][args[1]]==0&&this.battle.cardManagers[args[1]].hand.cards.length<=1){
                    this.detail[892][args[1]]=1
                }
                if(this.active[893][args[1]+1]>0&&this.detail[893][args[1]]==0&&this.battle.cardManagers[args[1]].hand.cards.length<=1){
                    this.detail[893][args[1]]=1
                }
            break
            case 10://card exhausted [player,card]
                if(this.active[113][args[0]+1]>0){
                    for(let a=0,la=this.active[113][args[0]+1];a<la;a++){
                        this.battle.cardManagers[args[0]].addRandomAbstract(2,0,0,0,0,[],[3])
                    }
                }
                if(this.active[394][args[0]+1]>0&&args[1].getCost(0)>0){
                    this.battle.addSpecificEnergy(this.active[394][args[0]+1],args[0],0)
                }
                if(this.active[544][args[0]+1]>0){
                    this.detail[544][args[0]]++
                    if(this.detail[544][args[0]]%5==0){
                        this.battle.cardManagers[args[0]].draw(this.active[544][args[0]+1])
                    }
                }
                if(this.active[649][args[0]+1]>0){
                    this.detail[649][args[0]]++
                    if(this.detail[649][args[0]]%6==0){
                        this.battle.cardManagers[args[0]].draw(this.active[649][args[0]+1])
                    }
                }
                if(this.active[668][args[0]+1]>0){
                    this.detail[668][args[0]]++
                    if(this.detail[668][args[0]]%12==0){
                        this.battle.cardManagers[args[0]].draw(this.active[668][args[0]+1])
                    }
                }
                if(this.active[694][args[0]+1]>0){
                    this.battle.combatantManager.randomEnemyEffect(11,[this.active[694][args[0]+1],this.getPlayer(args[0]).id,1])
                }
                if(this.active[695][args[0]+1]>0){
                    this.getPlayer(args[0]).addBlock(this.active[695][args[0]+1])
                }
                if(this.active[862][args[0]+1]>0){
                    this.detail[862][args[0]]++
                    if(this.detail[862][args[0]]%6==0){
                        this.battle.overlayManager.overlays[19][args[0]].active=true
                        this.battle.overlayManager.overlays[19][args[0]].activate([])
                    }
                }
            break
            case 11://removing card [player,class]
                if(this.active[104][args[0]+1]>0){
                    this.getPlayer(args[0]).gainMaxHP(7*this.active[104][args[0]+1])
                }
                if(this.active[199][args[0]+1]>0){
                    for(let a=0,la=this.active[199][args[0]+1];a<la;a++){
                        this.battle.cardManagers[args[0]].randomEffect(0,2,[0])
                    }
                }
                if(this.active[212][args[0]+1]>0&&args[1]==3){
                    this.battle.addCurrency(400*this.active[212][args[0]+1],args[0])
                }
            break
            case 12://preentering node [node]
                switch(args[0]){
                    case 5://event
                        for(let a=0,la=this.battle.players;a<la;a++){
                            pl=this.getPlayer(a)
                            if(this.active[99][a+1]>0){
                                pl.heal(5*this.active[99][a+1])
                            }
                            if(this.active[666][a+1]>0){
                                pl.heal(2*this.active[666][a+1])
                            }
                            if(this.active[696][a+1]>0){
                                this.battle.addCurrency(20*this.active[696][a+1],a)
                            }
                        }
                    break
                }
            break
            case 13://make purchase [player]
                if(this.active[189][args[0]+1]>0){
                    for(let a=0,la=this.active[189][args[0]+1];a<la;a++){
                        this.battle.itemManager.addRandomItem(args[0])
                    }
                }
            break
            case 14://leftover energy [player,energy]
                if(args[1]>0){
                    pl=this.getPlayer(args[0])
                    if(this.active[179][args[0]+1]>0){
                        pl.statusEffect('Temporary Strength Next Turn',this.active[179][args[0]+1]*args[1])
                    }
                    if(this.active[198][args[0]+1]>0){
                        pl.addBlock(4*this.active[198][args[0]+1]*args[1])
                    }
                    if(this.active[252][args[0]+1]>0&&args[1]>=2){
                        pl.statusEffect('Double Damage',this.active[252][args[0]+1])
                    }
                    if(this.active[347][args[0]+1]>0){
                        pl.loseHealth(4*this.active[347][args[0]+1]*args[1])
                    }
                    if(this.active[372][args[0]+1]>0){
                        pl.statusEffect('Temporary Strength Next Turn',this.active[372][args[0]+1]*args[1])
                    }
                    if(this.active[373][args[0]+1]>0){
                        pl.addBlock(2*this.active[373][args[0]+1]*args[1])
                    }
                    if(this.active[377][args[0]+1]>0&&args[1]>=3){
                        pl.statusEffect('Double Damage',this.active[377][args[0]+1])
                    }
                    if(this.active[395][args[0]+1]>0){
                        pl.addBarrier(3*this.active[395][args[0]+1])
                    }
                    if(this.active[490][args[0]+1]>0){
                        pl.statusEffect('Temporary Dexterity Next Turn',this.active[490][args[0]+1]*args[1])
                    }
                    if(this.active[515][args[0]+1]>0){
                        pl.statusEffect('Temporary Dexterity Next Turn',this.active[515][args[0]+1]*args[1])
                    }
                    if(this.active[652][args[0]+1]>0){
                        pl.statusEffect('Temporary Strength Next Turn',2*this.active[652][args[0]+1]*args[1])
                    }
                    if(this.active[653][args[0]+1]>0){
                        pl.statusEffect('Temporary Dexterity Next Turn',2*this.active[653][args[0]+1]*args[1])
                    }
                    if(this.active[725][args[0]+1]>0){
                        pl.statusEffect('Energy Next Turn',2*this.active[725][args[0]+1])
                    }
                }
            break
            case 15://rewards [player,class,access,turn]
                switch(args[1]){
                    case -1:
                        if(this.active[208][args[0]+1]>0&&args[3]<=5){
                            for(let a=0,la=this.active[208][args[0]+1];a<la;a++){
                                args[2].push({type:0,value:[50]})
                            }
                        }
                        if(this.active[396][args[0]+1]>0){
                            for(let a=0,la=this.active[396][args[0]+1];a<la;a++){
                                args[2].push({type:3,value:[this.battle.itemManager.makeRandom()]})
                            }
                        }
                        if(this.active[724][args[0]+1]>0){
                            this.detail[724][args[0]]++
                            if(this.detail[724][args[0]]%6==0){
                                for(let a=0,la=this.active[724][args[0]+1];a<la;a++){
                                    args[2].push({type:5,value:[1]})
                                }
                            }
                        }
                    break
                    case 1:
                        if(this.active[171][args[0]+1]>0){
                            for(let a=0,la=2*this.active[171][args[0]+1];a<la;a++){
                                args[2].push({type:2,value:[this.battle.relicManager.makeRelicSelection([[0,0,0,1,1,2][floor(random(0,6))]])]})
                            }
                        }
                        if(this.active[391][args[0]+1]>0){
                            for(let a=0,la=this.active[391][args[0]+1];a<la;a++){
                                args[2].push({type:12,value:[0,floor(random(0,1.5)),1]})
                            }
                        }
                        if(this.active[426][args[0]+1]>0){
                            for(let a=0,la=this.active[426][args[0]+1];a<la;a++){
                                args[2].push({type:2,value:[this.battle.relicManager.makeRelicSelection([[0,0,0,1,1,2][floor(random(0,6))]])]})
                            }
                        }
                        if(this.active[432][args[0]+1]>0){
                            for(let a=0,la=this.active[432][args[0]+1];a<la;a++){
                                args[2].push({type:5,value:[1]})
                            }
                        }
                        if(this.active[561][args[0]+1]>0){
                            for(let a=0,la=this.active[561][args[0]+1];a<la;a++){
                                args[2].push({type:1,value:[0,2,0]})
                            }
                        }
                        if(this.active[801][args[0]+1]>0){
                            for(let a=0,la=this.active[801][args[0]+1];a<la;a++){
                                args[2].push({type:2,value:[this.battle.relicManager.makeRelicSelection([[0,0,0,1,1,2][floor(random(0,6))]])]})
                            }
                        }
                    break
                    case 2:
                        if(this.active[342][args[0]+1]>0){
                            for(let a=0,la=this.active[342][args[0]+1];a<la;a++){
                                args[2].push({type:2,value:[this.battle.relicManager.makeRelicSelection([[0,0,0,1,1,2][floor(random(0,6))]])]})
                            }
                        }
                        if(this.active[176][args[0]+1]>0){
                            for(let a=0,la=this.active[176][args[0]+1];a<la;a++){
                                args[2].push({type:8,value:[1]})
                            }
                        }
                        if(this.active[177][args[0]+1]>0){
                            for(let a=0,la=this.active[177][args[0]+1];a<la;a++){
                                args[2].push({type:7,value:[1]})
                            }
                        }
                        if(this.active[202][args[0]+1]>0){
                            for(let a=0,la=this.active[202][args[0]+1];a<la;a++){
                                args[2].push({type:9,value:[1]})
                            }
                        }
                        if(this.active[203][args[0]+1]>0){
                            for(let a=0,la=this.active[203][args[0]+1];a<la;a++){
                                args[2].push({type:10,value:[1]})
                            }
                        }
                        if(this.active[240][args[0]+1]>0){
                            for(let a=0,la=this.active[240][args[0]+1];a<la;a++){
                                args[2].push({type:11,value:[0,3,16]})
                            }
                        }
                        if(this.active[391][args[0]+1]>0){
                            for(let a=0,la=this.active[391][args[0]+1];a<la;a++){
                                args[2].push({type:12,value:[0,floor(random(0,1.5)),1]})
                            }
                        }
                    break
                }
            break
            case 16://shuffle pile [pile,player]
                if(this.active[316][args[1]+1]>0&&args[0]==1){
                    for(let a=0,la=this.active[316][args[1]+1];a<la;a++){
                        this.battle.cardManagers[args[1]].hand.add(findName('Miracle',types.card),0,0)
                    }
                }
                if(this.active[480][args[1]+1]>0&&args[0]==1){
                    this.battle.combatantManager.randomEnemyEffect(3,[5*this.active[480][args[1]+1],this.getPlayer(args[1]).id])
                }
                if(this.active[754][args[1]+1]>0&&args[0]==1){
                    this.getPlayer(args[1]).addBlock(6*this.active[754][args[1]+1])
                }
                if(this.active[781][args[1]+1]>0&&args[0]==1){
                    for(let a=0,la=this.active[781][args[1]+1];a<la;a++){
                        this.battle.dropDrawShuffle(floor(random(0,this.battle.players)),findName('Hurt',types.card),0,constants.playerNumber+1)
                    }
                }
                if(this.active[849][args[1]+1]>0&&args[0]==1){
                    this.battle.cardManagers[args[1]].hand.duplicate(this.active[849][args[1]+1])
                }
                if(game.ascend>=24&&args[0]==1){
                    this.battle.cardManagers[args[1]].fatigue(false,true)
                }
            break
            case 17://gain energy [amount,player]
                if(args[0]>0){
                    if(this.active[344][args[1]+1]>0){
                        this.getPlayer(args[1]).addBlock(6*this.active[344][args[1]+1])
                    }
                    if(this.active[350][args[1]+1]>0){
                        this.battle.cardManagers[args[1]].draw(this.active[350][args[1]+1])
                    }
                    if(this.active[381][args[1]+1]>0){
                        this.battle.cardManagers[args[1]].draw(this.active[381][args[1]+1])
                    }
                    if(this.active[422][args[1]+1]>0){
                        this.getPlayer(args[1]).addBlock(6*this.active[422][args[1]+1])
                    }
                    if(this.active[855][args[1]+1]>0){
                        this.getPlayer(args[1]).addBlock(3*this.active[855][args[1]+1]*args[0])
                    }
                    if(this.active[856][args[1]+1]>0){
                        this.getPlayer(args[1]).addBlock(2*this.active[856][args[1]+1]*args[0])
                    }
                }
            break
            case 18://add block [amount,player]
                if(this.active[353][args[1]+1]&&args[0]>=25){
                    this.battle.cardManagers[args[1]].draw(this.active[353][args[1]])
                }
                if(this.active[383][args[1]+1]&&this.detail[383][args[1]]==0){
                    this.detail[383][args[1]]=1
                    this.battle.addSpecificEnergy(this.active[383][args[1]]*2,args[1],6)
                }
                if(this.active[384][args[1]+1]&&this.detail[384][args[1]]==0){
                    this.detail[384][args[1]]=1
                    this.battle.addSpecificEnergy(this.active[384][args[1]],args[1],2)
                }
                if(this.active[478][args[1]+1]){
                    this.getPlayer(args[1]).statusEffect('Counter All',this.active[478][args[1]+1])
                }
            break
            case 19://draw card [card,player]
                if(args[0].getBasicMultiple([1,2])){
                    if(this.active[264][args[1]+1]>0&&floor(random(0,4))<this.battle.relicManager.active[264][args[1]+1]&&args[0].getCost(1)>0){
                        args[0].costDown(0,[1])
                    }
                }
                switch(args[0].class){
                    case 5:
                        if(args[0].name!='Fatigue'){
                            if(this.active[385][args[1]+1]>0){
                                this.battle.addSpecificEnergy(this.active[385][args[1]+1],args[1],6)
                            }
                            if(this.active[386][args[1]+1]>0){
                                this.battle.addSpecificEnergy(this.active[386][args[1]+1],args[1],3)
                            }
                        }
                        if(this.active[461][args[1]+1]>0){
                            this.getPlayer(args[1]).statusEffect('Vigor',3*this.active[461][args[1]+1])
                        }
                    break
                    case 11:
                        if(this.active[357][args[1]+1]>0&&floor(random(0,2))<this.battle.relicManager.active[357][args[1]+1]){
                            args[0].costDown(0,[1])
                        }else if(this.active[608][args[1]+1]>0&&floor(random(0,4))<this.battle.relicManager.active[608][args[1]+1]){
                            args[0].costDown(0,[1])
                        }
                    break
                }
            break
            case 20://lose health [amount,player]
                if(args[0]>0){
                    if(this.active[253][args[1]+1]>0){
                        this.battle.addCurrency(3*args[0]*this.battle.relicManager.active[253][args[1]+1],args[1])
                    }
                    if(this.active[387][args[1]+1]>0){
                        this.battle.cardManagers[args[1]].draw(this.battle.relicManager.active[387][args[1]+1])
                    }
                    if(this.active[457][args[1]+1]>0&&this.detail[457][args[1]]==0){
                        this.detail[457][args[1]]=1
                    }
                    if(this.active[508][args[1]+1]>0&&this.detail[508][args[1]]==0){
                        this.detail[508][args[1]]=1
                    }
                    if(this.active[554][args[1]+1]>0){
                        this.getPlayer(args[1]).addBlock(5*this.battle.relicManager.active[554][args[1]+1])
                    }
                    if(this.active[880][args[1]+1]>0&&this.detail[880][args[1]]==0){
                        this.detail[880][args[1]]=1
                    }
                }
            break
            case 21://attack activated [attack]
                if(this.active[440][args[0].player+1]>0&&args[0].attackClass==1&&(this.battle.energy.lastSpend[args[0].player].includes(5)||this.battle.energy.lastSpend[args[0].player].includes(6))){
                    this.getPlayer(args[0].player).statusEffect('Temporary Strength',2*this.active[440][args[0].player+1])
                }
            break
            case 22://general start of combat
                for(let a=0,la=this.battle.players;a<la;a++){
                    if(this.active[464][a+1]>0&&args[0]!=4){
                        for(let b=0,lb=this.active[464][a+1];b<lb;b++){
                            if(this.battle.itemManager.total[a]==0){
                                this.battle.itemManager.addRandomItem(a)
                            }
                        }
                    }
                    if(this.active[39][a+1]>0){this.detail[39][a]=0}
                    if(this.active[108][a+1]>0){this.detail[108][a]=0}
                    if(this.active[206][a+1]>0){this.detail[206][a][0]=0}
                    if(this.active[317][a+1]>0){this.detail[317][a]=0}
                    if(this.active[323][a+1]>0){this.detail[323][a]=0}
                    if(this.active[324][a+1]>0){this.detail[324][a]=0}
                    if(this.active[366][a+1]>0){this.detail[366][a]=0}
                    if(this.active[367][a+1]>0){this.detail[367][a]=0}
                    if(this.active[378][a+1]>0){this.detail[378][a]=0}
                    if(this.active[383][a+1]>0){this.detail[383][a]=0}
                    if(this.active[442][a+1]>0){this.detail[442][a]=0}
                    if(this.active[457][a+1]>0){this.detail[457][a]=0}
                    if(this.active[465][a+1]>0){this.detail[465][a][0]=0}
                    if(this.active[484][a+1]>0){this.detail[484][a][1]=0}
                    if(this.active[508][a+1]>0){this.detail[508][a]=0}
                    if(this.active[775][a+1]>0){this.detail[775][a]=0}
                    if(this.active[806][a+1]>0){this.detail[806][a]=0}
                    if(this.active[808][a+1]>0){this.detail[808][a]=0}
                    if(this.active[880][a+1]>0){this.detail[880][a]=0}
                    if(this.active[892][a+1]>0){this.detail[892][a]=0}
                    if(this.active[893][a+1]>0){this.detail[893][a]=0}
                    if(this.active[904][a+1]>0){this.detail[904][a]=0}
                }
            break
            case 23://general nonstandard draw [amount,player]
                if(this.active[481][args[1]+1]>0){
                    //this.battle.combatantManager.randomEnemyEffect(3,[this.active[481][args[1]+1]*args[0],this.getPlayer(args[1]).id])
                    this.battle.combatantManager.randomEnemyEffect(11,[this.active[481][args[1]+1]*args[0],this.getPlayer(args[1]).id,1])
                }
                if(this.active[833][args[1]+1]>0){
                    this.detail[833][args[1]]+=args[0]
                    if(this.detail[833][args[1]]>=15){
                        this.detail[833][args[1]]-=15
                        this.battle.addSpecificEnergy(this.active[833][args[1]],args[1],6)
                    }
                }
                if(this.active[857][args[1]+1]>0){
                    this.getPlayer(args[1]).addBlock(this.active[857][args[1]+1]*args[0])
                }
            break
            case 24://use item [item type,player,item rarity]
                pl=this.getPlayer(args[1])
                if(this.active[80][args[1]+1]>0&&floor(random(0,100))<(100-100*0.5**this.active[80][args[1]+1])){
                    this.battle.itemManager.addRandomItem(player)
                }
                if(this.active[593][args[1]+1]>0){
                    pl.heal(5*this.active[593][args[1]+1])
                }
                if(this.active[594][args[1]+1]>0){
                    this.battle.cardManagers[args[1]].draw(2*this.active[594][args[1]+1])
                }
                if(this.active[595][args[1]+1]>0){
                    pl.statusEffect('Strength',this.active[595][args[1]+1])
                }
                if(this.active[596][args[1]+1]>0){
                    pl.statusEffect('Dexterity',this.active[596][args[1]+1])
                }
                if(this.active[599][args[1]+1]>0){
                    pl.statusEffect('Temporary Strength',3*this.active[599][args[1]+1])
                }
                if(this.active[601][args[1]+1]>0){
                    this.battle.addSpecificEnergy(this.active[601][args[1]+1],args[1],6)
                }
                if(this.active[602][args[1]+1]>0){
                    this.battle.addSpecificEnergy(2*this.active[602][args[1]+1],args[1],6)
                }
                if(this.active[864][args[1]+1]>0&&args[2]!=0){
                    this.battle.itemManager.addSetItem(0,args[1])
                }
            break
            case 25://gain currency [amount,player]
                if(this.active[745][args[1]+1]>0){
                    this.getPlayer(args[1]).gainMaxHP(this.active[745][args[1]+1])
                }
            break
            case 26://lose currency [amount,player]
                if(this.active[903][a+1]>0){
                    this.loseRelic(903,a)
                }
            break
        }
    }
    display(scene,args){
        let lea=this.displayRelics.length
        let position
        switch(scene){
            case 'battle':
                for(let a=0,la=this.relics.length;a<la;a++){
                    this.relics[a].display(this.total[this.relics[a].player],this.active[types.relic[this.relics[a].type].id][this.relics[a].player+1],undefined,undefined,this.detail[this.relics[a].type][this.relics[a].player])
                }
            break
            case 'info':
                this.relics.forEach(relic=>relic.displayInfo())
            break
            case 'map': case 'event':
                for(let a=0,la=this.relics.length;a<la;a++){
                    this.relics[a].display(this.total[this.relics[a].player],this.active[types.relic[this.relics[a].type].id][this.relics[a].player+1],undefined,undefined,this.detail[this.relics[a].type][this.relics[a].player])
                }
                this.relics.forEach(relic=>relic.displayInfo())
            break
            case 'stash':
                if(this.battle.players>1){
                    for(let a=0,la=this.battle.players;a<la;a++){
                        displayPlayerSymbol(this.layer,40+a*(this.layer.width-80),60,this.battle.player[a],0,1,1)
                    }
                }
                this.displayRelics.forEach(relic=>relic.display(lea-1))
                this.displayRelics.forEach(relic=>relic.displayInfo())
                this.layer.fill(200,this.fade)
                this.layer.noStroke()
                this.layer.ellipse(this.layer.width/2,this.layer.height/2+this.displayRelics.length*50,60,60)
                this.layer.fill(80,this.fade)
                regTriangle(this.layer,this.layer.width/2,this.layer.height/2+this.displayRelics.length*50,20,20,90)
            break
            case 'bossstash':
                if(this.battle.players>1){
                    for(let a=0,la=this.battle.players;a<la;a++){
                        displayPlayerSymbol(this.layer,40+a*(this.layer.width-80),60,this.battle.player[a],0,1,1)
                    }
                }
                this.displayRelics.forEach(relic=>relic.display(lea-1))
                this.displayRelics.forEach(relic=>relic.displayInfo())
                this.layer.fill(200,this.fade)
                this.layer.noStroke()
                this.layer.ellipse(this.layer.width/2,this.layer.height/2+45,60,60)
                this.layer.fill(80,this.fade)
                regTriangle(this.layer,this.layer.width/2,this.layer.height/2+45,20,20,90)
            break
            case 'overlay':
                position=0
                for(let a=0,la=this.relics.length;a<la;a++){
                    if(this.relics[a].player==args[0]&&this.relics[a].type!=0){
                        this.relics[a].display(la-1,this.active[types.relic[this.relics[a].type].id][args[0]+1],{x:this.layer.width/2-150+position%6*60,y:this.layer.height/2-120+floor(position/6)*60},true)
                        position++
                        if(position>=30){
                            position-=30
                        }
                        this.relics[a].displayInfo()
                    }
                }
            break
            case 'all':
                position=0
                for(let a=0,la=this.allRelics.length;a<la;a++){
                    if(args[0].includes(this.allRelics[a].rarity)&&(args[1]==1||this.active[this.allRelics[a].type][args[2]+1]<=0&&!this.relics.some(relic=>relic.type==this.allRelics[a].type&&relic.player==args[2])||args[3]==this.allRelics[a].type)){
                        this.allRelics[a].display(la-1,1,{x:this.layer.width/2-150+position%6*60,y:this.layer.height/2-120+floor(position/6)*60},false)
                        position++
                        if(position>=30){
                            position-=30
                        }
                        this.allRelics[a].displayInfo()
                    }
                }
            break
            case 'allLarge':
                position=0
                for(let a=0,la=this.allRelics.length;a<la;a++){
                    if(args[0].includes(this.allRelics[a].rarity)&&(args[1]==1||this.active[this.allRelics[a].type][args[2]+1]<=0&&!this.relics.some(relic=>relic.type==this.allRelics[a].type&&relic.player==args[2])||args[3]==this.allRelics[a].type)){
                        this.allRelics[a].display(la-1,1,{x:this.layer.width/2-270+position%10*60,y:this.layer.height/2-150+floor(position/10)*60},false)
                        position++
                        if(position>=60){
                            position-=60
                        }
                        this.allRelics[a].displayInfo()
                    }
                }
            break
        }
    }
    selfCall(type,args){
        switch(type){
            case 0:
                if(this.complete[args[1]]>0){
                    this.displayRelics[args[0]].deFade=true
                    this.addRelic(this.displayRelics[args[0]].type,args[1])
                    this.complete[args[1]]--
                    if(this.battle.players==1&&this.complete[0]<=0||this.battle.players==2&&this.complete[0]<=0&&this.complete[1]<=0){
                        transition.trigger=true
                        transition.scene='map'
                        if(this.stashSkip.length==0){
                            this.displayRelics.forEach(relic=>{if(!relic.deFade){this.stashSkip.push(relic.type)}})
                        }
                        if(args[2]){
                            this.battle.nextWorld()
                        }
                    }
                }
            break
        }
    }
    update(scene,args){
        let position=0
        let index=0
        switch(scene){
            case 'battle': case 'map': case 'event':
                this.relics.forEach(relic=>relic.update(this.up[relic.player],this.overTotal[relic.player],inputs))
            break
            case 'stash': case 'bossstash':
                this.displayRelics.forEach(relic=>relic.update(true,0,inputs))
            break
            case 'overlay':
                position=0
                index=0
                for(let a=0,la=this.relics.length;a<la;a++){
                    if(this.relics[a].player==args[2]&&this.relics[a].type!=0){
                        if(index>=args[1]*30&&index<args[1]*30+30){
                            this.relics[a].update(args[0],this.overTotal[this.relics[a].player],inputs,{x:this.layer.width/2-150+position%6*60,y:this.layer.height/2-120+floor(position/6)*60})
                            position++
                        }else{
                            this.relics[a].update(false,this.overTotal[this.relics[a].player],inputs,{x:-10000,y:0})
                        }
                        index++
                    }else{
                        this.relics[a].update(false,this.overTotal[this.relics[a].player],inputs,{x:-10000,y:0})
                    }
                }
            break
            case 'all':
                position=0
                index=0
                for(let a=0,la=this.allRelics.length;a<la;a++){
                    if(args[2].includes(this.allRelics[a].rarity)&&(args[3]==1||this.active[this.allRelics[a].type][args[4]+1]<=0&&!this.relics.some(relic=>relic.type==this.allRelics[a].type&&relic.player==args[4])||args[5]==this.allRelics[a].type)){
                        if(index>=args[1]*30&&index<args[1]*30+30){
                            this.allRelics[a].update(args[0],this.overTotal[this.allRelics[a].player],inputs,{x:this.layer.width/2-150+position%6*60,y:this.layer.height/2-120+floor(position/6)*60})
                            position++
                        }else{
                            this.allRelics[a].update(false,this.overTotal[this.allRelics[a].player],inputs,{x:-10000,y:0})
                        }
                        index++
                    }else{
                        this.allRelics[a].update(false,this.overTotal[this.allRelics[a].player],inputs,{x:-10000,y:0})
                    }
                }
            break
            case 'allLarge':
                position=0
                index=0
                for(let a=0,la=this.allRelics.length;a<la;a++){
                    if(args[2].includes(this.allRelics[a].rarity)&&(args[3]==1||this.active[this.allRelics[a].type][args[4]+1]<=0&&!this.relics.some(relic=>relic.type==this.allRelics[a].type&&relic.player==args[4])||args[5]==this.allRelics[a].type)){
                        if(index>=args[1]*60&&index<args[1]*60+60){
                            this.allRelics[a].update(args[0],this.overTotal[this.allRelics[a].player],inputs,{x:this.layer.width/2-270+position%10*60,y:this.layer.height/2-150+floor(position/10)*60})
                            position++
                        }else{
                            this.allRelics[a].update(false,this.overTotal[this.allRelics[a].player],inputs,{x:-10000,y:0})
                        }
                        index++
                    }else{
                        this.allRelics[a].update(false,this.overTotal[this.allRelics[a].player],inputs,{x:-10000,y:0})
                    }
                }
            break
        }
    }
    onClick(scene,args){
        let position=0
        let index=0
        switch(scene){
            case 'battle': case 'map':
                this.relics.forEach(relic=>relic.onClick(scene,inputs.rel,this.battle))
                if(dist(inputs.rel.x,inputs.rel.y,25,100)<20&&this.overTotal[0]>0){
                    this.up[0]=toggle(this.up[0])
                }
                if(this.battle.players==2&&dist(inputs.rel.x,inputs.rel.y,this.layer.width-25,100)<20&&this.total[1]>0){
                    this.up[1]=toggle(this.up[1])
                }
            break
            case 'event':
                this.relics.forEach(relic=>relic.onClickMenu(inputs.rel,this.battle))
                if(dist(inputs.rel.x,inputs.rel.y,25,100)<20&&this.overTotal[0]>0){
                    this.up[0]=toggle(this.up[0])
                }
                if(this.battle.players==2&&dist(inputs.rel.x,inputs.rel.y,this.layer.width-25,100)<20&&this.total[1]>0){
                    this.up[1]=toggle(this.up[1])
                }
            break
            case 'stash':
                for(let a=0,la=this.displayRelics.length;a<la;a++){
                    if(dist(inputs.rel.x,inputs.rel.y,this.displayRelics[a].position.x,this.displayRelics[a].position.y)<20*this.displayRelics[a].size&&!this.displayRelics[a].deFade){
                        this.selfCall(0,[a,this.battle.players==1?0:inputs.rel.x<this.displayRelics[a].position.x&&this.complete[0]>0||this.complete[1]<=0?0:1,false])
                    }
                }
                if(dist(inputs.rel.x,inputs.rel.y,this.layer.width/2,this.layer.height/2+this.displayRelics.length*50)<30){
                    transition.trigger=true
                    transition.scene='map'
                }
            break
            case 'bossstash':
                if(!this.battle.tutorialManager.active){
                    for(let a=0,la=this.displayRelics.length;a<la;a++){
                        if(dist(inputs.rel.x,inputs.rel.y,this.displayRelics[a].position.x,this.displayRelics[a].position.y)<20*this.displayRelics[a].size&&!this.displayRelics[a].deFade){
                            this.selfCall(0,[a,this.battle.players==1?0:inputs.rel.x<this.displayRelics[a].position.x&&this.complete[0]>0||this.complete[1]<=0?0:1,true])
                        }
                    }
                    if(dist(inputs.rel.x,inputs.rel.y,this.layer.width/2,this.layer.height/2+45)<30){
                        transition.trigger=true
                        this.battle.nextWorld()
                        transition.scene='map'
                    }
                }
            break
            case 'overlay':
                position=0
                index=0
                for(let a=0,la=this.relics.length;a<la;a++){
                    if(this.relics[a].player==args[0]&&this.relics[a].type!=0){
                        if(index>=args[1]*30&&index<args[1]*30+30){
                            //if(dist(inputs.rel.x,inputs.rel.y,this.layer.width/2-150+position%6*60,this.layer.height/2-120+floor(position/6)*60)<20&&this.active[this.relics[a].type][args[0]+1]>0&&!(variants.mtg&&this.relics[a].rarity==4)){
                            if(dist(inputs.rel.x,inputs.rel.y,this.layer.width/2-150+position%6*60,this.layer.height/2-120+floor(position/6)*60)<20&&this.active[this.relics[a].type][args[0]+1]>0&&!this.relics[a].unsellable()){
                                this.battle.addCurrency(
                                    this.relics[a].value*
                                    (1+this.active[307][this.relics[a].player+1]*0.5)*(
                                        this.relics[a].rarity==0&&this.hasRelic(302,this.relics[a].player)||
                                        this.relics[a].rarity==1&&this.hasRelic(303,this.relics[a].player)||
                                        this.relics[a].rarity==2&&this.hasRelic(304,this.relics[a].player)||
                                        this.relics[a].rarity==3&&this.hasRelic(305,this.relics[a].player)
                                        ?0.5:1
                                    ),this.relics[a].player)
                                this.loseRelic(this.relics[a].type,args[0])
                                this.sellEffect(this.relics[a].type,args[0])
                                this.battle.cardManagers[this.relics[a].player].trueAllGroupEffectArgs(65,[11614])
                            }
                            position++
                        }
                        index++
                    }
                }
            break
            case 'all':
                position=0
                index=0
                for(let a=0,la=this.allRelics.length;a<la;a++){
                    if(args[1].includes(this.allRelics[a].rarity)&&(args[2]==1||this.active[this.allRelics[a].type][args[3]+1]<=0&&!this.relics.some(relic=>relic.type==this.allRelics[a].type&&relic.player==args[3]))){
                        if(index>=args[0]*30&&index<args[0]*30+30){
                            if(dist(inputs.rel.x,inputs.rel.y,this.layer.width/2-150+position%6*60,this.layer.height/2-120+floor(position/6)*60)<20){
                                /*this.addRelic(this.allRelics[a].type,args[3])
                                this.detail[468][args[3]]=this.allRelics[a].type*/
                                return this.allRelics[a].type
                            }
                            position++
                        }
                        index++
                    }
                }
            break
        }
    }
    onKey(scene,key,code){
        switch(scene){
            case 'battle': case 'map': case 'event':
                if(key=='i'&&this.overTotal[0]>0){
                    this.up[0]=toggle(this.up[0])
                }
                if(this.battle.players==2&&key=='I'&&this.overTotal[1]>0){
                    this.up[1]=toggle(this.up[1])
                }
            break
            case 'stash':
                for(let a=0,la=this.displayRelics.length;a<la;a++){
                    if((int(key)+9)%10==a&&!this.displayRelics[a].deFade){
                        this.selfCall(0,[a,this.complete[0]<=0?1:0,false])
                    }
                }
                if(code==ENTER){
                    transition.trigger=true
                    transition.scene='map'
                }
            break
            case 'bossstash':
                if(!this.battle.tutorialManager.active){
                    for(let a=0,la=this.displayRelics.length;a<la;a++){
                        if((int(key)+9)%10==a&&!this.displayRelics[a].deFade){
                            this.selfCall(0,[a,this.complete[0]<=0?1:0,true])
                        }
                    }
                    if(code==ENTER){
                        transition.trigger=true
                        this.battle.nextWorld()
                        transition.scene='map'
                    }
                }
            break
        }
    }
}