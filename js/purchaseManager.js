class purchaseManager{
    constructor(layer,battle){
        this.layer=layer
        this.battle=battle
        this.purchases=[]
        this.rerollActive=[false,false]
        this.free=[0,0]
        this.scroll=0
        this.goalScroll=0
        this.setupKey=0
        this.setupIndex=0
        this.anim={scroll:[0,0]}
    }
    save(){
        let composite={
            free:this.free
        }
        return composite
    }
    load(composite){
        this.free=composite.free
    }
    generalizedListing(type){
        switch(type){
            case 0:
                //return variants.business?[[80,100],[180,225],[480,600]]:[[80,100],[120,150],[300,375]]
                //return variants.business?[[80,100],[160,200],[480,600]]:[[80,100],[120,150],[300,375]]
                return variants.business?[[60,75],[120,150],[480,600]]:[[60,75],[100,125],[300,375]]
                //card
            case 1:
                return variants.business?[[100,125],[240,360],[600,750]]:[[100,125],[160,200],[400,500]]
                //colorless card
            case 2:
                return variants.business?[[96,120],[216,270],[360,450],[168,210]]:[[96,120],[144,180],[240,300],[120,150]]
                //standard relic
            case 3:
                return variants.business?[[96,120],[216,270],[360,450],[168,210]]:[[96,120],[144,180],[240,300],[120,150]]
                //antiquarian relic (identical to the above)
            case 4:
                //return [100,160,200,80]
                return [100,160,120,80]
        }
    }
    voucherMult(type,player){
        switch(type){
            case 0: return (this.battle.relicManager.hasRelic(97,player)?0.5:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 1: return (this.battle.relicManager.hasRelic(302,player)?0.5:1)*(this.battle.relicManager.hasRelic(345,player)?2:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 2: return (this.battle.relicManager.hasRelic(303,player)?0.5:1)*(this.battle.relicManager.hasRelic(345,player)?2:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 3: return (this.battle.relicManager.hasRelic(304,player)?0.5:1)*(this.battle.relicManager.hasRelic(345,player)?2:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 4: return (this.battle.relicManager.hasRelic(305,player)?0.5:1)*(this.battle.relicManager.hasRelic(345,player)?2:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 5: return (this.battle.relicManager.hasRelic(216,player)?0:1)*(this.battle.relicManager.hasRelic(605,player)?0.5:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 6: return (this.battle.relicManager.hasRelic(267,player)?0:1)*(this.battle.relicManager.hasRelic(606,player)?0.5:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 7: return (this.battle.relicManager.hasRelic(268,player)?0:1)*(this.battle.relicManager.hasRelic(607,player)?0.5:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 8: return (this.battle.relicManager.hasRelic(269,player)?0.5:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 9: return (this.battle.relicManager.hasRelic(300,player)?0.5:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 10: return (this.battle.relicManager.hasRelic(301,player)?0.5:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 11: return (this.battle.relicManager.hasRelic(270,player)?0.5:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 12: return (this.battle.relicManager.hasRelic(271,player)?0.5:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 13: return (this.battle.relicManager.hasRelic(272,player)?0.5:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 14: return (this.battle.relicManager.hasRelic(273,player)?0.5:1)*(this.battle.relicManager.hasRelic(910,player)?0.5:1)
            case 15: return (this.battle.relicManager.hasRelic(910,player)?0.5:1)
            default: throw new Error('bad voucherMult data')
        }
    }
    setup(type){
        if(type!=4){
            this.scroll=0
            this.goalScroll=0
        }
        let group
        let cost
        let list
        let bar
        let sale
        let antisale
        let coupon
        let shopVersion=this.battle.tutorialManager.active?1:game.diff>=7?2:1
        switch(type){
            case 0:
                this.purchases=[]
                if(this.battle.tutorialManager.active){
                    sale=floor(random(0,[10,9,7,5][shopVersion]))
                    //antisale=game.diff>=22?randin([...range(0,10),9].filter(a=>a!=sale)):-1
                    antisale=game.diff>=22?randin(range(0,[12,10,8,6][shopVersion]).filter(a=>a!=sale)):-1
                    coupon=floor(random(0,[12,10,8,6][shopVersion]))
                    group=[
                        (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0,0,0]:variants.commoners?[0,0,0,0,0,0,0,0,0,1,1,2]:[0,0,0,0,0,0,1,1,1,1,2,2]),
                        (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0]:variants.commoners?[0,0,0,0,0,0,0,0,1,2]:[0,0,0,0,0,1,1,1,1,2]),
                        (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0]:variants.commoners?[0,0,0,0,0,0,1,2]:[0,0,0,0,1,1,1,2]),
                        (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0]:variants.commoners?[0,0,0,0,1,2]:[0,0,0,1,1,2]),
                    ][shopVersion]
                    cost=this.generalizedListing(0)
                    let column=[6,5,4,3][shopVersion]
                    for(let a=0,la=group.length;a<la;a++){
                        this.purchases.push(new purchase(this.layer,this.battle,0,
                            [95+a%column*130,95+a%column*130,160+a%column*130,260+a%column*130][shopVersion],
                            130+floor(a/column)*170,
                            1,
                            [this.battle.relicManager.hasRelic(843,-1)&&a==coupon?0:this.battle.relicManager.hasRelic([216,267,268][group[a]],0)?0:round(random(cost[group[a]][0],cost[group[a]][1])*(this.battle.relicManager.hasRelic([605,606,607][group[a]],0)?0.5:1)*(sale==a?(this.battle.modded(234)?0.8:0.5):1)*(antisale==a?2:1))],
                            [findName('Better\nCard',types.card),0,0,sale==a,antisale==a],
                            group[a]+1
                        ))
                    }
                    bar=floor(random(0,2))
                    group=[
                        (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0]:variants.commoners?[0,0,0,0,bar+1]:[0,0,bar,1,2]),
                        (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0]:variants.commoners?[0,0,0,bar]:[0,0,1,2]),
                        (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0]:variants.commoners?[0,0,bar]:[0,bar,bar+1]),
                        (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0]:variants.commoners?[0,0,bar]:[0,bar]),
                    ][shopVersion]
                    cost=this.generalizedListing(1)
                    for(let a=0,la=group.length;a<la;a++){
                        this.purchases.push(new purchase(this.layer,this.battle,0,
                            [95+a*130,95+a*130,160+a*130,260+a*130][shopVersion],
                            470,
                            1,
                            [round(random(cost[group[a]][0],cost[group[a]][1]))],
                            [findName('Better\nCard',types.card),0,0],
                            group[a]+4
                        ))
                    }
                    this.purchases.push(new purchase(this.layer,this.battle,0,
                        [745,615,550,520][shopVersion],
                        470,
                        2,
                        [250*this.voucherMult(0,0)*(game.diff>=14?1.2:1)],
                        [],
                        0
                    ))
                    for(let a=0,la=2;a<la;a++){
                        this.purchases.push(new purchase(this.layer,this.battle,0,
                            [1040,725+a*90,660+a*90,640][shopVersion],
                            [160+a*140,480+a*20,450+a*20,480][shopVersion],
                            5,
                            [100],
                            [4],
                            13
                        ))
                    }
                    group=this.battle.relicManager.hasRelic(721,-1)?[
                        (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0]:[0,0,1,1,2,2,2,2,3,3]),
                        (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0]:[0,0,1,1,2,2,3,3]),
                        (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0]:[0,floor(random(0,2)),1,2,2,3]),
                        (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0]:[0,1,2,3]),
                    ][shopVersion]:[
                        (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0]:[0,0,0,0,1,1,2,2,3,3]),
                        (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0]:[0,0,0,1,1,2,3,3]),
                        (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0]:[0,0,floor(random(0,2)),1,2,3]),
                        (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0]:[0,bar,1+bar,3]),
                    ][shopVersion]
                    cost=this.generalizedListing(2)
                    list=findInternal('Placeholder',types.relic)
                    coupon=floor(random(0,group.length))
                    for(let a=0,la=group.length;a<la;a++){
                        let price=round(random(cost[group[a]][0],cost[group[a]][1]))
                        this.purchases.push(new purchase(this.layer,this.battle,0,
                            [855+(a%2)*90,725+(a%2)*90,660+(a%2)*90,640][shopVersion],
                            [100+floor(a/2)*100,100+floor(a/2)*90,130+floor(a/2)*100,100+a*90][shopVersion],
                            3,
                            [this.battle.relicManager.hasRelic(85,-1)&&a==coupon?0:price*this.voucherMult(1+group[a],0)],
                            [list,a==coupon],
                            group[a]+14
                        ))
                    }
                }else if(this.battle.players==1){
                    if(this.battle.currency.money[0]>=100){
                        sale=floor(random(0,[10,9,7,5][shopVersion]))
                        //antisale=game.diff>=22?randin([...range(0,10),9].filter(a=>a!=sale)):-1
                        antisale=game.diff>=22?randin(range(0,[12,10,8,6][shopVersion]).filter(a=>a!=sale)):-1
                        coupon=floor(random(0,[12,10,8,6][shopVersion]))
                        list=variants.ultraprism?copyArrayStack(this.battle.cardManagers[0].listing.all):variants.prism?copyArrayStack(this.battle.cardManagers[0].listing.allPlayerCard):variants.mtg?copyArrayStack(this.battle.cardManagers[0].listing.mtg[0]):variants.junk?quadroArray(copyArray(this.battle.cardManagers[0].listing.junk[constants.playerNumber+1])):copyArrayStack(this.battle.cardManagers[0].listing.card[this.battle.player[0]])
                        group=[
                            (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0,0,0]:variants.commoners?[0,0,0,0,0,0,0,0,0,1,1,2]:[0,0,0,0,0,0,1,1,1,1,2,2]),
                            (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0]:variants.commoners?[0,0,0,0,0,0,0,0,1,2]:[0,0,0,0,0,1,1,1,1,2]),
                            (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0]:variants.commoners?[0,0,0,0,0,0,1,2]:[0,0,0,0,1,1,1,2]),
                            (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0]:variants.commoners?[0,0,0,0,1,2]:[0,0,0,1,1,2]),
                        ][shopVersion]
                        cost=this.generalizedListing(0)
                        if(variants.mtg){
                            for(let a=0,la=list.length;a<la;a++){
                                for(let b=0,lb=list[a].length;b<lb;b++){
                                    if(types.card[list[a][b]].mtg.list==-1&&types.card[list[a][b]].mtg.color[0]!=0&&floor(random(0,4))!=0){
                                        list[a].splice(b,1)
                                        b--
                                        lb--
                                    }
                                }
                            }
                        }
                        let column=[6,5,4,3][shopVersion]
                        for(let a=0,la=group.length;a<la;a++){
                            if(list[group[a]].length>0){
                                let index=floor(random(0,list[group[a]].length))
                                this.purchases.push(new purchase(this.layer,this.battle,0,
                                    [95+a%column*130,95+a%column*130,160+a%column*130,260+a%column*130][shopVersion],
                                    130+floor(a/column)*170,
                                    1,
                                    [this.battle.relicManager.hasRelic(843,-1)&&a==coupon?0:round(random(cost[group[a]][0],cost[group[a]][1])*this.voucherMult(5+group[a],0)*(sale==a?(this.battle.modded(234)?0.8:0.5):1)*(antisale==a?2:1))],
                                    [list[group[a]][index],0,this.battle.standardColorize(list[group[a]][index]),sale==a,antisale==a],
                                    group[a]+1
                                ))
                                list[group[a]].splice(index,1)
                                if(variants.colorshift){
                                    (variants.ultraprism?this.battle.cardManagers[0].listing.all[group[a]]:variants.prism?this.battle.cardManagers[0].listing.allPlayerCard[group[a]]:variants.mtg?this.battle.cardManagers[0].listing.mtg[0][group[a]]:variants.junk?this.battle.cardManagers[0].listing.junk[constants.playerNumber+1]:this.battle.cardManagers[0].listing.card[this.battle.player[0]][group[a]]).splice(index,1)
                                    if(!variants.ultraprism&&!variants.prism&&!variants.mtg&&!variants.junk){
                                        let possible=[]
                                        for(let b=0,lb=constants.playerNumber;b<lb;b++){
                                            if(!this.battle.player.includes(b+1)){
                                                possible.push(b+1)
                                            }
                                        }
                                        let type=possible[floor(random(0,possible.length))]
                                        if(this.battle.cardManagers[0].listing.card[type][group[a]].length>0){
                                            let index=floor(random(0,this.battle.cardManagers[0].listing.card[type][group[a]].length))
                                            this.battle.cardManagers[0].listing.card[this.battle.player[0]][group[a]].push(this.battle.cardManagers[0].listing.card[type][group[a]][index])
                                            this.battle.cardManagers[0].listing.card[type][group[a]].splice(index,1)
                                        }
                                    }
                                }
                            }
                        }
                        list=variants.ultraprism?copyArrayStack(this.battle.cardManagers[0].listing.all):variants.prism?copyArrayStack(this.battle.cardManagers[0].listing.allPlayerCard):variants.mtg?copyArrayStack(this.battle.cardManagers[0].listing.mtg[1][0]):variants.junk?quadroArray(copyArray(this.battle.cardManagers[0].listing.junk[constants.playerNumber+1])):copyArrayStack(this.battle.cardManagers[0].listing.card[0])
                        bar=[floor(random(0,2)),floor(random(0,3)),floor(random(0,1.5)),floor(random(0,1.5))][shopVersion]
                        group=[
                            (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0]:variants.commoners?[0,0,0,0,bar+1]:[0,0,bar,1,2]),
                            (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0]:variants.commoners?[0,0,0,bar]:[0,0,1,2]),
                            (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0]:variants.commoners?[0,0,bar]:[0,bar,bar+1]),
                            (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0]:variants.commoners?[0,0,bar]:[0,bar]),
                        ][shopVersion]
                        cost=this.generalizedListing(1)
                        for(let a=0,la=group.length;a<la;a++){
                            if(list[group[a]].length>0){
                                let index=floor(random(0,list[group[a]].length))
                                this.purchases.push(new purchase(this.layer,this.battle,0,
                                    [95+a*130,95+a*130,160+a*130,260+a*130][shopVersion],
                                    470,
                                    1,
                                    [round(this.voucherMult(8+group[a],0)*random(cost[group[a]][0],cost[group[a]][1]))],
                                    [list[group[a]][index],0,this.battle.standardColorize(list[group[a]][index])],
                                    group[a]+4
                                ))
                                list[group[a]].splice(index,1)
                            }
                        }
                        this.purchases.push(new purchase(this.layer,this.battle,0,
                            [745,615,550,520][shopVersion],
                            470,
                            2,
                            [250*this.voucherMult(0,0)*(game.diff>=14?1.2:1)],
                            [],
                            0
                        ))
                        for(let a=0,la=[3,2,2,1][shopVersion];a<la;a++){
                            let type=[0,0,1,2,3][floor(random(0,5))]
                            this.purchases.push(new purchase(this.layer,this.battle,0,
                                [1040,725+a*90,660+a*90,640][shopVersion],
                                [160+a*140,480+a*20,450+a*20,480][shopVersion],
                                5,
                                [this.voucherMult(11+type,0)*this.generalizedListing(4)[type]],
                                [type],
                                type+10
                            ))
                        }
                        bar=floor(random(0,2))
                        group=this.battle.relicManager.hasRelic(721,-1)?[
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0]:[0,0,1,1,2,2,2,2,3,3]),
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0]:[0,0,1,1,2,2,3,3]),
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0]:[0,floor(random(0,2)),1,2,2,3]),
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0]:[0,1,2,3]),
                        ][shopVersion]:[
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0]:[0,0,0,0,1,1,2,2,3,3]),
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0]:[0,0,0,1,1,2,3,3]),
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0]:[0,0,floor(random(0,2)),1,2,3]),
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0]:[0,bar,1+bar,3]),
                        ][shopVersion]
                        cost=this.generalizedListing(2)
                        list=this.battle.relicManager.makeRelicSelection(group,1)
                        coupon=floor(random(0,group.length))
                        for(let a=0,la=group.length;a<la;a++){
                            let price=list[a]==516?0:round(random(cost[group[a]][0],cost[group[a]][1]))
                            this.purchases.push(new purchase(this.layer,this.battle,0,
                                [855+(a%2)*90,725+(a%2)*90,660+(a%2)*90,640][shopVersion],
                                [100+floor(a/2)*100,100+floor(a/2)*90,130+floor(a/2)*100,100+a*90][shopVersion],
                                3,
                                [this.battle.relicManager.hasRelic(85,-1)&&a==coupon?0:price*this.voucherMult(1+group[a],0)],
                                [list[a],a==coupon],
                                group[a]+14
                            ))
                        }
                    }else{
                        this.setup(2)
                        /*list=variants.ultraprism?copyArrayStack(this.battle.cardManagers[0].listing.all):variants.prism?copyArrayStack(this.battle.cardManagers[0].listing.allPlayerCard):variants.mtg?copyArrayStack(this.battle.cardManagers[0].listing.mtg[0]):variants.junk?quadroArray(copyArray(this.battle.cardManagers[0].listing.junk[constants.playerNumber+1])):copyArrayStack(this.battle.cardManagers[0].listing.card[this.battle.player[0]])
                        let valid=[]
                        for(let a=0,la=this.battle.cardManagers[0].deck.cards.length;a<la;a++){
                            if(!this.battle.cardManagers[0].deck.cards[a].basic&&!this.battle.cardManagers[0].deck.cards[a].spec.includes(80)){
                                valid.push(a)
                            }
                        }
                        for(let a=0,la=2;a<la;a++){
                            if(valid.length>0){
                                let index=floor(random(0,list[3].length))
                                let index2=floor(random(0,valid.length))
                                this.purchases.push(new purchase(this.layer,this.battle,0,450,210+a*240,4,
                                    [0],
                                    [list[3][index],0,this.battle.standardColorize(list[3][index]),valid[index2]],
                                    19
                                ))
                                list[3].splice(index,1)
                                valid.splice(index2,1)
                            }
                        }*/
                    }
                }else{
                    if(this.battle.currency.money[0]>=100&&this.battle.currency.money[1]>=100){
                        for(let a=0,la=this.battle.players;a<la;a++){
                            //sale=floor(random(0,8))
                            sale=floor(random(0,[10,9,7,5][shopVersion]))
                            //antisale=game.diff>=22?randin([...range(0,10),9].filter(a=>a!=sale)):-1
                            antisale=game.diff>=22?randin(range(0,[12,10,8,6][shopVersion]).filter(a=>a!=sale)):-1
                            coupon=floor(random(0,[12,10,8,6][shopVersion]))
                            list=variants.mtg?copyArrayStack(this.battle.cardManagers[a].listing.mtg[0]):variants.junk?quadroArray(copyArray(this.battle.cardManagers[a].listing.junk[constants.playerNumber+1])):variants.ultraprism?copyArrayStack(this.battle.cardManagers[a].listing.all):variants.prism?copyArrayStack(this.battle.cardManagers[a].listing.allPlayerCard):copyArrayStack(this.battle.cardManagers[a].listing.card[this.battle.player[a]])
                            group=[
                                (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0,0,0]:variants.commoners?[0,0,0,0,0,0,0,0,0,1,1,2]:[0,0,0,0,0,0,1,1,1,1,2,2]),
                                (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0]:variants.commoners?[0,0,0,0,0,0,0,0,1,2]:[0,0,0,0,0,1,1,1,1,2]),
                                (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0]:variants.commoners?[0,0,0,0,0,0,1,2]:[0,0,0,0,1,1,1,2]),
                                (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0]:variants.commoners?[0,0,0,0,1,2]:[0,0,0,1,1,2]),
                            ][shopVersion]
                            cost=this.generalizedListing(0)
                            if(variants.mtg){
                                for(let b=0,lb=list.length;b<lb;b++){
                                    for(let c=0,lc=list[b].length;c<lc;c++){
                                        if(types.card[list[b][c]].mtg.list==-1&&types.card[list[b][c]].mtg.color[0]!=0&&floor(random(0,4))!=0){
                                            list[b].splice(c,1)
                                            c--
                                            lc--
                                        }
                                    }
                                }
                            }
                            for(let b=0,lb=group.length;b<lb;b++){
                                if(list[group[b]].length>0){
                                    let index=floor(random(0,list[group[b]].length))
                                    let price=round(random(cost[group[b]][0],cost[group[b]][1])*this.voucherMult(5+group[b],a)*(sale==b?(this.battle.modded(234)?0.8:0.5):1)*(antisale==b?2:1))
                                    this.purchases.push(new purchase(this.layer,this.battle,a,
                                        [450+(905-b%4*130)*(a*2-1),450+(725-floor(b/3)*130)*(a*2-1),450+(595-floor(b/3)*130)*(a*2-1),450+(380-floor(b/3)*115)*(a*2-1)][shopVersion],
                                        [130+floor(b/4)*170,130+b%3*170,130+b%3*170,130+b%3*170][shopVersion],
                                        1,
                                        [
                                            this.battle.relicManager.hasRelic(85,a)&&b==coupon?0:price,
                                            this.battle.relicManager.hasRelic(85,a)&&b==coupon?0:price
                                        ],
                                        [list[group[b]][index],0,this.battle.standardColorize(list[group[b]][index]),sale==b,antisale==b],
                                        group[b]+1
                                    ))
                                    list[group[b]].splice(index,1)
                                    if(variants.colorshift){
                                        (variants.ultraprism?this.battle.cardManagers[a].listing.all[group[b]]:variants.prism?this.battle.cardManagers[a].listing.allPlayerCard[group[b]]:variants.mtg?this.battle.cardManagers[a].listing.mtg[0][group[b]]:variants.junk?this.battle.cardManagers[a].listing.junk[constants.playerNumber+1]:this.battle.cardManagers[a].listing.card[this.battle.player[a]][group[b]]).splice(index,1)
                                        if(!variants.ultraprism&&!variants.prism&&!variants.mtg&&!variants.junk){
                                            let possible=[]
                                            for(let c=0,lc=constants.playerNumber;c<lc;c++){
                                                if(!this.battle.player.includes(c+1)){
                                                    possible.push(c+1)
                                                }
                                            }
                                            let type=possible[floor(random(0,possible.length))]
                                            if(this.battle.cardManagers[a].listing.card[type][group[b]].length>0){
                                                let index=floor(random(0,this.battle.cardManagers[a].listing.card[type][group[b]].length))
                                                this.battle.cardManagers[a].listing.card[this.battle.player[a]][group[b]].push(this.battle.cardManagers[a].listing.card[type][group[b]][index])
                                                this.battle.cardManagers[a].listing.card[type][group[b]].splice(index,1)
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        list=variants.mtg?copyArrayStack(this.battle.cardManagers[0].listing.mtg[1][0]):variants.ultraprism?copyArrayStack(this.battle.cardManagers[0].listing.all):variants.prism?copyArrayStack(this.battle.cardManagers[0].listing.allPlayerCard):variants.junk?quadroArray(copyArray(this.battle.cardManagers[0].listing.junk[constants.playerNumber+1])):copyArrayStack(this.battle.cardManagers[0].listing.card[0])
                        bar=[floor(random(0,2)),floor(random(0,2)),floor(random(0,2.5)),floor(random(0,1.5))][shopVersion]
                        group=[
                            (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0]:variants.commoners?[0,0,0,bar,1-bar,1+bar,2-bar,0]:[0,0,0,0,1,2,2,1]),
                            (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0]:variants.commoners?[0,0,0,0,1+bar,2-bar]:[0,0,bar,1-bar,1+bar,2-bar]),
                            (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0]:variants.commoners?[0,0,1+bar,2-bar]:[0,0,bar==0?2:1,bar==1?2:1]),
                            (this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0]:variants.commoners?[0,0,bar]:[0,bar]),
                        ][shopVersion]
                        cost=this.generalizedListing(1)
                        for(let a=0,la=group.length;a<la;a++){
                            if(list[group[a]].length>0){
                                let index=floor(random(0,list[group[a]].length))
                                let price=random(cost[group[a]][0],cost[group[a]][1])
                                this.purchases.push(new purchase(this.layer,this.battle,-1,
                                    [[65,195,705,835][a%4],245+a%2*410,245+a%2*410,300+a%2*300][shopVersion],
                                    [130+floor(a/4)*170,130+floor(a/2)*170,130+floor(a/2)*170,130+floor(a/2)*170][shopVersion],1,
                                    [
                                        round(this.voucherMult(8+group[a],0)*price),
                                        round(this.voucherMult(8+group[a],1)*price)
                                    ],
                                    [list[group[a]][index],0,this.battle.standardColorize(list[group[a]][index])],
                                    group[a]+4
                                ))
                                list[group[a]].splice(index,1)
                            }
                        }
                        group=this.battle.relicManager.hasRelic(721,-1)?[
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0]:[0,0,1,1,2,2,2,2,3,3]),
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0]:[0,0,1,1,2,2,2,2,3,3]),
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0]:[0,1,2,2,2,2,3,3]),
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0]:[0,1,2,2,2,3]),
                        ][shopVersion]:[
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0]:[0,0,0,0,1,1,2,2,3,3]),
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0]:[0,0,0,0,1,1,2,2,3,3]),
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0]:[0,0,1,1,2,2,3,3]),
                            (this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0]:[0,0,1,1,2,3]),
                        ][shopVersion]
                        cost=this.generalizedListing(2)
                        list=this.battle.relicManager.makeRelicSelection(group,1)
                        coupon=floor(random(0,group.length))
                        for(let a=0,la=group.length;a<la;a++){
                            let price=list[a]==516?0:round(random(cost[group[a]][0],cost[group[a]][1]))
                            this.purchases.push(new purchase(this.layer,this.battle,-1,
                                [305+a%2*290,355+a%2*190,355+a%2*190,405+a%2*90][shopVersion],
                                [100+floor(a/2)*100,100+floor(a/2)*100,150+floor(a/2)*100,130+floor(a/2)*100][shopVersion],
                                3,
                            //this.purchases.push(new purchase(this.layer,this.battle,-1,game.diff>=7?355+a%2*190:305+a%2*290,100+floor(a/2)*100+(game.diff>=7?100:0),3,
                            //this.purchases.push(new purchase(this.layer,this.battle,-1,game.diff>=7?350+a%3*100:305+a%2*290,game.diff>=7?100+floor(a/3)*100:100+floor(a/2)*100,3,
                                [
                                    this.battle.relicManager.hasRelic(85,0)&&a==coupon?0:price*this.voucherMult(1+group[a],0),
                                    this.battle.relicManager.hasRelic(85,1)&&a==coupon?0:price*this.voucherMult(1+group[a],1)
                                ],
                                [list[a],a==coupon],
                                group[a]+14
                            ))
                        }
                        for(let a=0,la=this.battle.players;a<la;a++){
                            this.purchases.push(new purchase(this.layer,this.battle,-1,
                                [65+a*770,115+a*670,115+a*670,300+a*300][shopVersion],
                                470,
                                2,
                                [
                                    250*this.voucherMult(0,0)*(game.diff>=14?1.2:1),
                                    250*this.voucherMult(0,1)*(game.diff>=14?1.2:1)],
                                [],
                                0
                            ))
                        }
                        for(let a=0,la=[6,3,3,2][shopVersion];a<la;a++){
                            let type=[0,0,1,2,3][floor(random(0,5))]
                            this.purchases.push(new purchase(this.layer,this.battle,-1,
                                [400+a%2*100,450,450,405+a*90][shopVersion],
                                [160+floor(a/2)*140,160+a*140,160+a*140,455][shopVersion],
                                5,
                            //this.purchases.push(new purchase(this.layer,this.battle,-1,game.diff>=7?350+a*100:400+a%2*100,game.diff>=7?320:160+floor(a/2)*140,5,
                                [
                                    this.voucherMult(11+type,0)*this.generalizedListing(4)[type],
                                    this.voucherMult(11+type,1)*this.generalizedListing(4)[type]
                                ],
                                [type],
                                type+10
                            ))
                        }
                        list=variants.mtg?copyArrayStack(this.battle.cardManagers[0].listing.mtg[1][constants.playerNumber+3]):copyArrayStack(this.battle.cardManagers[0].listing.card[constants.playerNumber+3])
                        bar=floor(random(0,2))
                        group=this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)?[0,0]:variants.commoners?[[0,bar],[bar,0]][floor(random(0,2))]:[bar,1-bar]
                        if(!this.battle.modded(153)||this.battle.relicManager.hasRelic(732,0)&&floor(random(0,4))==0&&!(variants.commoners&&floor(random(0,2))==0)){
                            group[floor(random(0,group.length))]=2
                        }
                        cost=[[100,125],[140,175],[260,325]]
                        for(let a=0,la=group.length;a<la;a++){
                            if(list[group[a]].length>0){
                                let index=floor(random(0,list[group[a]].length))
                                let price=round(random(cost[group[a]][0],cost[group[a]][1])*this.voucherMult(15,0))
                                this.purchases.push(new purchase(this.layer,this.battle,-1,
                                    [195+a*510,115+a*670,245+a*410,300+a*300][shopVersion],
                                    [470,300,470,300][shopVersion],
                                    1,
                                    [price,price],
                                    [list[group[a]][index],0,constants.playerNumber+3],
                                    group[a]+7
                                ))
                                list[group[a]].splice(index,1)
                            }
                        }
                    }else{
                        /*for(let a=0,la=this.battle.players;a<la;a++){
                            list=variants.mtg?copyArrayStack(this.battle.cardManagers[a].listing.mtg[0]):variants.junk?quadroArray(copyArray(this.battle.cardManagers[a].listing.junk[constants.playerNumber+1])):variants.ultraprism?copyArrayStack(this.battle.cardManagers[a].listing.all):variants.prism?copyArrayStack(this.battle.cardManagers[a].listing.allPlayerCard):copyArrayStack(this.battle.cardManagers[a].listing.card[this.battle.player[a]])
                            let valid=[]
                            for(let b=0,lb=this.battle.cardManagers[a].deck.cards.length;b<lb;b++){
                                if(!this.battle.cardManagers[a].deck.cards[b].basic&&!this.battle.cardManagers[a].deck.cards[b].spec.includes(80)){
                                    valid.push(b)
                                }
                            }
                            for(let b=0,lb=2;b<lb;b++){
                                if(valid.length>0){
                                    let index=floor(random(0,list[3].length))
                                    let index2=floor(random(0,valid.length))
                                    this.purchases.push(new purchase(this.layer,this.battle,a,270+a*360,210+b*240,4,
                                        [0,0],
                                        [list[3][index],0,this.battle.standardColorize(list[3][index]),valid[index2]],
                                        19
                                    ))
                                    list[3].splice(index,1)
                                    valid.splice(index2,1)
                                }
                            }
                        }*/
                        this.setup(2)
                    }
                }
                for(let a=0,la=this.battle.players;a<la;a++){
                    if(this.free[a]>0){
                        this.freeify(a,this.free[a])
                    }
                    this.free[a]=0
                }
            break
            case 1:
                this.purchases=[]
                if(this.battle.players==1){
                    //group=this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]:[0,0,0,0,0,1,1,1,1,1,2,2,2,2,3,3,3,3]
                    group=this.battle.relicManager.hasRelic(721,-1)?
                        this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0,0,0]:[0,0,1,1,2,2,2,2,3,3,3,3]:
                        this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0,0,0]:[0,0,0,0,1,1,2,2,3,3,3,3]
                    cost=this.generalizedListing(3)
                    list=this.battle.relicManager.makeRelicSelection(group,1)
                    let index=floor(random(0,group.length))
                    for(let a=0,la=group.length;a<la;a++){
                        let price=list[a]==516?0:round(random(cost[group[a]][0],cost[group[a]][1]))
                        //this.purchases.push(new purchase(this.layer,this.battle,0,200+(a%6)*100,200+floor(a/6)*100,3,
                        this.purchases.push(new purchase(this.layer,this.battle,0,300+(a%4)*100,200+floor(a/4)*100,3,
                            [this.battle.relicManager.hasRelic(85,-1)&&a==index?0:price*this.voucherMult(1+group[a],0)],
                            [list[a]],
                            group[a]+14
                        ))
                    }
                }else{
                    group=this.battle.relicManager.hasRelic(721,-1)?
                        this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]:[0,0,0,1,1,1,2,2,2,2,2,2,3,3,3,3,3,3]:
                        this.battle.modded(152)||this.battle.relicManager.hasRelic(732,0)?[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]:[0,0,0,0,0,0,1,1,1,2,2,2,3,3,3,3,3,3]
                    cost=this.generalizedListing(3)
                    list=this.battle.relicManager.makeRelicSelection(group,1)
                    let index=floor(random(0,group.length))
                    for(let a=0,la=group.length;a<la;a++){
                        let price=list[a]==516?0:round(random(cost[group[a]][0],cost[group[a]][1]))
                        this.purchases.push(new purchase(this.layer,this.battle,-1,200+(a%6)*100,200+floor(a/6)*100,3,
                            [
                                this.battle.relicManager.hasRelic(85,0)&&a==index?0:price*this.voucherMult(1+group[a],0),
                                this.battle.relicManager.hasRelic(85,1)&&a==index?0:price*this.voucherMult(1+group[a],1)
                            ],
                            [list[a]],
                            group[a]+14
                        ))
                    }
                }
            break
            case 2:
                this.purchases=[]
                if(this.battle.players==1){
                    list=variants.ultraprism?copyArrayStack(this.battle.cardManagers[0].listing.all):variants.prism?copyArrayStack(this.battle.cardManagers[0].listing.allPlayerCard):variants.mtg?copyArrayStack(this.battle.cardManagers[0].listing.mtg[0]):variants.junk?quadroArray(copyArray(this.battle.cardManagers[0].listing.junk[constants.playerNumber+1])):copyArrayStack(this.battle.cardManagers[0].listing.card[this.battle.player[0]])
                    let valid=[]
                    for(let a=0,la=this.battle.cardManagers[0].deck.cards.length;a<la;a++){
                        if(!this.battle.cardManagers[0].deck.cards[a].basic&&!this.battle.cardManagers[0].deck.cards[a].spec.includes(80)){
                            valid.push(a)
                        }
                    }
                    //for(let a=0,la=2;a<la;a++){
                    for(let a=0,la=3;a<la;a++){
                        if(valid.length>0){
                            let index=floor(random(0,list[3].length))
                            let index2=floor(random(0,valid.length))
                            if(a==0){
                                this.purchases.push(new purchase(this.layer,this.battle,0,450,300,7,[0],[],24))
                            }
                            //this.purchases.push(new purchase(this.layer,this.battle,0,450,210+a*240,4,
                            this.purchases.push(new purchase(this.layer,this.battle,0,450,180+a*140,4,
                                [0],
                                [list[3][index],0,this.battle.standardColorize(list[3][index]),valid[index2]],
                                19
                            ))
                            list[3].splice(index,1)
                            valid.splice(index2,1)
                        }
                    }
                }else{
                    for(let a=0,la=this.battle.players;a<la;a++){
                        list=variants.mtg?copyArrayStack(this.battle.cardManagers[a].listing.mtg[0]):variants.junk?quadroArray(copyArray(this.battle.cardManagers[a].listing.junk[constants.playerNumber+1])):variants.ultraprism?copyArrayStack(this.battle.cardManagers[a].listing.all):variants.prism?copyArrayStack(this.battle.cardManagers[a].listing.allPlayerCard):copyArrayStack(this.battle.cardManagers[a].listing.card[this.battle.player[a]])
                        let valid=[]
                        for(let b=0,lb=this.battle.cardManagers[a].deck.cards.length;b<lb;b++){
                            if(!this.battle.cardManagers[a].deck.cards[b].basic&&!this.battle.cardManagers[a].deck.cards[b].spec.includes(80)){
                                valid.push(b)
                            }
                        }
                        //for(let b=0,lb=2;b<lb;b++){
                        for(let b=0,lb=3;b<lb;b++){
                            if(valid.length>0){
                                let index=floor(random(0,list[3].length))
                                let index2=floor(random(0,valid.length))
                                if(b==0){
                                    this.purchases.push(new purchase(this.layer,this.battle,0,270+a*360,300,7,[0,0],[],24))
                                }
                                //this.purchases.push(new purchase(this.layer,this.battle,a,270+a*360,210+b*240,4,
                                this.purchases.push(new purchase(this.layer,this.battle,a,270+a*360,180+b*140,4,
                                    [0,0],
                                    [list[3][index],0,this.battle.standardColorize(list[3][index]),valid[index2]],
                                    19
                                ))
                                list[3].splice(index,1)
                                valid.splice(index2,1)
                            }
                        }
                    }
                }
            break
            case 3:
                this.purchases=[]
                if(this.battle.players==1){
                    //group=[0,0,0,0,0,0,1,1,1,1,1,1,2,2,2,2,2,2]
                    group=[0,0,0,0,1,1,1,1,2,2,2,2]
                    cost=[[16,20],[48,60],[80,100]]
                    list=this.battle.itemManager.makeItemSelection(group)
                    for(let a=0,la=group.length;a<la;a++){
                        let price=round(random(cost[group[a]][0],cost[group[a]][1]))
                        //this.purchases.push(new purchase(this.layer,this.battle,0,200+(a%6)*100,200+floor(a/6)*100,6,
                        this.purchases.push(new purchase(this.layer,this.battle,0,300+(a%4)*100,200+floor(a/4)*100,6,
                            [price],
                            [list[a]],
                            group[a]+20
                        ))
                    }
                }else{
                    group=[0,0,0,0,0,0,1,1,1,1,1,1,2,2,2,2,2,2]
                    //group=[0,0,0,0,1,1,1,1,2,2,2,2]
                    cost=[[16,20],[48,60],[80,100]]
                    list=this.battle.itemManager.makeItemSelection(group)
                    for(let a=0,la=group.length;a<la;a++){
                        let price=round(random(cost[group[a]][0],cost[group[a]][1]))
                        this.purchases.push(new purchase(this.layer,this.battle,-1,200+(a%6)*100,200+floor(a/6)*100,6,
                        //this.purchases.push(new purchase(this.layer,this.battle,-1,300+(a%4)*100,200+floor(a/4)*100,6,
                            [price,price],
                            [list[a]],
                            group[a]+20
                        ))
                    }
                }
            break
            case 4:
                this.purchases=this.purchases.filter(purchase=>purchase.tag<14||purchase.tag>18)
                group=[
                    [2,2,2,2,2,2,2,2,2,2],
                    this.battle.players==2?[2,2,2,2,2,2,2,2,2,2]:[2,2,2,2,2,2,2,2],
                    this.battle.players==2?[2,2,2,2,2,2,2,2]:[2,2,2,2,2,2],
                ][shopVersion]
                cost=this.generalizedListing(2)
                list=this.battle.relicManager.makeRelicSelection(group,1)
                if(this.battle.players==1){
                    let index=floor(random(0,group.length))
                    for(let a=0,la=group.length;a<la;a++){
                        let price=list[a]==516?0:round(random(cost[group[a]][0],cost[group[a]][1]))
                        this.purchases.push(new purchase(this.layer,this.battle,0,[855+(a%2)*90,725+(a%2)*90,660+(a%2)*90][shopVersion]-this.scroll,[100+floor(a/2)*100,100+floor(a/2)*90,130+floor(a/2)*100][shopVersion],3,
                            [this.battle.relicManager.hasRelic(85,-1)&&a==index?0:price*this.voucherMult(1+group[a],0)],
                            [list[a]],
                            group[a]+14
                        ))
                    }
                }else{
                    let index=floor(random(0,group.length))
                    for(let a=0,la=group.length;a<la;a++){
                        let price=list[a]==516?0:round(random(cost[group[a]][0],cost[group[a]][1]))
                        this.purchases.push(new purchase(this.layer,this.battle,-1,[305+a%2*290,355+a%2*190,355+a%2*190][shopVersion]-this.scroll,[100+floor(a/2)*100,100+floor(a/2)*100,150+floor(a/2)*100][shopVersion],3,
                            [
                                this.battle.relicManager.hasRelic(85,0)&&a==index?0:price*this.voucherMult(1+group[a],0),
                                this.battle.relicManager.hasRelic(85,1)&&a==index?0:price*this.voucherMult(1+group[a],1)
                            ],
                            [list[a]],
                            group[a]+14
                        ))
                    }
                }
            break
            case 5:
                this.purchases=[]
                group=[
                    variants.mtg?'9 Turn Mana':'9 Turn Energy',
                    'Weak Quick Heal',
                    'Weak Extra Draw',
                    'Weak Starting Block',
                    '3 Max HP',
                    'Weak Base Block',
                    'Weak First Attack',
                    variants.mtg?'Weak Rest Mana':'Weak Rest Energy',
                    'Weak Always Counter',
                    'Weak Block Damage',
                    'Weak Shop Currency',
                    'Weak Turn 1 Health Loss',
                    'Weak Death Block',
                    '10 Card Draw',
                    'Weak Death Temporary Strength',
                    'Weak Death Temporary Dexterity',
                    '6 Turn Draw',
                    variants.mtg?'Weak Shop Mana':'Weak Shop Energy',
                    'Turn 5 Strength',
                    'Turn 5 Dexterity',
                    'Weak Shop Heal',
                    'Weak Unknown Heal',
                    'Weak Fatigue Block',
                    '12 Exhaust Draw',
                    'First Enemy Frail',
                    'Weak Relic Heal',
                    'Weak Card Add Heal',
                    'Weak 3 Attack Splash',
                    'Weak 3 Defense Splash',
                    variants.mtg?'Weak Turn 3 Mana':'Weak Turn 3 Energy',
                    '3 Tile Move Draw',
                    'Weak Fatigue Vigor',
                    'Single Turn 1 Weak',
                    'Single Turn 1 Vulnerable',
                    'Single Turn 1 Frail',
                    'Weak Lasting Counter Once',
                ]
                if(this.battle.players==1){
                    /*for(let a=0,la=group.length;a<la;a++){
                        let index=floor(random(0,group.length))
                        let price=round(random(48,96))
                        this.purchases.push(new purchase(this.layer,this.battle,0,200+(a%6)*100,200+floor(a/6)*100,3,
                            [this.battle.relicManager.hasRelic(85,-1)&&a==index?0:price*(this.battle.relicManager.hasRelic(345,0)?2:1)],
                            [findInternal(group[index],types.relic)],
                            23
                        ))
                        group.splice(index,1)
                    }*/
                    for(let a=0,la=12;a<la;a++){
                        let index=floor(random(0,group.length))
                        let price=round(random(48,96))
                        let free=floor(random(0,8))
                        //this.purchases.push(new purchase(this.layer,this.battle,0,300+(a%4)*100,250+floor(a/4)*100,3,
                        this.purchases.push(new purchase(this.layer,this.battle,0,300+(a%4)*100,200+floor(a/4)*100,3,
                            [this.battle.relicManager.hasRelic(85,-1)&&a==free?0:price*(this.battle.relicManager.hasRelic(345,0)?2:1)],
                            [findInternal(group[index],types.relic)],
                            23
                        ))
                        group.splice(index,1)
                    }
                }else{
                    /*for(let a=0,la=group.length;a<la;a++){
                        let index=floor(random(0,group.length))
                        let price=round(random(48,96))
                        this.purchases.push(new purchase(this.layer,this.battle,-1,200+(a%6)*100,200+floor(a/6)*100,3,
                            [
                                this.battle.relicManager.hasRelic(85,0)&&a==index?0:price*(this.battle.relicManager.hasRelic(345,0)?2:1),
                                this.battle.relicManager.hasRelic(85,1)&&a==index?0:price*(this.battle.relicManager.hasRelic(345,1)?2:1)
                            ],
                            [findInternal(group[index],types.relic)],
                            23
                        ))
                        group.splice(index,1)
                    }*/
                    //for(let a=0,la=12;a<la;a++){
                    for(let a=0,la=18;a<la;a++){
                        let index=floor(random(0,group.length))
                        let price=round(random(48,96))
                        let free=floor(random(0,8))
                        //this.purchases.push(new purchase(this.layer,this.battle,-1,300+(a%4)*100,250+floor(a/4)*100,3,
                        this.purchases.push(new purchase(this.layer,this.battle,-1,200+(a%6)*100,200+floor(a/6)*100,3,
                            [
                                this.battle.relicManager.hasRelic(85,0)&&a==free?0:price*(this.battle.relicManager.hasRelic(345,0)?2:1),
                                this.battle.relicManager.hasRelic(85,1)&&a==free?0:price*(this.battle.relicManager.hasRelic(345,1)?2:1)
                            ],
                            [findInternal(group[index],types.relic)],
                            23
                        ))
                        group.splice(index,1)
                    }
                }
            break
        }
        if(this.battle.modded(226)){
            this.purchases=this.purchases.filter(purchase=>purchase.tag<9||purchase.tag>13)
        }
        if(this.battle.modded(228)){
            this.purchases=this.purchases.filter(purchase=>purchase.tag<4||purchase.tag>6)
        }
        if(this.battle.modded(229)){
            this.purchases=this.purchases.filter(purchase=>floor(random(0,2))==0)
        }
    }
    freeify(player,quantity){
        for(let a=0,la=quantity;a<la;a++){
            let list=[]
            for(let b=0,lb=this.purchases.length;b<lb;b++){
                if((this.purchases[b].player==player||this.purchases[b].player==-1)&&this.purchases[b].cost[player]>0&&this.purchases[b].usable){
                    list.push(b)
                }
            }
            this.purchases[randin(list)].cost[player]=0
        }
    }
    reroll(){
        this.setupKey=10
        this.setupIndex=0
        for(let a=0,la=this.purchases.length;a<la;a++){
            this.purchases[a].deSize=true
            this.purchases[a].costFollow=true
        }
    }
    rerollRare(){
        this.setupKey=10
        this.setupIndex=4
        this.purchases.filter(purchase=>purchase.tag>=14&&purchase.tag<=18).forEach(purchase=>{
            purchase.deSize=true
            purchase.costFollow=true
        })
    }
    rerollRareReverse(){
        this.purchases.filter(purchase=>purchase.tag>=14&&purchase.tag<=18).forEach(purchase=>{
            purchase.deSize=true
            purchase.costFollow=true
        })
    }
    rerollSpecific(item){
        for(let a=0,la=this.purchases.length;a<la;a++){
            if(this.purchases[a]==item){
                let list
                let cost
                let rarity
                let index
                let price
                switch(item.tag){
                    case 1: case 2: case 3:
                        cost=this.generalizedListing(0)
                        list=variants.ultraprism?copyArrayStack(this.battle.cardManagers[0].listing.all):variants.prism?copyArrayStack(this.battle.cardManagers[0].listing.allPlayerCard):variants.mtg?copyArrayStack(this.battle.cardManagers[0].listing.mtg[0]):variants.junk?quadroArray(copyArray(this.battle.cardManagers[0].listing.junk[constants.playerNumber+1])):copyArrayStack(this.battle.cardManagers[0].listing.card[this.battle.player[item.player]])
                        rarity=item.tag-1
                        index=floor(random(0,list[rarity].length))
                        price=this.battle.relicManager.hasRelic([216,267,268][rarity],item.player)?0:round(random(cost[rarity][0],cost[rarity][1])*(item.args[3]?(this.battle.modded(234)?0.8:0.5):1)*(item.args[4]?2:1))
                        this.purchases[a]=new purchase(this.layer,this.battle,item.player,item.position.x,item.position.y,1,
                            this.battle.player.map(a=>price),
                            [list[rarity][index],0,this.battle.standardColorize(list[rarity][index]),item.args[3],item.args[4]],
                            item.tag
                        )
                    break
                    case 4: case 5: case 6:
                        cost=this.generalizedListing(1)
                        list=variants.ultraprism?copyArrayStack(this.battle.cardManagers[0].listing.all):variants.prism?copyArrayStack(this.battle.cardManagers[0].listing.allPlayerCard):variants.mtg?copyArrayStack(this.battle.cardManagers[0].listing.mtg[1][0]):variants.junk?quadroArray(copyArray(this.battle.cardManagers[0].listing.junk[constants.playerNumber+1])):copyArrayStack(this.battle.cardManagers[0].listing.card[0])
                        rarity=item.tag-4
                        index=floor(random(0,list[rarity].length))
                        this.purchases[a]=new purchase(this.layer,this.battle,item.player,item.position.x,item.position.y,1,
                            this.battle.player.map((a,index)=>this.voucherMult(8+group[a],index)*round(random(cost[rarity][0],cost[rarity][1])*(item.args[3]?(this.battle.modded(234)?0.8:0.5):1)*(item.args[4]?2:1))),
                            [list[rarity][index],0,this.battle.standardColorize(list[rarity][index]),item.args[3],item.args[4]],
                            item.tag
                        )
                    break
                    case 7: case 8: case 9:
                        cost=[[100,125],[140,175],[260,325]]
                        list=variants.mtg?copyArrayStack(this.battle.cardManagers[0].listing.mtg[1][constants.playerNumber+3]):copyArrayStack(this.battle.cardManagers[0].listing.card[constants.playerNumber+3])
                        rarity=item.tag-7
                        index=floor(random(0,list[rarity].length))
                        this.purchases[a]=new purchase(this.layer,this.battle,item.player,item.position.x,item.position.y,1,
                            this.battle.player.map(a=>round(random(cost[rarity][0],cost[rarity][1])*(item.args[3]?(this.battle.modded(234)?0.8:0.5):1)*(item.args[4]?2:1))),
                            [list[rarity][index],0,this.battle.standardColorize(list[rarity][index]),item.args[3],item.args[4]],
                            item.tag
                        )
                    break
                    case 10: case 11: case 12: case 13:
                        let type=[0,0,1,2,3][floor(random(0,5))]
                        this.purchases[a]=new purchase(this.layer,this.battle,item.player,item.position.x,item.position.y,5,
                            this.battle.player.map((a,index)=>this.voucherMult(11+type,index)*this.generalizedListing(4)[type]),
                            [type],
                            type+10
                        )
                    break
                    case 14: case 15: case 16: case 17: case 18:
                        cost=this.generalizedListing(2)
                        rarity=item.tag-14
                        list=this.battle.relicManager.getRelicSelection()[rarity].filter(relic=>!this.purchases.some(purchase=>purchase.type==3&&purchase.args[0]==relic))
                        let res=list.length==0?findName('Menger Square',types.relic):randin(list)
                        /*let overrun=0
                        while(this.purchases.some(purchase=>purchase.type==3&&purchase.args[0]==list)){
                            list=this.battle.relicManager.makeRelicSelection([rarity],1)[0]
                            overrun++
                            if(overrun>=1000){
                                list=findName('Menger Square',types.relic)
                                break
                            }
                        }*/
                        price=res==516?0:round(random(cost[rarity][0],cost[rarity][1]))
                        this.purchases[a]=new purchase(this.layer,this.battle,item.player,item.position.x,item.position.y,3,
                            this.battle.player.map((a,index)=>this.battle.relicManager.hasRelic(85,index)&&item.args[1]?0:price*this.voucherMult(1+rarity,0)),
                            [res,item.args[1]],
                            item.tag
                        )
                    break
                }
                break
            }
        }
    }
    costChange(player,tag,value){
        for(let a=0,la=this.purchases.length;a<la;a++){
            if(
                (this.purchases[a].tag==tag||tag==-1)&&
                (this.purchases[a].player==player||this.purchases[a].player==-1)
            ){
                if(value==-1&&this.purchases[a].formerCost[this.purchases[a].player==-1?player:0]==0){
                    this.purchases[a].formerCost[this.purchases[a].player==-1?player:0]=[
                        game.diff>=14?300:250,

                        floor(random(80,100)),
                        floor(random(125,150)),
                        floor(random(300,375)),

                        floor(random(100,125)),
                        floor(random(160,200)),
                        floor(random(400,500)),

                        floor(random(100,125)),
                        floor(random(140,175)),
                        floor(random(260,325)),

                        //10
                        100,160,200,80,100,

                        floor(random(96,120)),
                        floor(random(144,180)),
                        floor(random(240,300)),
                        floor(random(120,150)),

                        0,

                        floor(random(16,20)),
                        floor(random(48,60)),
                        floor(random(80,100)),
                    ][this.purchases[a].tag]*(game.ascend>=16?1.1:1)*(this.battle.modded(130)?2:1)
                    //][this.purchases[a].tag]*(game.ascend>=16||game.diff>=14?1.1:1)*(this.battle.modded(130)?2:1)
                }
                this.purchases[a].costChange(player,value)
            }
        }
        /*
        0 remove card
        1-3 character card
        4-6 colorless card
        7-9 ally/partnership card
        10-13 booster pack
        14-18 relic
        19 trade offer
        20-22 item
        23 troll relic
        24 trade offer background
        */
    }
    editSelf(player,tag,type){
        for(let a=0,la=this.purchases.length;a<la;a++){
            if(this.purchases[a].tag==tag&&this.purchases[a].player==player){
                this.purchases[a].editSelf(type)
            }
        }
    }
    bogo(player,type){
        let list=[]
        for(let a=0,la=this.purchases.length;a<la;a++){
            if(this.purchases[a].type==type&&this.purchases[a].cost[player]>0&&this.purchases[a].usable){
                list.push(a)
            }
        }
        if(list.length>0){
            this.purchases[list[floor(random(0,list.length))]].cost[player]=0
        }
    }
    bogoTag(player,tag){
        let list=[]
        for(let a=0,la=this.purchases.length;a<la;a++){
            if(this.purchases[a].tag==tag&&this.purchases[a].cost[player]>0&&this.purchases[a].usable){
                list.push(a)
            }
        }
        if(list.length>0){
            this.purchases[randin(list)].cost[player]=0
        }
    }
    display(){
        this.layer.noStroke()
        this.layer.fill(200,this.fade)
        this.layer.ellipse(this.layer.width/2,575,40)
        //if(game.diff<7||game.players==2){
        if(game.players==2){
            this.layer.fill(80+120*this.anim.scroll[0],this.fade)
            this.layer.ellipse(this.layer.width/2-50,575,40)
            this.layer.fill(80+120*this.anim.scroll[1],this.fade)
            this.layer.ellipse(this.layer.width/2+50,575,40)
        }
        this.layer.stroke(100,this.fade)
        this.layer.strokeWeight(2)
        this.layer.noFill()
        this.layer.rect(this.layer.width/2,575,20)
        this.layer.line(this.layer.width/2+10,573,this.layer.width/2+1,573)
        this.layer.line(this.layer.width/2+10,577,this.layer.width/2+1,577)
        this.layer.line(this.layer.width/2+1,570,this.layer.width/2+1,573)
        this.layer.line(this.layer.width/2+1,580,this.layer.width/2+1,577)
        this.layer.line(this.layer.width/2+1,570,this.layer.width/2-6,575)
        this.layer.line(this.layer.width/2+1,580,this.layer.width/2-6,575)
        //if(game.diff<7||game.players==2){
        if(game.players==2){
            regTriangle(this.layer,this.layer.width/2-50,575,10,10,30)
            regTriangle(this.layer,this.layer.width/2+50,575,10,10,90)
        }
        for(let a=0,la=this.purchases.length;a<la;a++){
            if(this.purchases[a].size<=1){
                this.purchases[a].display()
            }
        }
        for(let a=0,la=this.purchases.length;a<la;a++){
            if(this.purchases[a].size>1){
                this.purchases[a].display()
            }
        }
        this.purchases.forEach(purchase=>purchase.displayInfo())
    }
    update(){
        this.purchases.forEach(purchase=>purchase.update())
        if(this.setupKey>0){
            this.setupKey--
            if(this.setupKey==0){
                this.setup(this.setupIndex)
            }
        }
        if(abs(this.scroll-this.goalScroll)<25){
            this.purchases.forEach(purchase=>purchase.position.x-=this.goalScroll-this.scroll)
            this.scroll=this.goalScroll
        }else if(this.scroll<this.goalScroll-5){
            this.scroll+=25
            this.purchases.forEach(purchase=>purchase.position.x-=25)
        }else if(this.scroll>this.goalScroll+5){
            this.scroll-=25
            this.purchases.forEach(purchase=>purchase.position.x+=25)
        }
        switch(this.battle.players){
            case 1:
                /*this.anim.scroll[0]=smoothAnim(this.anim.scroll[0],this.goalScroll>210,0,1,5)
                this.anim.scroll[1]=smoothAnim(this.anim.scroll[1],this.goalScroll<(game.diff>=7?-10:10),0,1,5)*/
            break
            case 2:
                this.anim.scroll[0]=smoothAnim(this.anim.scroll[0],this.goalScroll>-10,0,1,5)
                this.anim.scroll[1]=smoothAnim(this.anim.scroll[1],this.goalScroll<10,0,1,5)
            break
        }
    }
    onClick(){
        this.purchases.forEach(purchase=>purchase.onClick())
        switch(this.battle.players){
            /*case 1:
                if(game.diff<7){
                    if(dist(inputs.rel.x,inputs.rel.y,this.layer.width/2-50,575)<20){
                        this.goalScroll=0
                    }else if(dist(inputs.rel.x,inputs.rel.y,this.layer.width/2+50,575)<20){
                        this.goalScroll=225
                    }
                }
            break*/
            //no more scrolling after shop reworks
            case 2:
                if(dist(inputs.rel.x,inputs.rel.y,this.layer.width/2-50,575)<20&&this.goalScroll>-10){
                    //this.goalScroll-=game.diff>=7?370:550
                    this.goalScroll-=game.diff>=7?240:370
                }else if(dist(inputs.rel.x,inputs.rel.y,this.layer.width/2+50,575)<20&&this.goalScroll<10){
                    //this.goalScroll+=game.diff>=7?370:550
                    this.goalScroll+=game.diff>=7?240:370
                }
            break
        }
        if(dist(inputs.rel.x,inputs.rel.y,this.layer.width/2,575)<20){
            transition.trigger=true
            transition.scene='map'
        }
    }
    onKey(key,code){
        this.purchases.forEach(purchase=>purchase.onKey(key,code))
        switch(this.battle.players){
            /*case 1:
                if(game.diff<7){
                    if(key=='ArrowLeft'){
                        this.goalScroll=0
                    }else if(key=='ArrowRight'){
                        this.goalScroll=225
                    }
                }
            break*/
            //no more scrolling after shop reworks
            case 2:
                if(key=='ArrowLeft'&this.goalScroll>-10){
                    //this.goalScroll-=game.diff>=7?370:550
                    this.goalScroll-=game.diff>=7?240:370
                }else if(key=='ArrowRight'&&this.goalScroll<10){
                    //this.goalScroll+=game.diff>=7?370:550
                    this.goalScroll+=game.diff>=7?240:370
                }
            break
        }
        if(code==ENTER){
            transition.trigger=true
            transition.scene='map'
        }
    }
}
