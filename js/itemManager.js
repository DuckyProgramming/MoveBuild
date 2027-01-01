class itemManager{
    constructor(layer,battle){
        this.layer=layer
        this.battle=battle

        this.listing={item:[[],[],[],[]]}
        
        this.items=[]
        this.position=[]
        this.up=[]
        this.total=[]
        this.effectiveness=[]
        this.combatEffectiveness=[]
        this.tempEffectiveness=[]
        this.tempSlots=[]

        this.initialListing()
    }
    save(){
        let composite={
            listing:{
                item:this.listing.item,
            },
            items:[
            ],
            position:this.position,
            up:this.up,
            total:this.total,
            effectiveness:this.effectiveness,
        }
        for(let a=0,la=this.items.length;a<la;a++){
            composite.items.push([])
            this.items[a].forEach(item=>composite.items[a].push(item.save()))
        }
        return composite
    }
    load(composite){
        this.listing.item=composite.listing.item
        this.position=composite.position
        this.up=composite.up
        this.total=composite.total
        this.effectiveness=composite.effectiveness
        this.items=[]
        for(let a=0,la=composite.items.length;a<la;a++){
            this.items.push([])
            for(let b=0,lb=composite.items[a].length;b<lb;b++){
                let base=composite.items[a][b]
                this.items[a].push(new item(this.layer,this.battle,0,0,0,0,0,0,0))
                this.items[a][this.items[a].length-1].establish(base.player,base.position.x,base.position.y,base.altPosition.x,base.altPosition.y,base.type,base.size)
            }
        }
    }
    initialListing(){
        for(let a=0,la=types.item.length;a<la;a++){
            if(
                types.item[a].rarity>=0&&
                (types.item[a].list==0||this.battle.player.includes(types.item[a].list))&&
                (types.item[a].mtg==0||types.item[a].mtg==1&&!variants.mtg||types.item[a].mtg==2&&variants.mtg)
            ){
                this.listing.item[types.item[a].rarity].push(a)
            }
        }
        for(let a=0,la=this.battle.players;a<la;a++){
            //let less=game.ascend>=11||game.diff>=8
            //let less=game.ascend>=11
            let quantity=(game.ascend>=11?2:3)+(types.combatant[this.battle.player[a]].name=='Vincent'?2:0)
            /*this.items.push(less?[
                new item(this.layer,this.battle,a,25+(this.layer.width-50)*a,50,100+(this.layer.width-200)*a,25,0,1),
                new item(this.layer,this.battle,a,75+(this.layer.width-150)*a,50,150+(this.layer.width-300)*a,25,1,1),
                new item(this.layer,this.battle,a,125+(this.layer.width-250)*a,50,200+(this.layer.width-400)*a,25,1,1)
            ]:[
                new item(this.layer,this.battle,a,25+(this.layer.width-50)*a,50,100+(this.layer.width-200)*a,25,0,1),
                new item(this.layer,this.battle,a,75+(this.layer.width-150)*a,50,150+(this.layer.width-300)*a,25,1,1),
                new item(this.layer,this.battle,a,125+(this.layer.width-250)*a,50,200+(this.layer.width-400)*a,25,1,1),
                new item(this.layer,this.battle,a,175+(this.layer.width-350)*a,50,250+(this.layer.width-500)*a,25,1,1)
            ])*/
            this.items.push([new item(this.layer,this.battle,a,25+(this.layer.width-50)*a,50,100+(this.layer.width-200)*a,25,0,1)])
            this.items[a].push(...range(0,quantity).map(num=>new item(this.layer,this.battle,a,75+num*50+(this.layer.width-150-num*100)*a,50,150+num*50+(this.layer.width-300-num*100)*a,25,1,1)))
            //this.position.push(less?-1:0)
            this.position.push(quantity)
            this.up.push(true)
            this.total.push(0)
            this.effectiveness.push(1)
            this.combatEffectiveness.push(1)
            this.tempEffectiveness.push(1)
            this.tempSlots.push(0)
        }
    }
    hasEmpty(player){
        for(let a=0,la=this.items[player].length;a<la;a++){
            if(this.items[player][a].type==1){
                return true
            }
        }
        return false
    }
    addItem(type,player){
        //if(!this.battle.relicManager.hasRelic(138,player)){
        for(let a=0,la=this.items[player].length;a<la;a++){
            if(this.items[player][a].type==1){
                this.items[player][a].type=type
                this.items[player][a].refresh()
                this.total[player]++
                break
            }
        }
        this.battle.stats.item[player]++
        //}
    }
    addRandomItem(player){
        let possible=game.diff>=20?[0,0,0,0,0,0,1,1,1,2]:[0,0,0,1,1,2]
        let rarity=possible[floor(random(0,possible.length))]
        let index=floor(random(0,this.listing.item[rarity].length))
        this.addItem(this.listing.item[rarity][index],player)
    }
    hasItem(type,player){
        return this.items[player].some(item=>item.type==type)
    }
    quantityItem(type,player){
        return this.items[player].filter(item=>item.type==type).length
    }
    loseItem(type,player){
        for(let a=0,la=this.items[player].length;a<la;a++){
            if(this.items[player][a].type==type){
                this.items[player][a].type=1
                this.items[player][a].refresh()
                this.total[player]--
                return true
            }
        }
        return false
    }
    loseRandom(player){
        let possible=[]
        for(let a=0,la=this.items[player].length;a<la;a++){
            if(this.items[player][a].type>1&&!this.items[player][a].temp){
                possible.push(a)
            }
        }
        if(possible.length>0){
            let index=possible[floor(random(0,possible.length))]
            this.items[player][index].type=1
            this.items[player][index].refresh()
            this.total[player]--
            return true
        }
        return false
    }
    loseAll(player){
        for(let a=0,la=this.items[player].length;a<la;a++){
            if(this.items[player][a].type>1){
                this.items[player][a].type=1
                this.items[player][a].refresh()
                this.total[player]--
            }
        }
    }
    makeRandom(){
        let possible=game.diff>=20?[0,0,0,0,0,0,1,1,1,2]:[0,0,0,1,1,2]
        let rarity=possible[floor(random(0,possible.length))]
        let index=floor(random(0,this.listing.item[rarity].length))
        return this.listing.item[rarity][index]
    }
    dupeRandom(player){
        let possible=[]
        for(let a=0,la=this.items[player].length;a<la;a++){
            if(this.items[player][a].type>1){
                possible.push(a)
            }
        }
        if(possible.length>0){
            this.addItem(this.items[player][possible[floor(random(0,possible.length))]].type,player)
        }
    }
    addSetItem(rarity,player){
        let index=floor(random(0,this.listing.item[rarity].length))
        this.addItem(this.listing.item[rarity][index],player)
    }
    makeItemSelection(rarity){
        let list=[]
        let items=copyArrayStack(this.listing.item)
        for(let a=0,la=rarity.length;a<la;a++){
            if(items[rarity[a]].length>0){
                let index=floor(random(0,items[rarity[a]].length))
                list.push(items[rarity[a]][index])
                items[rarity[a]].splice(index,1)
            }
        }
        return list
    }
    addItemSlots(amount,player){
        for(let a=0;a<amount;a++){
            //this.items[player].push(new item(this.layer,this.battle,player,225+50*this.position[player]+(this.layer.width-450-100*this.position[player])*player,50,300+this.position[player]*50+(this.layer.width-600-this.position[player]*100)*player,25,1,1))
            this.items[player].push(new item(this.layer,this.battle,player,75+50*this.position[player]+(this.layer.width-150-100*this.position[player])*player,50,150+this.position[player]*50+(this.layer.width-300-this.position[player]*100)*player,25,1,1))
            this.position[player]++
        }
    }
    removeItemSlots(amount,player){
        for(let a=0;a<amount;a++){
            if(this.items[player].length>0){
                let storeType=this.items[player][this.items[player].length-1].type
                delete this.items[player][this.items[player].length-1]
                this.items[player].splice(this.items[player].length-1,1)
                if(storeType>1){
                    this.addItem(storeType,player)
                }
            }
        }
        this.position[player]-=amount
        this.total[player]=0
        for(let a=0,la=this.items[player].length;a<la;a++){
            if(this.items[player][a].type>1){
                this.total[player]++
            }
        }
    }
    removeAll(player){
        for(let a=0,la=this.items[player].length;a<la;a++){
            if(this.items[player][a].type>1){
                this.items[player][a].type=1
                this.items[player][a].refresh()
                this.total[player]--
            }
        }
    }
    removeAllType(player,type){
        let total=0
        for(let a=0,la=this.items[player].length;a<la;a++){
            if(this.items[player][a].type==type){
                this.items[player][a].type=1
                this.items[player][a].refresh()
                this.total[player]--
                total++
            }
        }
        return total
    }
    transformAll(player){
        for(let a=0,la=this.items[player].length;a<la;a++){
            if(this.items[player][a].type>1){
                let rarity=constrain(this.items[player][a].rarity,0,3)
                this.items[player][a].type=this.listing.item[rarity][floor(random(0,this.listing.item[rarity].length))]
                this.items[player][a].refresh()
            }
        }
    }
    process(player,input,output,catalyst=[]){
        for(let a=0,la=10;a<la;a++){
            if(input.every(a=>this.items[player].some(b=>a==b.type))&&catalyst.every(a=>this.items[player].some(b=>a==b.type))){
                for(let b=0,lb=input.length;b<lb;b++){
                    for(let c=0,lc=this.items[player].length;c<lc;c++){
                        if(this.items[player][c].type==input[b]){
                            this.items[player][c].type=1
                            this.items[player][c].refresh()
                            this.total[player]--
                            break
                        }
                    }
                }
                for(let b=0,lb=output.length;b<lb;b++){
                    for(let c=0,lc=this.items[player].length;c<lc;c++){
                        if(this.items[player][c].type==1){
                            this.items[player][c].type=output[b]
                            this.items[player][c].refresh()
                            this.total[player]++
                            break
                        }
                    }
                }
            }else{
                break
            }
        }
    }
    spend(type,player){
        for(let a=0,la=this.items[player].length;a<la;a++){
            if(this.items[player][a].type==type){
                this.items[player][a].type=1
                this.items[player][a].refresh()
                this.total[player]--
                return true
            }
        }
    }
    fillAll(type,player){
        for(let a=0,la=this.items[player].length;a<la;a++){
            this.addItem(type,player)
        }
    }
    getRandomItem(player){
        return randin(this.items[player].filter(item=>item.type>1)).type
    }
    activateNode(){
        for(let a=0,la=this.tempEffectiveness.length;a<la;a++){
            this.tempEffectiveness[a]=1
        }
    }
    activateItem(type,player){
        this.battle.cardManagers[player].hand.allEffect(70)
        let effectiveness=this.effectiveness[player]*this.combatEffectiveness[player]*this.tempEffectiveness[player]
        let userCombatant=this.battle.combatantManager.combatants[this.battle.combatantManager.getPlayerCombatantIndex(player)]
        let holdTempEffectiveness=1
        if(userCombatant.getStatus('Item Use Energy')>0){
            this.battle.addSpecificEnergy(userCombatant.getStatus('Item Use Energy'),player,6)
        }
        if(userCombatant.getStatus('Item Use Draw')>0){
            this.battle.cardManagers[player].draw(userCombatant.getStatus('Item Use Draw'))
        }
        if(userCombatant.getStatus('Item Use (N)')>0){
            this.battle.addSpecificEnergy(userCombatant.getStatus('Item Use (N)'),player,0)
        }
        switch(types.item[type].id){
            case 2:
                this.battle.cardManagers[player].hand.selfCall(6,[57,[10*effectiveness],1,[2,1,6]])
            break
            case 3:
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.cardManagers[player].addRandomAbstract(2,0,0,0,1,[0],[3,1,0])
                }
            break
            case 4:
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.cardManagers[player].addRandomAbstract(2,0,0,0,1,[0],[3,2,0])
                }
            break
            case 5:
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.cardManagers[player].addRandomAbstract(2,0,0,0,1,[0],[3,3,0])
                }
            break
            case 6:
                for(let a=0,la=2*effectiveness;a<la;a++){
                    this.battle.cardManagers[player].addRandomAbstract(2,0,0,0,1,[0],[3,4,0])
                }
            break
            case 7:
                userCombatant.heal(15*effectiveness)
            break
            case 8:
                this.battle.cardManagers[player].hand.selfCall(6,[81,[10*effectiveness],1,[2,1,2]])
            break
            case 9:
                this.battle.cardManagers[player].hand.selfCall(6,[54,[],3,[6]])
            break
            case 10:
                userCombatant.statusEffect('Counter All',5*effectiveness)
            break
            case 11:
                userCombatant.addBlock(20*effectiveness)
            break
            case 12:
                this.battle.cardManagers[player].hand.selfCall(6,[12049,[20*effectiveness],1,[8,1,2]])
            break
            case 13:
                this.battle.cardManagers[player].allEffect(2,4)
            break
            case 14:
                this.battle.addSpecificEnergy(3*effectiveness,player,6)
            break
            case 15: case 1026:
                userCombatant.statusEffect('Strength',2*effectiveness)
            break
            case 16:
                userCombatant.statusEffect('Dexterity',2*effectiveness)
            break
            case 17:
                userCombatant.statusEffect('Temporary Strength',5*effectiveness)
            break
            case 18:
                userCombatant.statusEffect('Temporary Dexterity',5*effectiveness)
            break
            case 19:
                this.battle.cardManagers[player].hand.selfCall(6,[83,[effectiveness],11,[2,1,6]])
            break
            case 20:
                this.addItemSlots(1,player)
            break
            case 21:
                this.battle.overlayManager.overlays[10][player].active=true
                this.battle.overlayManager.overlays[10][player].activate([0,3,1])
            break
            case 22:
                this.battle.cardManagers[player].hand.selfCall(6,[84,[3*effectiveness],11,[2,1,3]])
            break
            case 23:
                this.battle.cardManagers[player].hand.selfCall(6,[85,[3*effectiveness],11,[2,1,3]])
            break
            case 24:
                this.battle.cardManagers[player].hand.selfCall(6,[86,[3*effectiveness],11,[2,1,3]])
            break
            case 25:
                this.battle.cardManagers[player].draw(3*effectiveness)
            break
            case 26:
                userCombatant.statusEffect('Control',1*effectiveness)
            break
            case 27:
                this.battle.cardManagers[player].hand.selfCall(6,[12433,[],11,[8,1,1]])
            break
            case 28:
                userCombatant.statusEffect('Armor',10*effectiveness)
            break
            case 29:
                let amount29=this.battle.cardManagers[player].hand.cards.length
                this.battle.cardManagers[player].allEffect(2,2)
                this.battle.cardManagers[player].draw(amount29)
            break
            case 30:
                userCombatant.statusEffect('Regeneration',8*effectiveness)
            break
            case 31:
                userCombatant.statusEffect('Strength Per Turn',effectiveness)
            break
            case 32:
                userCombatant.statusEffect('Dexterity Per Turn',effectiveness)
            break
            case 33:
                this.battle.overlayManager.overlays[18][player].active=true
                this.battle.overlayManager.overlays[18][player].activate()
            break
            case 34:
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.cardManagers[player].hand.add(findName('Miracle',types.card),0,0)
                }
            break
            case 35:
                this.battle.cardManagers[player].hand.duplicate(2*effectiveness)
            break
            case 36:
                this.battle.cardManagers[player].draw(3*effectiveness,5)
            break
            case 37:
                userCombatant.statusEffect('Retain Block',5*effectiveness)
            break
            case 38:
                this.battle.combatantManager.randomizeCombatants()
            break
            case 39:
                this.battle.cardManagers[player].hand.selfCall(6,[489,[3*effectiveness],1,[0]])
            break
            case 40:
                this.battle.cardManagers[player].reserve.removeAbstract(0,[findName('Fatigue',types.card)])
                this.battle.cardManagers[player].discard.removeAbstract(0,[findName('Fatigue',types.card)])
                this.battle.cardManagers[player].allEffect(2,8)
            break
            case 41:
                for(let a=0,la=5*effectiveness;a<la;a++){
                    this.battle.cardManagers[player].hand.add(findName('Shiv',types.card),0,0)
                }
            break
            case 42:
                userCombatant.statusEffect('Extra Turn',effectiveness)
            break
            case 43:
                this.battle.overlayManager.overlays[6][player].active=true
                this.battle.overlayManager.overlays[6][player].activate([0,3,1])
            break
            case 44:
                userCombatant.gainMaxHP(5*effectiveness)
            break
            case 45:
                userCombatant.statusEffect('Intangible',2*effectiveness)
            break
            case 46:
                if(this.battle.encounter.class!=2){
                    transition.trigger=true
                    transition.scene='map'
                }
            break
            case 47:
                this.battle.cardManagers[player].draw(10*effectiveness)
                this.battle.cardManagers[player].allEffect(2,5)
            break
            case 48:
                userCombatant.statusEffect('Buffer',2*effectiveness)
            break
            case 49:
                userCombatant.heal(10*effectiveness)
            break
            case 50:
                for(let a=0,la=10;a<la;a++){
                    this.battle.combatantManager.randomEnemyEffect(0,[6])
                }
            break
            case 51:
                for(let a=0,la=this.items[player].length;a<la;a++){
                    this.addRandomItem(player)
                }
            break
            case 52:
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.cardManagers[player].addRandomAbstract(2,0,0,0,1,[0],[3,11,0])
                }
            break
            case 53:
                userCombatant.statusEffect('Double Damage',effectiveness)
            break
            case 54:
                this.battle.overlayManager.overlays[40][player].active=true
                this.battle.overlayManager.overlays[40][player].activate()
            break
            case 55:
                this.battle.overlayManager.overlays[7][player].active=true
                this.battle.overlayManager.overlays[7][player].activate()
            break
            case 56:
                this.battle.overlayManager.overlays[8][player].active=true
                this.battle.overlayManager.overlays[8][player].activate()
            break
            case 57:
                for(let a=0,la=effectiveness;a<la;a++){
                    this.battle.cardManagers[player].randomEffect(0,2,[0])
                }
            break
            case 58:
                this.battle.addEnergy(3*effectiveness,player)
                this.battle.cardManagers[player].draw(5*effectiveness)
                userCombatant.loseHealth(3*effectiveness)
            break
            case 59:
                this.battle.addEnergy(5*effectiveness,player)
                userCombatant.statusEffect('Retain Energy',5*effectiveness)
            break
            case 60:
                current.particleManager.particles.push(new particle(this.battle.layer,userCombatant.position.x,userCombatant.position.y-50,120,[40]))
                this.battle.combatantManager.areaAbstract(0,[30*effectiveness,userCombatant.id,0],userCombatant.tilePosition,[3,userCombatant.id],[0,1],false,0)
                this.battle.combatantManager.areaAbstract(2,['Burn',2*effectiveness],userCombatant.tilePosition,[3,userCombatant.id],[0,1],false,0)
                this.battle.combatantManager.areaAbstract(2,['Freeze',2*effectiveness],userCombatant.tilePosition,[3,userCombatant.id],[0,1],false,0)
                this.battle.combatantManager.areaAbstract(2,['Shock',2*effectiveness],userCombatant.tilePosition,[3,userCombatant.id],[0,1],false,0)
            break
            case 61:
                current.particleManager.particles.push(new particle(this.battle.layer,userCombatant.position.x,userCombatant.position.y-50,121,[20]))
                this.battle.addEnergyGen(effectiveness,player)
            break
            case 62:
                this.battle.addSpecificEnergy(effectiveness,player,6)
                this.battle.cardManagers[player].draw(this.battle.cardManagers[player].hand.allEffectArgs(32,[1])*effectiveness)
            break
            case 63:
                this.battle.addSpecificEnergy(effectiveness,player,6)
                this.battle.cardManagers[player].draw(this.battle.cardManagers[player].hand.allEffectArgs(32,[2])*effectiveness)
            break
            case 64:
                userCombatant.statusEffect('Cancel Exhaust',3*effectiveness)
            break
            case 65:
                this.battle.overlayManager.overlays[19][player].active=true
                this.battle.overlayManager.overlays[19][player].activate()
            break
            case 66:
                this.battle.itemManager.dupeRandom(player)
            break
            case 67:
                userCombatant.statusEffect('Take Half Damage',2*effectiveness)
            break
            case 69:
                this.battle.overlayManager.overlays[3][player].active=true
                this.battle.overlayManager.overlays[3][player].activate([0,1,12])
            break
            case 70:
                this.battle.overlayManager.overlays[35][player].active=true
                this.battle.overlayManager.overlays[35][player].activate([0,3,0])
            break
            case 71:
                this.battle.cardManagers[player].hand.selfCall(6,[3632,[24*effectiveness,1],1,[2,1,6]])
            break
            case 72:
                this.battle.cardManagers[player].hand.selfCall(6,[3633,[35*effectiveness,2*effectiveness],1,[2,1,6]])
            break
            case 73:
                this.battle.overlayManager.overlays[43][player].active=true
                this.battle.overlayManager.overlays[43][player].activate()
            break
            case 74:
                this.battle.overlayManager.overlays[44][player].active=true
                this.battle.overlayManager.overlays[44][player].activate()
            break
            case 75:
                userCombatant.heal(userCombatant.base.life*effectiveness*0.5)
            break
            case 76:
                this.battle.purchaseManager.free[player]+=3
            break
            case 77:
                for(let a=0,la=effectiveness;a<la;a++){
                    this.battle.cardManagers[player].hand.add(findName('Strike',types.card),0,this.battle.player[player])
                    this.battle.cardManagers[player].hand.add(findName('Defend',types.card),0,this.battle.player[player])
                    this.battle.cardManagers[player].hand.add(findName('Step',types.card),0,this.battle.player[player])
                }
            break
            case 78:
                userCombatant.statusEffect('Retain Hand',effectiveness)
            break
            case 79:
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.cardManagers[player].hand.add(findName(`${floor(random(1,12))} of\nNothings`,types.card),0,0)
                }
            break
            case 80:
                let amount80=this.battle.cardManagers[player].hand.cards.length
                this.battle.cardManagers[player].allEffect(2,2)
                userCombatant.addBlock(5*amount80*effectiveness)
                for(let a=0,la=effectiveness;a<la;a++){
                    this.battle.cardManagers[player].hand.add(findName('Miracle',types.card),0,0)
                }
            break
            case 81:
                holdTempEffectiveness=max(1+effectiveness,holdTempEffectiveness)
            break
            case 82:
                for(let a=0,la=effectiveness;a<la;a++){
                    this.battle.combatantManager.tick()
                }
            break
            case 83:
                this.battle.combatantManager.allEffect(48,['Cannot Move',effectiveness])
            break
            case 84:
                this.battle.combatantManager.allEffect(43,[effectiveness,userCombatant.id])
            break
            case 86:
                this.battle.combatantManager.allEffect(48,['Cannot Add Block',2*effectiveness])
            break
            case 87:
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.cardManagers[player].hand.add(findName('Pristine',types.card),0,0)
                }
            break
            case 88:
                this.battle.cardManagers[player].hand.extremaEffect(0,1)
            break
            case 89:
                this.battle.overlayManager.overlays[100][player].active=true
                this.battle.overlayManager.overlays[100][player].activate()
            break
            case 90:
                this.battle.cardManagers[player].allEffect(1,4)
                this.battle.cardManagers[player].allEffect(2,3)
                this.battle.cardManagers[player].allEffect(3,4)
                userCombatant.statusEffect('Burn',2*effectiveness)
            break
            case 91:
                userCombatant.removeAllStatuses([1,3])
            break
            case 92:
                this.battle.overlayManager.overlays[46][player].active=true
                this.battle.overlayManager.overlays[46][player].activate([5*effectiveness])
            break
            case 93:
                this.battle.cardManagers[player].hand.selfCall(6,[342,[8*effectiveness],1,[5]])
            break
            case 94:
                this.battle.cardManagers[player].allEffect(2,35)
            break
            case 95:
                this.battle.cardManagers[player].hand.selfCall(6,[250,[],1,[2,1,1]])
            break
            case 96:
                userCombatant.statusEffect('Strength in 3 Turns',3*effectiveness)
                userCombatant.statusEffect('Dexterity in 3 Turns',3*effectiveness)
            break
            case 97:
                this.battle.addSpecificEnergy(effectiveness,player,6)
                this.battle.cardManagers[player].draw(this.battle.cardManagers[player].hand.allEffectArgs(32,[3])*effectiveness)
            break
            case 98:
                this.battle.addSpecificEnergy(effectiveness,player,6)
                this.battle.cardManagers[player].draw(this.battle.cardManagers[player].hand.allEffectArgs(32,[4])*effectiveness)
            break
            case 99:
                this.battle.addSpecificEnergy(effectiveness,player,6)
                this.battle.cardManagers[player].draw(this.battle.cardManagers[player].hand.allEffectArgs(32,[11])*effectiveness)
            break
            case 100:
                this.battle.cardManagers[player].hand.allEffect(107)
            break
            case 101:
                this.battle.cardManagers[player].hand.selfCall(6,[3645,[25*effectiveness],1,[2,1,3]])
            break
            case 102:
                this.battle.cardManagers[player].draw(5*effectiveness-this.battle.cardManagers[player].hand.cards.length)
            break
            case 103:
                this.battle.cardManagers[player].drawAbstract(5*effectiveness,4,0,[0])
            break
            case 104:
                this.battle.cardManagers[player].drawAbstract(5*effectiveness,4,0,[1])
            break
            case 105:
                for(let a=0,la=5;a<la;a++){
                    this.battle.addSpecificEnergy(effectiveness,player,a+1)
                }
            break
            case 106:
                this.battle.addSpecificEnergy(3*effectiveness,player,6)
                this.battle.cardManagers[player].draw(5*effectiveness)
                userCombatant.loseHealth(3*effectiveness)
            break
            case 107:
                this.battle.addSpecificEnergy(5*effectiveness,player,6)
                userCombatant.statusEffect('Retain Mana',5*effectiveness)
            break
            case 108:
                this.battle.overlayManager.overlays[121][player].active=true
                this.battle.overlayManager.overlays[121][player].activate()
            break
            case 109:
                this.battle.addSpecificEnergyGen(1,player,6)
            break
            case 110:
                this.battle.addSpecificEnergy(2*effectiveness,player,5)
                this.battle.cardManagers[player].draw(this.battle.cardManagers[player].hand.allEffectArgs(32,[1])*effectiveness)
            break
            case 111:
                this.battle.addSpecificEnergy(2*effectiveness,player,4)
                this.battle.cardManagers[player].draw(this.battle.cardManagers[player].hand.allEffectArgs(32,[2])*effectiveness)
            break
            case 112:
                this.battle.addSpecificEnergy(2*effectiveness,player,2)
                this.battle.cardManagers[player].draw(this.battle.cardManagers[player].hand.allEffectArgs(32,[3])*effectiveness)
            break
            case 113:
                this.battle.addSpecificEnergy(2*effectiveness,player,3)
                this.battle.cardManagers[player].draw(this.battle.cardManagers[player].hand.allEffectArgs(32,[4])*effectiveness)
            break
            case 114:
                this.battle.addSpecificEnergy(2*effectiveness,player,1)
                this.battle.cardManagers[player].draw(this.battle.cardManagers[player].hand.allEffectArgs(32,[11])*effectiveness)
            break
            case 115:
                userCombatant.statusEffect('Free Card',effectiveness)
            break
            case 116:
                this.battle.cardManagers[player].hand.selfCall(6,[9974,[35*effectiveness,effectiveness],1,[2,1,6]])
            break
            case 117:
                this.battle.cardManagers[player].hand.duplicateSelect(3*effectiveness)
            break
            case 118:
                userCombatant.statusEffect('Strength',2*effectiveness)
                userCombatant.statusEffect('Dexterity',2*effectiveness)
            break
            case 119:
                this.battle.cardManagers[player].hand.selfCall(6,[10352,[30*effectiveness,5],1,[2,1,3]])
            break
            case 120:
                this.battle.cardManagers[player].hand.selfCall(6,[5692,[25*effectiveness,5],1,[2,1,3]])
            break
            case 122:
                this.battle.cardManagers[player].allEffect(1,4)
                this.battle.cardManagers[player].allEffect(2,3)
                this.battle.cardManagers[player].allEffect(3,4)
            break
            case 123:
                if(userCombatant.block>0){
                    userCombatant.addBlock(userCombatant.block)
                }
            break
            case 124:
                for(let a=0,la=3;a<la;a++){
                    this.battle.combatantManager.allEffect(43,[effectiveness,userCombatant.id])
                }
            break
            case 125:
                for(let a=0,la=effectiveness;a<la;a++){
                    this.battle.cardManagers[player].hand.addAbstract(findName('Strike',types.card),0,this.battle.player[player],0,[1],[])
                    this.battle.cardManagers[player].hand.addAbstract(findName('Defend',types.card),0,this.battle.player[player],0,[1],[])
                    this.battle.cardManagers[player].hand.addAbstract(findName('Step',types.card),0,this.battle.player[player],0,[1],[])
                }
            break
            case 126:
                this.battle.cardManagers[player].hand.selfCall(6,[12440,[],11,[8,1,1]])
            break
            case 127:
                let amount127=this.battle.cardManagers[player].hand.cards.length
                this.battle.cardManagers[player].allEffect(2,2)
                this.battle.cardManagers[player].drawAbstract(amount127,0,0,[1])
            break
            case 128:
                let amount128=this.battle.cardManagers[player].hand.cards.length
                this.battle.cardManagers[player].allEffect(2,2)
                this.battle.cardManagers[player].drawAbstract(amount128,0,0,[2])
            break
            case 129:
                let amount129=this.battle.cardManagers[player].hand.cards.length
                this.battle.cardManagers[player].allEffect(2,2)
                this.battle.cardManagers[player].drawAbstract(amount129,0,0,[3])
            break
            case 130:
                let amount130=this.battle.cardManagers[player].hand.cards.length
                this.battle.cardManagers[player].allEffect(2,2)
                this.battle.cardManagers[player].drawAbstract(amount130,0,0,[11])
            break
            case 131:
                let amount131=this.battle.cardManagers[player].hand.cards.length
                this.battle.cardManagers[player].allEffect(2,2)
                this.battle.cardManagers[player].drawAbstract(amount131,0,0,[4])
            break
            case 132:
                this.battle.cardManagers[player].allEffect(2,17)
            break
            case 133:
                this.battle.cardManagers[player].hand.selfCall(6,[12463,[12*effectiveness],1,[2,1,3]])
            break
            case 134:
                userCombatant.heal(10*effectiveness)
            break
            case 135:
                this.battle.nodeManager.freeMove[1]++
            break
            case 136:
                this.battle.combatantManager.allEffect(48,['Anti-Control',effectiveness])
            break
            case 137:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[1,0],57,[],[]])
                }
            break
            case 138:
                this.battle.cardManagers[player].hand.selfCall(6,[3595,[20*effectiveness],1,[2,1,3]])
            break
            case 139:
                this.battle.tileManager.typeArea(1,userCombatant.tilePosition)
            break
            case 140:
                this.battle.cardManagers[player].hand.selfCall(6,[12437,[],11,[8,1,1]])
            break
            case 141:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[0,3],57,[],[[1,1]]])
                }
            break
            case 142:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[0,3],57,[],[[1,2]]])
                }
            break
            case 143:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[0,3],57,[],[[1,3]]])
                }
            break
            case 144:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[0,3],57,[],[[1,4]]])
                }
            break
            case 145:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[0,3],57,[],[[1,11]]])
                }
            break
            case 146:
                for(let a=0,la=5;a<la;a++){
                    this.battle.combatantManager.allEffect(43,[effectiveness,userCombatant.id])
                }
            break
            case 147:
                this.battle.cardManagers[player].hand.selfCall(6,[57,[20*effectiveness],1,[2,1,6]])
            break
            case 148:
                this.battle.cardManagers[player].hand.selfCall(6,[342,[15*effectiveness],1,[5]])
            break
            case 149:
                let amount149=this.battle.cardManagers[player].hand.cards.length
                this.battle.cardManagers[player].allEffect(2,2)
                userCombatant.addBlock(5*amount149*effectiveness)
            break
            case 150:
                userCombatant.statusEffect('Temporary Strength',10*effectiveness)
            break
            case 151:
                userCombatant.statusEffect('Temporary Dexterity',10*effectiveness)
            break
            case 152:
                userCombatant.statusEffect('Counter All',10*effectiveness)
            break
            case 153:
                this.battle.cardManagers[player].hand.selfCall(6,[12582,[effectiveness],1,[8,1,2]])
            break
            case 154:
                this.battle.cardManagers[player].hand.selfCall(6,[12583,[3*effectiveness,3*effectiveness,3*effectiveness],11,[2,1,3]])
            break
            case 155:
                this.battle.overlayManager.overlays[216][player].active=true
                this.battle.overlayManager.overlays[216][player].activate()
            break
            case 156:
                this.battle.cardManagers[player].hand.selfCall(6,[3,[1],3,[1,1,6]])
            break
            case 157:
                this.battle.cardManagers[player].hand.exhaustAny()
            break
            case 158:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[1,0],57,[0],[]])
                }
            break
            case 159:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[0,3],57,[0],[[1,1]]])
                }
            break
            case 160:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[0,3],57,[0],[[1,2]]])
                }
            break
            case 161:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[0,3],57,[0],[[1,3]]])
                }
            break
            case 162:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[0,3],57,[0],[[1,4]]])
                }
            break
            case 163:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[0,3],57,[0],[[1,11]]])
                }
            break
            case 164:
                this.battle.cardManagers[player].draw(effectiveness)
                userCombatant.statusEffect('Temporary Draw',effectiveness)
                userCombatant.statusEffect('Temporary Draw Next Turn',effectiveness)
                userCombatant.statusEffect('Temporary Draw in 2 Turns',effectiveness)
                userCombatant.statusEffect('Temporary Draw in 3 Turns',effectiveness)
            break
            case 165:
                this.battle.addEnergy(3*effectiveness,player)
                this.battle.cardManagers[player].draw(3*effectiveness)
            break
            case 166:
                this.battle.addSpecificEnergy(3*effectiveness,player,6)
                this.battle.cardManagers[player].draw(3*effectiveness)
            break
            case 167:
                userCombatant.statusEffect('Retain Hand',2*effectiveness)
            break
            case 168:
                this.battle.cardManagers[player].hand.selfCall(6,[12584,[9*effectiveness],11,[2,1,3]])
            break
            case 169:
                this.battle.addSpecificEnergy(effectiveness,player,6)
                userCombatant.statusEffect('Energy Next Turn',effectiveness)
                userCombatant.statusEffect('Energy in 2 Turns',effectiveness)
                userCombatant.statusEffect('Energy in 3 Turns',effectiveness)
                userCombatant.statusEffect('Energy in 4 Turns',effectiveness)
            break
            case 170:
                this.battle.addSpecificEnergy(effectiveness,player,6)
                userCombatant.statusEffect('(E) Next Turn',effectiveness)
                userCombatant.statusEffect('(E) in 2 Turns',effectiveness)
                userCombatant.statusEffect('(E) in 3 Turns',effectiveness)
                userCombatant.statusEffect('(E) in 4 Turns',effectiveness)
            break
            case 171:
                this.battle.cardManagers[player].discard.send(this.battle.cardManagers[player].reserve.cards,0,-1,15)
                this.battle.cardManagers[player].draw(5*effectiveness)
            break
            case 172:
                userCombatant.statusEffect('Triple Damage',effectiveness)
            break
            case 173:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[0,2],57,[0],[]])
                }
            break
            case 174:
                userCombatant.addBlock(15*effectiveness)
                userCombatant.statusEffect('Block Next Turn',15*effectiveness)
            break
            case 175:
                userCombatant.statusEffect('Strength',effectiveness*this.battle.cardManagers[player].hand.numberAbstract(4,[[1]]))
            break
            case 176:
                userCombatant.statusEffect('Strength in 3 Turns',4*effectiveness)
                userCombatant.statusEffect('Dexterity in 3 Turns',4*effectiveness)
            break
            case 177:
                userCombatant.enterStance(5)
            break
            case 179:
                this.battle.overlayManager.overlays[3][player].editionKey=4
            break
            case 180:
                this.battle.cardManagers[player].hand.selfCall(6,[7962,[35*effectiveness,2*effectiveness],1,[2,1,6]])
            break
            case 181:
                this.battle.cardManagers[player].hand.selfCall(6,[12688,[35*effectiveness,effectiveness],1,[2,1,6]])
            break
            case 182:
                this.battle.cardManagers[player].hand.selfCall(6,[12689,[35*effectiveness],1,[2,1,6]])
            break
            case 183:
                this.battle.cardManagers[player].hand.selfCall(6,[12690,[30*effectiveness,5],1,[8,1,2]])
            break

            //mark p

            case 1001:
                userCombatant.statusEffect('Strength',5*effectiveness)
                for(let a=0,la=5*effectiveness;a<la;a++){
                    this.battle.dropDrawShuffle(player,findName('Burn',types.card),0,constants.playerNumber+1)
                }
            break
            case 1002:
                userCombatant.heal(15*effectiveness)
                if(stage.scene=='battle'){
                    userCombatant.statusEffect('Cannot Add Block',999)
                }
            break
            case 1003:
                userCombatant.heal(3*effectiveness)
            break
            case 1004:
                this.battle.addSpecificEnergy(effectiveness,player,6)
            break
            case 1005:
                this.battle.cardManagers[player].hand.selfCall(6,[57,[5*effectiveness],1,[2,1,3]])
            break
            case 1006:
                userCombatant.addBlock(10*effectiveness)
            break
            case 1007:
                this.battle.cardManagers[player].draw(2*effectiveness)
            break
            //case 1008: case 1026:
            case 1008:
                userCombatant.statusEffect('Strength',effectiveness)
            break
            case 1009:
                userCombatant.statusEffect('Dexterity',effectiveness)
            break
            case 1010:
                for(let a=0,la=effectiveness;a<la;a++){
                    this.battle.cardManagers[player].addRandomAbstract(2,0,0,0,2,[],[3,1,[[1,4]]])
                }
            break
            case 1012:
                this.battle.overlayManager.overlays[3][player].active=true
                this.battle.overlayManager.overlays[3][player].activate([0,3,20,16])
            break
            case 1013:
                this.battle.overlayManager.overlays[3][player].active=true
                this.battle.overlayManager.overlays[3][player].activate([0,3,20,3])
            break
            case 1014:
                this.battle.addSpecificEnergy(3*effectiveness,player,6)
                this.battle.cardManagers[player].draw(3*effectiveness,1)
            break
            case 1015:
                this.battle.addSpecificEnergy(2*effectiveness,player,6)
            break
            case 1016:
                this.battle.addSpecificEnergy(4*effectiveness,player,6)
                this.battle.cardManagers[player].draw(3*effectiveness,1)
            break
            case 1017: case 1018:
                this.battle.combatantManager.randomNumberEffect(
                    1+userCombatant.getStatus('Prismatic Bomb Targets'),
                    0,
                    [
                        (9+userCombatant.getStatus('Prismatic Bomb Boost'))*effectiveness,
                        this.player,
                        userCombatant.getStatus('Prismatic Bomb Freeze'),
                        userCombatant.getStatus('Prismatic Bomb Poison')
                    ]
                )
                if(userCombatant.getStatus('Prismatic Bomb Items')>0){
                    for(let a=0,la=userCombatant.getStatus('Prismatic Bomb Items');a<la;a++){
                        this.addItem(findInternal(['Heal 3',variants.mtg?'2 Mana':'1 Energy','5 Damage','10 Block','Draw 2','1 Strength','1 Dexterity','1 Free Card'][floor(random(0,8))],types.item),player)
                    }
                }
                this.battle.addSpecificEnergy(effectiveness,player,6)
                this.battle.cardManagers[player].draw(effectiveness)
            break
            case 1019:
                userCombatant.heal(5*effectiveness)
                if(stage.scene=='battle'){
                    userCombatant.statusEffect('Strength',effectiveness)
                }
            break
            case 1020:
                //this.battle.cardManagers[player].hand.selfCall(6,[11679,[6*effectiveness],1,[2,1,3]])
                this.battle.cardManagers[player].hand.selfCall(6,[12040,[6*effectiveness,1],1,[2,1,3]])
            break
            case 1021:
                //userCombatant.addBlock(9*effectiveness)
                this.battle.cardManagers[player].hand.selfCall(6,[12041,[9*effectiveness,1],1,[26,1,3]])
                //this.battle.cardManagers[player].hand.selfCall(6,[12098,[9*effectiveness,3*effectiveness,1],1,[26,1,3]])
            break
            case 1022:
                //this.battle.cardManagers[player].hand.selfCall(6,[11680,[2*effectiveness],1,[2,1,3]])
                //this.battle.cardManagers[player].hand.selfCall(6,[11680,[4*effectiveness],1,[2,1,3]])
                //this.battle.cardManagers[player].hand.selfCall(6,[12044,[4*effectiveness],1,[2,1,3]])
                this.battle.cardManagers[player].hand.selfCall(6,[12044,[6*effectiveness],1,[2,1,3]])
            break
            case 1023:
                //this.battle.cardManagers[player].draw(effectiveness)
                this.battle.cardManagers[player].draw(2*effectiveness)
            break
            case 1024:
                //this.battle.cardManagers[player].hand.selfCall(6,[11682,[2*effectiveness],11,[2,1,3]])
                //this.battle.cardManagers[player].hand.selfCall(6,[11682,[effectiveness],11,[2,1,3]])
                this.battle.cardManagers[player].hand.selfCall(6,[11975,[2*effectiveness],11,[2,1,3]])
            break
            case 1025:
                //this.battle.cardManagers[player].hand.selfCall(6,[11681,[10*effectiveness],1,[2,1,3]])
                this.battle.cardManagers[player].hand.selfCall(6,[12050,[10*effectiveness],1,[8,1,2]])
            break
            case 1027:
                this.battle.cardManagers[player].draw(3*effectiveness)
                userCombatant.statusEffect('Free Card',effectiveness)
            break
            case 1028: case 1029:
                this.battle.combatantManager.randomNumberEffect(
                    1+userCombatant.getStatus('Prismatic Bomb Targets'),
                    0,
                    [
                        (12+userCombatant.getStatus('Prismatic Bomb Boost'))*effectiveness,
                        player,
                        userCombatant.getStatus('Prismatic Bomb Freeze'),
                        userCombatant.getStatus('Prismatic Bomb Poison')
                    ]
                )
                if(userCombatant.getStatus('Prismatic Bomb Items')>0){
                    for(let a=0,la=userCombatant.getStatus('Prismatic Bomb Items');a<la;a++){
                        this.addItem(findInternal(['Heal 3',variants.mtg?'2 Mana':'1 Energy','5 Damage','10 Block','Draw 2','1 Strength','1 Dexterity','1 Free Card'][floor(random(0,8))],types.item),player)
                    }
                }
                this.battle.addSpecificEnergy(effectiveness,player,6)
                this.battle.cardManagers[player].draw(effectiveness)
            break
            case 1030:
                this.battle.overlayManager.overlays[10][player].active=true
                this.battle.overlayManager.overlays[10][player].activate([0,[2,2],57,[0],[]])
            break
            case 1031:
                this.battle.overlayManager.overlays[7][player].active=true
                this.battle.overlayManager.overlays[7][player].activate()
                userCombatant.loseHealth(4*effectiveness)
            break
            case 1032:
                this.battle.cardManagers[player].drawAbstract(3*effectiveness,-1,32,[])
            break
            case 1033:
                userCombatant.statusEffect('Strength',3*effectiveness)
                this.battle.cardManagers[player].drawAbstract(3*effectiveness,-1,32,[])
            break
            case 1034:
                userCombatant.heal(10*effectiveness)
                this.battle.cardManagers[player].hand.selfCall(6,[3,[1],3,[1,1,1]])
            break
            case 1035:
                this.battle.cardManagers[player].hand.selfCall(6,[12482,[],11,[8,1,1]])
            break
            case 1036:
                this.battle.cardManagers[player].allEffect(2,22)
                this.battle.cardManagers[player].draw(10*effectiveness)
            break
            case 1037:
                userCombatant.heal(userCombatant.base.life*effectiveness)
                userCombatant.statusEffect('Extra Turn',effectiveness)
            break
            case 1038:
                userCombatant.heal(userCombatant.base.life*effectiveness)
            break
            case 1039:
                this.battle.overlayManager.overlays[8][player].active=true
                this.battle.overlayManager.overlays[8][player].activate()
                userCombatant.loseHealth(4*effectiveness)
            break
            case 1040:
                this.battle.overlayManager.overlays[19][player].active=true
                this.battle.overlayManager.overlays[19][player].activate()
                userCombatant.loseHealth(4*effectiveness)
            break
            case 1041:
                this.battle.overlayManager.overlays[40][player].active=true
                this.battle.overlayManager.overlays[40][player].activate()
                userCombatant.loseHealth(4*effectiveness)
            break
            case 1042:
                userCombatant.statusEffect('Temporary Strength',3*effectiveness)
                userCombatant.statusEffect('Temporary Strength Next Turn',3*effectiveness)
                userCombatant.statusEffect('Temporary Strength in 2 Turns',3*effectiveness)
            break
            case 1043:
                userCombatant.gainMaxHP(2*effectiveness)
                userCombatant.statusEffect('Strength',2*effectiveness)
            break
            case 1044:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=5*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[0,3],57,[0],[[1,[1,2,3,11,4][a%5]]]])
                }
            break
            case 1045:
                this.battle.combatantManager.allEffect(48,['Weak',3*effectiveness,'Vulnerable',3*effectiveness,'Frail',3*effectiveness])
            break
            case 1046:
                this.battle.overlayManager.overlays[10][player].active=true
                for(let a=0,la=3*effectiveness;a<la;a++){
                    this.battle.overlayManager.overlays[10][player].activate([0,[2,3],57,[0],[[3,4]]])
                }
            break
            case 1047:
                //this.battle.encounter.moneyMult=1+effectiveness
                if(this.battle.overlayManager.overlays[0][player].active){
                    for(let a=0,la=this.battle.overlayManager.overlays[0][player].rewards.length;a<la;a++){
                        if(this.battle.overlayManager.overlays[0][player].rewards[a].type==0){
                            this.battle.overlayManager.overlays[0][player].rewards[a].value[0]=round(this.battle.overlayManager.overlays[0][player].rewards[a].value[0]*(1+effectiveness*0.5))
                        }
                    }
                }else{
                    this.battle.encounter.moneyMult=1+effectiveness*0.5
                }
            break
            
            //mark p
        }
        this.tempEffectiveness[player]=holdTempEffectiveness
        if(!types.item[type].temp){
            this.battle.relicManager.activate(24,[type,player,types.item[type].rarity])
        }
    }
    activatePreEndBattle(player,encounterClass){
        for(let a=0,la=this.items[player].length;a<la;a++){
            if(this.items[player][a].temp){
                this.items[player][a].type=1
                this.items[player][a].refresh()
                this.total[player]--
            }
        }
        this.combatEffectiveness[player]=1
        if(this.tempSlots[player]>0){
            this.removeItemSlots(this.tempSlots[player],player)
            this.tempSlots[player]=0
        }
    }
    activateEndBattle(player,encounterClass,reward){
        for(let a=0,la=this.items[player].length;a<la;a++){
            switch(encounterClass){
                case 2:
                    switch(types.item[this.items[player][a].type].id){
                        case 68:
                            reward.push({type:2,value:[this.battle.relicManager.makeRelicSelection([[0,0,0,1,1,2][floor(random(0,6))]])]})
                            this.items[player][a].type=1
                            this.items[player][a].refresh()
                            this.total[player]--
                        break
                        case 178:
                            reward.push({type:2,value:[this.battle.relicManager.makeRelicSelection([[0,0,0,1,1,2][floor(random(0,6))]])]})
                            reward.push({type:2,value:[this.battle.relicManager.makeRelicSelection([[0,0,0,1,1,2][floor(random(0,6))]])]})
                            this.items[player][a].type=1
                            this.items[player][a].refresh()
                            this.total[player]--
                        break
                    }
                break
            }
        }
        this.combatEffectiveness[player]=1
    }
    activateDeath(player){
        let effectiveness=this.effectiveness[player]*this.combatEffectiveness[player]*this.tempEffectiveness[player]
        for(let a=0,la=this.items[player].length;a<la;a++){
            if(this.items[player][a].name=='Bottled Fairy'){
                this.battle.combatantManager.combatants[this.battle.combatantManager.getPlayerCombatantIndex(player)].healLifable(10*effectiveness)
                this.items[player][a].type=1
                this.items[player][a].refresh()
                this.tempEffectiveness[player]=1
            }
        }
    }
    display(scene){
        switch(scene){
            case 'battle':
                for(let a=0,la=this.items.length;a<la;a++){
                    this.items[a].forEach(item=>item.display(this.total[a],false))
                }
            break
            case 'info':
                for(let a=0,la=this.items.length;a<la;a++){
                    this.items[a].forEach(item=>item.displayInfo(0))
                }
            break
            case 'map': case 'event':
                for(let a=0,la=this.items.length;a<la;a++){
                    this.items[a].forEach(item=>item.display(this.total[a],false))
                }
                for(let a=0,la=this.items.length;a<la;a++){
                    this.items[a].forEach(item=>item.displayInfo(0))
                }
            break
            case 'shop':
                for(let a=0,la=this.items.length;a<la;a++){
                    this.items[a].forEach(item=>item.display(this.total[a],true))
                }
                for(let a=0,la=this.items.length;a<la;a++){
                    this.items[a].forEach(item=>item.displayInfo(1))
                }
                this.layer.noStroke()
                this.layer.fill(230,230,210)
                if(options.moneyOutline){
                    this.layer.stroke(0)
                    this.layer.strokeWeight(1)
                }
                this.layer.textSize(12)
                this.layer.textAlign(LEFT,CENTER)
                this.layer.text(`Sell For ${this.battle.relicManager.hasRelic(585,0)?50:10}:`,10,36)
                if(this.battle.players==2){
                    this.layer.textAlign(RIGHT,CENTER)
                    this.layer.text(`Sell For ${this.battle.relicManager.hasRelic(585,1)?50:10}:`,890,36)
                }
                this.layer.textAlign(CENTER,CENTER)
            break
        }
    }
    update(scene){
        switch(scene){
            case 'battle': case 'map': case 'event':
                for(let a=0,la=this.items.length;a<la;a++){
                    this.items[a].forEach(item=>item.update(this.up[a],la,inputs,false,this.battle))
                }
            break
            case 'shop':
                this.up=this.up.map(a=>true)
                for(let a=0,la=this.items.length;a<la;a++){
                    this.items[a].forEach(item=>item.update(this.up[a],la,inputs,true,this.battle))
                }
            break
        }
    }
    onClick(scene){
        switch(scene){
            case 'battle': case 'map': case 'event':
                if(dist(inputs.rel.x,inputs.rel.y,25,50)<20&&this.items[0].length>0){
                    this.up[0]=toggle(this.up[0])
                }
                if(this.battle.players==2&&dist(inputs.rel.x,inputs.rel.y,this.layer.width-25,50)<20&&this.items[1].length>0){
                    this.up[1]=toggle(this.up[1])
                }
            break
            case 'shop':
                if(dist(inputs.rel.x,inputs.rel.y,100,25)<20&&this.items[0].length>0){
                    this.up[0]=toggle(this.up[0])
                }
                if(this.battle.players==2&&dist(inputs.rel.x,inputs.rel.y,this.layer.width-100,25)<20&&this.items[1].length>0){
                    this.up[1]=toggle(this.up[1])
                }
            break
        }
        switch(scene){
            case 'battle':
                for(let a=0,la=this.items.length;a<la;a++){
                    for(let b=0,lb=this.items[a].length;b<lb;b++){
                        if(
                            dist(inputs.rel.x,inputs.rel.y,this.items[a][b].position.x,this.items[a][b].position.y)<20*this.items[a][b].size&&
                            this.items[a][b].name!='Mundane Dust'&&
                            this.items[a][b].type>=2&&
                            this.up[a]&&
                            this.battle.attackManager.attacks.length<=0&&
                            this.battle.attackManager.targetInfo[0]==0&&
                            (this.battle.result.victory||a==this.battle.turn.main)
                        ){
                            let type=this.items[a][b].type
                            this.total[a]--
                            this.items[a][b].type=1
                            this.items[a][b].refresh()
                            this.activateItem(type,a)
                            this.battle.cardManagers[a].hand.selfCall(7,0)
                        }
                    }
                }
            break
            case 'rewards':
                for(let a=0,la=this.items.length;a<la;a++){
                    for(let b=0,lb=this.items[a].length;b<lb;b++){
                        if(
                            dist(inputs.rel.x,inputs.rel.y,this.items[a][b].position.x,this.items[a][b].position.y)<20*this.items[a][b].size&&
                            this.items[a][b].name!='Mundane Dust'&&
                            this.items[a][b].type>=2&&
                            this.up[a]
                        ){
                            let menu=this.items[a][b].menu
                            let type=this.items[a][b].type
                            this.total[a]--
                            this.items[a][b].type=1
                            this.items[a][b].refresh()
                            if(menu){
                                this.activateItem(type,a)
                            }
                            this.battle.cardManagers[a].hand.selfCall(7,0)
                        }
                    }
                }
            break
            case 'map':
                for(let a=0,la=this.items.length;a<la;a++){
                    for(let b=0,lb=this.items[a].length;b<lb;b++){
                        if(
                            dist(inputs.rel.x,inputs.rel.y,this.items[a][b].position.x,this.items[a][b].position.y)<20*this.items[a][b].size&&
                            this.items[a][b].name!='Mundane Dust'&&
                            this.items[a][b].type>=2&&
                            this.up[a]&&
                            this.items[a][b].menu
                        ){
                            let type=this.items[a][b].type
                            this.total[a]--
                            this.items[a][b].type=1
                            this.items[a][b].refresh()
                            this.activateItem(type,a)
                            this.battle.cardManagers[a].hand.selfCall(7,0)
                        }
                    }
                }
            break
            case 'shop':
                for(let a=0,la=this.items.length;a<la;a++){
                    for(let b=0,lb=this.items[a].length;b<lb;b++){
                        if(
                            dist(inputs.rel.x,inputs.rel.y,this.items[a][b].altPosition.x,this.items[a][b].altPosition.y)<20*this.items[a][b].size&&
                            this.items[a][b].name!='Mundane Dust'&&
                            this.items[a][b].type>=2&&
                            this.up[a]
                        ){
                            switch(types.item[this.items[a][b].type].id){
                                case 85:
                                    this.battle.addCurrency(50*(this.battle.relicManager.hasRelic(585,a)?5:1),a)
                                break
                                case 121:
                                    this.battle.purchaseManager.freeify(a,3)
                                break
                                default:
                                    this.battle.addCurrency(10*(this.battle.relicManager.hasRelic(585,a)?5:1),a)
                                break
                            }
                            this.total[a]--
                            this.items[a][b].type=1
                            this.items[a][b].refresh()
                        }
                    }
                }
            break
        }
    }
    onKey(scene,key,code){
        switch(scene){
            //case 'battle': case 'map': case 'shop': case 'event':
            case 'battle': case 'map': case 'event':
                if(key=='o'&&this.items[0].length>0){
                    this.up[0]=toggle(this.up[0])
                }
                if(this.battle.players==2&&key=='O'&&this.items[1].length>0){
                    this.up[1]=toggle(this.up[1])
                }
            break
        }
    }
}