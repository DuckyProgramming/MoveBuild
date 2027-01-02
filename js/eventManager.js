class eventManager{
    constructor(layer,battle,player){
        this.layer=layer
        this.battle=battle
        this.player=player

        this.event=0
        this.id=0
        this.name=''
        this.pages=[]
        this.complete=false
        this.page=0
        this.primaryFade=0
        this.fade=[]

        this.listing={event:[],complete:[],all:[],offer:[],sublist:[]}
        /*
        event - starts with all listed events, decreases as they get picked
        complete - starts empty, increases as they get picked
        all - all listed events
        offer - for dev testing only, keeps track of which listed events have been offered (not necessarily picked)
        sublist - temporary
        */
        this.posKey=this.layer.width/2+225*(this.player*2-this.battle.players+1)

        this.initial()
    }
    save(){
        let composite={
            listing:{
                event:this.listing.event,
                complete:this.listing.complete,
            }
        }
        return composite
    }
    load(composite){
        this.listing.event=composite.listing.event
        this.listing.complete=composite.listing.complete
    }
    initial(){
        for(let a=0,la=types.event.length;a<la;a++){
            if(types.event[a].list==0){
                this.listing.event.push(a)
                this.listing.all.push(a)
            }
        }
    }
    pickEvent(){
        let userCombatant=this.battle.combatantManager.combatants[this.battle.combatantManager.getPlayerCombatantIndex(this.player)]
        let userManager=this.battle.cardManagers[this.player]
        let effectiveEnergy=variants.mtg?[0,0,0,0,0,0,0]:this.battle.energy.base[this.player]
        if(variants.mtg){
            for(let a=0,la=this.battle.energy.base[this.player].length;a<la;a++){
                effectiveEnergy[this.battle.energy.base[this.player][a]]++
            }
        }
        this.listing.sublist=[]
        for(let a=0,la=this.listing.event.length;a<la;a++){
            if(
                !(this.listing.event[a]==1&&userCombatant.life<5)&&
                !(this.listing.event[a]==2&&(userCombatant.life<21||userCombatant.life>userCombatant.base.life-20))&&
                !(this.listing.event[a]==3&&(userCombatant.life<14||this.battle.relicManager.total[this.player]<1))&&
                !(this.listing.event[a]==5&&userCombatant.life<31)&&
                !(this.listing.event[a]==6&&(userCombatant.life<7||this.battle.nodeManager.world!=1))&&
                !(this.listing.event[a]==8&&(this.battle.relicManager.total[this.player]<1||this.battle.nodeManager.world!=0))&&
                !(this.listing.event[a]==9&&(userCombatant.life<6||this.battle.nodeManager.world!=1))&&
                !(this.listing.event[a]==10&&this.battle.nodeManager.world!=1)&&
                !(this.listing.event[a]==12&&userCombatant.life<16)&&
                !(this.listing.event[a]==13&&userManager.deck.numberAbstract(14,[[6],7])<=0)&&
                !(this.listing.event[a]==19&&userCombatant.life<13)&&
                !(this.listing.event[a]==20&&this.battle.currency.money[this.player]<105)&&
                !(this.listing.event[a]==22&&userManager.deck.numberAbstract(8,[])<=0)&&
                !(this.listing.event[a]==24&&this.battle.currency.money[this.player]<50)&&
                !(this.listing.event[a]==25&&userCombatant.life>userCombatant.base.life-25)&&
                !(this.listing.event[a]==26&&userCombatant.life<19)&&
                !(this.listing.event[a]==27&&userCombatant.life<51)&&
                !(this.listing.event[a]==28&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==30&&userCombatant.life<25)&&
                !(this.listing.event[a]==31&&this.battle.currency.money[this.player]<75)&&
                !(this.listing.event[a]==32&&userManager.deck.numberAbstract(9,[[1]])<4)&&
                !(this.listing.event[a]==33&&this.battle.nodeManager.world!=2)&&
                !(this.listing.event[a]==35&&userCombatant.base.life<7)&&
                !(this.listing.event[a]==36&&userCombatant.life<7)&&
                !(this.listing.event[a]==37&&(userCombatant.life<12||this.battle.currency.money[this.player]<25))&&
                !(this.listing.event[a]==38&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==39&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==40&&(this.battle.nodeManager.world!=0||this.battle.currency.money[this.player]<100))&&
                !(this.listing.event[a]==41&&userCombatant.life>userCombatant.base.life-10)&&
                !(this.listing.event[a]==42&&userCombatant.life<26)&&
                !(this.listing.event[a]==44&&userCombatant.life<11)&&
                !(this.listing.event[a]==43&&this.battle.currency.money[this.player]<250)&&
                !(this.listing.event[a]==45&&this.battle.currency.money[this.player]<80)&&
                !(this.listing.event[a]==46&&this.battle.relicManager.total[this.player]<1)&&
                !(this.listing.event[a]==47&&(userCombatant.life>userCombatant.base.life-6||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==48&&(this.battle.nodeManager.world!=1||this.battle.currency.money[this.player]<125))&&
                !(this.listing.event[a]==49&&(userCombatant.life<36||userCombatant.base.life<6))&&
                !(this.listing.event[a]==50&&!this.battle.itemManager.hasEmpty(this.player))&&
                !(this.listing.event[a]==51&&this.battle.currency.money[this.player]<100)&&
                !(this.listing.event[a]==52&&userCombatant.life<13)&&
                !(this.listing.event[a]==55&&userCombatant.life<10)&&
                //!(this.listing.event[a]==56&&this.battle.currency.money[this.player]<40)&&
                !(this.listing.event[a]==56&&(this.battle.currency.money[this.player]<40||this.battle.nodeManager.world!=0))&&
                !(this.listing.event[a]==60&&userCombatant.life>userCombatant.base.life-12)&&
                !(this.listing.event[a]==62&&(userCombatant.life<7||this.battle.currency.money[this.player]<50))&&
                !(this.listing.event[a]==63&&(this.listing.complete.length<=3||this.battle.nodeManager.world!=2))&&
                !(this.listing.event[a]==66&&this.battle.currency.money[this.player]<50)&&
                !(this.listing.event[a]==67&&this.battle.currency.money[this.player]<40)&&
                !(this.listing.event[a]==68&&userManager.deck.numberAbstract(8,[])<=0)&&
                !(this.listing.event[a]==69&&userCombatant.life<7)&&
                !(this.listing.event[a]==73&&this.battle.nodeManager.world!=1)&&
                !(this.listing.event[a]==74&&userCombatant.life<9)&&
                !(this.listing.event[a]==75&&(userCombatant.life>userCombatant.base.life-20||this.battle.currency.money[this.player]<35))&&
                !(this.listing.event[a]==76&&userCombatant.life<9||userCombatant.base.life<17)&&
                !(this.listing.event[a]==77&&this.battle.currency.money[this.player]<50)&&
                !(this.listing.event[a]==78&&(userCombatant.life<21||userManager.deck.numberAbstract(9,[[2]])<4))&&
                !(this.listing.event[a]==79&&userCombatant.life<27)&&
                !(this.listing.event[a]==81&&(userManager.deck.numberAbstract(4,[[1]])<=4||userManager.deck.numberAbstract(4,[[2]])<=4))&&
                !(this.listing.event[a]==84&&(userCombatant.base.life<15||this.battle.currency.money[this.player]<25))&&
                !(this.listing.event[a]==85&&this.battle.currency.money[this.player]<75)&&
                !(this.listing.event[a]==86&&this.battle.currency.money[this.player]<150)&&
                !(this.listing.event[a]==87&&userCombatant.life<16)&&
                //!(this.listing.event[a]==88&&this.battle.relicManager.getRandomRelicRarity([this.player],1,[0,1,2,3]).length<1)&&
                !(this.listing.event[a]==88&&this.battle.relicManager.getRandomRelicRarity([this.player],1,[0,1,2,3]).length<3)&&
                !(this.listing.event[a]==89&&userCombatant.life<31)&&
                !(this.listing.event[a]==90&&this.battle.currency.money[this.player]<125)&&
                !(this.listing.event[a]==92&&userManager.deck.numberAbstract(14,[[6],7])<=0)&&
                !(this.listing.event[a]==93&&this.battle.currency.money[this.player]<60)&&
                !(this.listing.event[a]==94&&(this.battle.currency.money[this.player]<200||this.battle.nodeManager.world!=2))&&
                !(this.listing.event[a]==95&&this.battle.nodeManager.world!=1)&&
                !(this.listing.event[a]==97&&this.battle.currency.money[this.player]<65)&&
                !(this.listing.event[a]==99&&(this.battle.currency.money[this.player]<40||this.battle.nodeManager.world!=0))&&
                !(this.listing.event[a]==100&&(userCombatant.life<16||this.battle.currency.money[this.player]<40))&&
                !(this.listing.event[a]==103&&userCombatant.life>userCombatant.base.life-7)&&
                !(this.listing.event[a]==104&&this.battle.nodeManager.world!=2)&&
                !(this.listing.event[a]==105&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==106&&this.battle.currency.money[this.player]<25)&&
                !(this.listing.event[a]==107&&this.battle.currency.money[this.player]<50)&&
                !(this.listing.event[a]==111&&userCombatant.life<28)&&
                !(this.listing.event[a]==112&&(this.battle.currency.money[this.player]<100||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==113&&this.battle.currency.money[this.player]<125)&&
                !(this.listing.event[a]==114&&this.battle.currency.money[this.player]<375)&&
                !(this.listing.event[a]==115&&userCombatant.life<16)&&
                !(this.listing.event[a]==116&&this.battle.nodeManager.world!=2)&&
                !(this.listing.event[a]==117&&this.battle.nodeManager.world!=1)&&
                !(this.listing.event[a]==118&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==119&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==120&&userCombatant.life<19)&&
                !(this.listing.event[a]==121&&userManager.deck.numberAbstract(11,[])<=0)&&
                !(this.listing.event[a]==122&&this.battle.currency.money[this.player]<50)&&
                !(this.listing.event[a]==123&&userCombatant.life<41)&&
                !(this.listing.event[a]==127&&this.battle.currency.money[this.player]<200)&&
                !(this.listing.event[a]==128&&(this.battle.currency.money[this.player]<20||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==129&&(userCombatant.life<9||userCombatant.base.life<13))&&
                !(this.listing.event[a]==130&&userCombatant.life<33)&&
                !(this.listing.event[a]==131&&userCombatant.life<28)&&
                !(this.listing.event[a]==132&&this.battle.currency.money[this.player]<100)&&
                !(this.listing.event[a]==134&&this.battle.nodeManager.world!=2)&&
                !(this.listing.event[a]==136&&userCombatant.life<6)&&
                !(this.listing.event[a]==137&&userCombatant.life<11)&&
                !(this.listing.event[a]==139&&this.battle.relicManager.total[this.player]<2)&&
                !(this.listing.event[a]==140&&(userManager.deck.numberAbstract(18,[[2]])<1||this.battle.currency.money[this.player]<150))&&
                !(this.listing.event[a]==141&&this.battle.currency.money[this.player]<200)&&
                !(this.listing.event[a]==142&&this.battle.nodeManager.world!=1)&&
                !(this.listing.event[a]==143&&this.battle.nodeManager.world!=2)&&
                !(this.listing.event[a]==144&&(this.battle.nodeManager.world!=1||userCombatant.life<5))&&
                !(this.listing.event[a]==145&&this.battle.nodeManager.world!=1)&&
                !(this.listing.event[a]==146&&(this.battle.nodeManager.world!=0||this.battle.currency.money[this.player]<50))&&
                !(this.listing.event[a]==147&&userCombatant.life<12)&&
                !(this.listing.event[a]==148&&(this.battle.currency.money[this.player]<100||userCombatant.life<11))&&
                !(this.listing.event[a]==149&&(this.battle.currency.money[this.player]<250||userCombatant.life<21))&&
                !(this.listing.event[a]==151&&this.battle.currency.money[this.player]<100)&&
                !(this.listing.event[a]==153&&userCombatant.life<34)&&
                !(this.listing.event[a]==154&&this.battle.currency.money[this.player]<40)&&
                !(this.listing.event[a]==156&&userManager.deck.numberAbstract(19,[1])<3)&&
                !(this.listing.event[a]==158&&(userCombatant.life<9||userCombatant.base.life<13))&&
                !(this.listing.event[a]==160&&userCombatant.life<31)&&
                !(this.listing.event[a]==161&&userCombatant.life<11)&&
                !(this.listing.event[a]==162&&userCombatant.base.life<6)&&
                !(this.listing.event[a]==163&&(userCombatant.life>userCombatant.base.life-15||this.battle.currency.money[this.player]<25))&&
                !(this.listing.event[a]==165&&userCombatant.life<26)&&
                !(this.listing.event[a]==167&&(userCombatant.life<9||userCombatant.base.life<13||this.battle.nodeManager.world>=2))&&
                !(this.listing.event[a]==169&&this.battle.currency.money[this.player]<40)&&
                !(this.listing.event[a]==170&&this.battle.currency.money[this.player]<300)&&
                !(this.listing.event[a]==171&&userCombatant.life>userCombatant.base.life-20)&&
                !(this.listing.event[a]==172&&this.battle.currency.money[this.player]<50)&&
                !(this.listing.event[a]==173&&userCombatant.life>userCombatant.base.life-10)&&
                !(this.listing.event[a]==175&&(this.battle.currency.money[this.player]<50||userCombatant.life>userCombatant.base.life-10))&&
                !(this.listing.event[a]==178&&(this.battle.currency.money[this.player]<150||userCombatant.life<11))&&
                !(this.listing.event[a]==179&&(this.battle.currency.money[this.player]<50||userCombatant.life>userCombatant.base.life-10||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==180&&this.battle.currency.money[this.player]<1)&&
                !(this.listing.event[a]==181&&(userCombatant.life<9||userCombatant.base.life<13||this.battle.nodeManager.world>=2))&&
                !(this.listing.event[a]==183&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==184&&this.battle.nodeManager.tilePosition.y>=10)&&
                !(this.listing.event[a]==185&&this.battle.nodeManager.world!=2)&&
                !(this.listing.event[a]==186&&this.battle.currency.money[this.player]<50)&&
                !(this.listing.event[a]==187&&(this.battle.currency.money[this.player]<100||this.battle.nodeManager.world>=2))&&
                !(this.listing.event[a]==189&&(this.battle.currency.money[this.player]<100||userCombatant.life<21))&&
                !(this.listing.event[a]==190&&(this.battle.currency.money[this.player]<200||userCombatant.life<41))&&
                !(this.listing.event[a]==191&&this.battle.currency.money[this.player]<50)&&
                !(this.listing.event[a]==192&&userCombatant.life<9||userCombatant.base.life<17)&&
                !(this.listing.event[a]==193&&this.battle.currency.money[this.player]<250)&&
                !(this.listing.event[a]==196&&this.battle.nodeManager.world!=2)&&
                !(this.listing.event[a]==197&&(userCombatant.life>userCombatant.base.life-20||this.battle.nodeManager.world!=0))&&
                !(this.listing.event[a]==198&&userCombatant.life<11)&&
                !(this.listing.event[a]==199&&(userCombatant.life>userCombatant.base.life-30||this.battle.nodeManager.world!=0))&&
                !(this.listing.event[a]==200&&(userCombatant.life<2||this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==201&&this.battle.currency.money[this.player]<250)&&
                !(this.listing.event[a]==202&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==204&&userManager.deck.numberAbstract(9,[[1]])<4)&&
                !(this.listing.event[a]==205&&(userCombatant.life<21||userManager.deck.numberAbstract(9,[[2]])<4))&&
                !(this.listing.event[a]==206&&(userManager.deck.numberAbstract(18,[[2]])<1||this.battle.currency.money[this.player]<300))&&
                !(this.listing.event[a]==207&&(userCombatant.life>userCombatant.base.life-25||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==208&&(userCombatant.life<5||this.battle.currency.money[this.player]<125))&&
                !(this.listing.event[a]==210&&this.battle.nodeManager.world!=1)&&
                !(this.listing.event[a]==211&&userCombatant.life<16)&&
                !(this.listing.event[a]==213&&(this.battle.currency.money[this.player]<1000||userCombatant.life<6))&&
                !(this.listing.event[a]==214&&(this.battle.currency.money[this.player]<100||this.battle.nodeManager.world>=2))&&
                !(this.listing.event[a]==215&&this.battle.currency.money[this.player]<40)&&
                !(this.listing.event[a]==216&&(this.battle.nodeManager.world!=1||userManager.deck.cards.filter(card=>!card.basic&&!card.spec.includes(80)).length<2))&&
                !(this.listing.event[a]==217&&this.battle.currency.money[this.player]<180)&&
                !(this.listing.event[a]==218&&this.battle.currency.money[this.player]<120)&&
                !(this.listing.event[a]==220&&(this.battle.nodeManager.world!=1||userCombatant.life<19))&&
                !(this.listing.event[a]==222&&(userCombatant.life<7||this.battle.currency.money[this.player]<50||this.battle.nodeManager.world!=0))&&
                !(this.listing.event[a]==223&&userCombatant.life<25)&&
                !(this.listing.event[a]==225&&(userCombatant.life<7||this.battle.nodeManager.world!=1))&&
                !(this.listing.event[a]==226&this.battle.currency.money[this.player]<125)&&
                !(this.listing.event[a]==227&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==228&&(this.battle.nodeManager.world!=0||userManager.deck.numberAbstract(4,[[1]]).length<4||userManager.deck.numberAbstract(4,[[2]]).length<4))&&
                !(this.listing.event[a]==229&&this.battle.nodeManager.world!=2)&&
                !(this.listing.event[a]==230&&userCombatant.life<21)&&
                !(this.listing.event[a]==232&&userCombatant.life<10)&&
                !(this.listing.event[a]==233&&userCombatant.life<9)&&
                !(this.listing.event[a]==234&&(this.battle.nodeManager.world!=1||this.battle.currency.money[this.player]<25))&&
                !(this.listing.event[a]==235&&(userCombatant.life>userCombatant.base.life-20||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==236&&this.battle.nodeManager.world!=1)&&
                !(this.listing.event[a]==237&&userManager.deck.numberAbstract(8,[])<=0)&&
                !(this.listing.event[a]==238&&this.battle.currency.money[this.player]<100)&&
                !(this.listing.event[a]==240&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==242&&(this.battle.currency.money[this.player]<50||userCombatant.base.life<3))&&
                !(this.listing.event[a]==243&&(userCombatant.life<26||this.battle.nodeManager.world!=2))&&
                !(this.listing.event[a]==244&&(userCombatant.life>userCombatant.base.life-10||this.battle.nodeManager.world!=0))&&
                !(this.listing.event[a]==245&&userCombatant.life<28)&&
                !(this.listing.event[a]==246&&this.battle.currency.money[this.player]<125)&&
                !(this.listing.event[a]==247&&userCombatant.life<6)&&
                !(this.listing.event[a]==248&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==249&&this.battle.nodeManager.world!=1)&&
                !(this.listing.event[a]==250&&this.battle.nodeManager.world!=2)&&
                !(this.listing.event[a]==251&&(this.battle.currency.money[this.player]<40||this.battle.nodeManager.world!=0))&&
                !(this.listing.event[a]==252&&(this.battle.currency.money[this.player]<200||this.battle.nodeManager.world!=1))&&
                !(this.listing.event[a]==253&&(this.battle.currency.money[this.player]<100||this.battle.nodeManager.world!=2))&&
                !(this.listing.event[a]==254&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==255&&(userCombatant.life<36||userCombatant.base.life<6))&&
                !(this.listing.event[a]==256&&userCombatant.base.life<7)&&
                !(this.listing.event[a]==257&&(this.battle.currency.money[this.player]<100||this.battle.relicManager.total[this.player]<1||this.battle.nodeManager.world!=0))&&
                !(this.listing.event[a]==258&&this.battle.nodeManager.world!=1)&&
                !(this.listing.event[a]==259&&(userCombatant.life<12||userManager.deck.cards.filter(card=>card.class==11).length<1))&&
                !(this.listing.event[a]==260&&(this.battle.currency.money[this.player]<400||this.battle.relicManager.total[this.player]<2))&&
                !(this.listing.event[a]==261&&(this.battle.currency.money[this.player]<125||userCombatant.life<7))&&
                !(this.listing.event[a]==262&&this.battle.relicManager.total[this.player]<2)&&
                !(this.listing.event[a]==263&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==265&&(this.battle.currency.money[this.player]<80||this.battle.nodeManager.world!=0))&&
                !(this.listing.event[a]==267&&this.battle.relicManager.getRandomRelicRarity(this.player,3,[0]).length<3)&&
                //!(this.listing.event[a]==268&&(userCombatant.life<9||this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==268&&(userCombatant.life<9||this.battle.itemManager.total[this.player]<=1))&&
                !(this.listing.event[a]==269&&userCombatant.life<11)&&
                !(this.listing.event[a]==270&&(this.battle.currency.money[this.player]<50||this.battle.nodeManager.world!=1))&&
                !(this.listing.event[a]==272&&(userCombatant.life<36||userCombatant.base.life<6))&&
                !(this.listing.event[a]==273&&(this.battle.currency.money[this.player]<50||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==274&&(userCombatant.life<2||this.battle.nodeManager.world!=2))&&
                !(this.listing.event[a]==275&&userManager.deck.numberAbstract(4,[[4]])<2)&&
                //!(this.listing.event[a]==276&&this.battle.itemManager.hasEmpty(this.player))&&
                !(this.listing.event[a]==276&&this.battle.itemManager.total[this.player]<=1)&&
                !(this.listing.event[a]==277&&(userCombatant.life<21||userCombatant.base.life<21))&&
                !(this.listing.event[a]==278&&this.battle.currency.money[this.player]<150)&&
                !(this.listing.event[a]==279&&this.battle.nodeManager.world!=2)&&
                !(this.listing.event[a]==280&&(this.battle.currency.money[this.player]<250||userManager.deck.numberAbstract(19,[1])<2))&&
                !(this.listing.event[a]==281&&(userCombatant.life<21||this.battle.nodeManager.world!=0||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==282&&!this.battle.itemManager.hasEmpty(this.player))&&
                !(this.listing.event[a]==283&&userManager.deck.numberAbstract(9,[[3]])<4)&&
                !(this.listing.event[a]==286&&(userCombatant.life>userCombatant.base.life-10||userManager.deck.numberAbstract(3,[1])<3))&&
                !(this.listing.event[a]==287&&userCombatant.life<31)&&
                !(this.listing.event[a]==288&&(userCombatant.base.life<7||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==290&&userCombatant.life<2)&&
                !(this.listing.event[a]==291&&this.battle.nodeManager.world!=2)&&
                !(this.listing.event[a]==292&&userCombatant.life<21)&&
                //!(this.listing.event[a]==293&&(userCombatant.life<14||this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==293&&(userCombatant.life<14||this.battle.itemManager.total[this.player]<=1))&&
                !(this.listing.event[a]==294&&this.battle.currency.money[this.player]<120)&&
                !(this.listing.event[a]==295&&(this.battle.currency.money[this.player]<40||userManager.deck.numberAbstract(30,[[1]])<2||userManager.deck.numberAbstract(30,[[2]])<2))&&
                !(this.listing.event[a]==296&&(this.battle.relicManager.stashSkip.length<=0||this.battle.nodeManager.pastEncounters.length<3||userManager.remove.cards.length<=0))&&
                !(this.listing.event[a]==297&&userManager.deck.numberAbstract(19,[1])<2)&&
                !(this.listing.event[a]==298&&userCombatant.life<25)&&
                !(this.listing.event[a]==299&&userCombatant.base.life<7)&&
                !(this.listing.event[a]==300&&(userCombatant.life<6||userCombatant.life>userCombatant.base.life-20||userCombatant.base.life<6))&&
                !(this.listing.event[a]==301&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==302&&(userCombatant.life<8||this.battle.nodeManager.world!=1))&&
                !(this.listing.event[a]==303&&(this.battle.nodeManager.world!=0||this.battle.currency.money[this.player]<200))&&
                !(this.listing.event[a]==304&&(userCombatant.life<23||this.battle.currency.money[this.player]<50||userManager.deck.numberAbstract(9,[[2]])<1))&&
                !(this.listing.event[a]==305&&(this.battle.nodeManager.world!=0||userCombatant.life<16||userCombatant.life>userCombatant.base.life-15))&&
                !(this.listing.event[a]==308&&(userCombatant.life<2||userCombatant.life>userCombatant.base.life-20||this.battle.currency.money[this.player]<35))&&
                !(this.listing.event[a]==310&&(userCombatant.base.life<15||this.battle.currency.money[this.player]<75))&&
                !(this.listing.event[a]==311&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==312&&this.battle.currency.money[this.player]<150)&&
                !(this.listing.event[a]==313&&userCombatant.life<31)&&
                !(this.listing.event[a]==314&&userManager.deck.numberAbstract(14,[[6],7])<=0)&&
                !(this.listing.event[a]==315&&this.battle.currency.money[this.player]<300)&&
                !(this.listing.event[a]==316&&(userManager.deck.numberAbstract(19,[1])<2)||userCombatant.base.life<7)&&
                !(this.listing.event[a]==317&&(this.battle.nodeManager.world!=1||userManager.deck.cards.length<2))&&
                !(this.listing.event[a]==318&&(userManager.deck.countDupes(1,0)<4||userManager.deck.numberAbstract(19,[1])<2))&&
                !(this.listing.event[a]==319&&this.battle.currency.money[this.player]<1000)&&
                !(this.listing.event[a]==320&&(this.battle.currency.money[this.player]<250||userCombatant.life<21))&&
                !(this.listing.event[a]==321&&(userCombatant.life>userCombatant.base.life-15||this.battle.currency.money[this.player]<25))&&
                !(this.listing.event[a]==322&&(userCombatant.life>userCombatant.base.life-20||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==323&&this.battle.currency.money[this.player]<1000)&&
                !(this.listing.event[a]==324&&this.battle.currency.money[this.player]<1200)&&
                !(this.listing.event[a]==326&&(userManager.deck.numberAbstract(11,[])<=0||this.battle.nodeManager.world!=0))&&
                !(this.listing.event[a]==327&&userCombatant.base.life<11)&&
                !(this.listing.event[a]==328&&(userManager.deck.numberAbstract(19,[1])<3||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==329&&(userCombatant.life>userCombatant.base.life-15||this.battle.currency.money[this.player]<25||this.battle.nodeManager.world!=1))&&
                !(this.listing.event[a]==330&&(this.battle.nodeManager.tilePosition.y>=8||this.battle.currency.money[this.player]<150))&&
                !(this.listing.event[a]==331&&(userCombatant.life<17||userCombatant.base.life<9||this.battle.nodeManager.world!=2))&&
                !(this.listing.event[a]==332&&(this.battle.currency.money[this.player]<400||userCombatant.life<41))&&
                !(this.listing.event[a]==333&(userManager.deck.numberAbstract(4,[[1]])<5))&&
                !(this.listing.event[a]==336&&userCombatant.base.life<7)&&
                !(this.listing.event[a]==337&&(this.battle.currency.money[this.player]<200||this.battle.nodeManager.world!=2))&&
                !(this.listing.event[a]==338&&(userCombatant.base.life<2||this.battle.nodeManager.world!=1))&&
                !(this.listing.event[a]==339&&this.battle.nodeManager.world!=1)&&
                !(this.listing.event[a]==340&&(this.battle.nodeManager.world!=0||this.battle.currency.money[this.player]<200))&&
                !(this.listing.event[a]==341&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==342&&(this.battle.nodeManager.world!=1||this.battle.currency.money[this.player]<25))&&
                !(this.listing.event[a]==343&&(this.battle.nodeManager.world!=2||userCombatant.base.life<3))&&
                !(this.listing.event[a]==344&&(this.battle.nodeManager.world!=2||userCombatant.base.life<5))&&
                !(this.listing.event[a]==345&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==346&&this.battle.relicManager.total[this.player]<5)&&
                !(this.listing.event[a]==347&&!this.battle.itemManager.hasEmpty(this.player))&&
                !(this.listing.event[a]==348&&(userCombatant.life>userCombatant.base.life-20||this.battle.nodeManager.world!=0||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==349&&(userCombatant.life<16||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==350&&(this.battle.currency.money[this.player]<1||userCombatant.life<11||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==351&&(userCombatant.life<6||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==352&&(userCombatant.life>userCombatant.base.life-30||this.battle.nodeManager.world!=0||!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==353&&(this.battle.nodeManager.world!=0&&!this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==354&&userCombatant.base.life<6)&&
                !(this.listing.event[a]==355&&(this.battle.nodeManager.world!=0||this.battle.currency.money[this.player]<50||userCombatant.life<16))&&
                !(this.listing.event[a]==356&&userCombatant.life<16)&&
                !(this.listing.event[a]==357&&(this.battle.currency.money[this.player]<200||userCombatant.base.life<13))&&
                !(this.listing.event[a]==359&&(userCombatant.life>userCombatant.base.life-10||userManager.deck.cards.filter(card=>!card.basic&&!card.spec.includes(80)).length<2))&&
                //!(this.listing.event[a]==360&&(this.battle.currency.money[this.player]<50||userCombatant.life>userCombatant.base.life-10||this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==360&&(this.battle.currency.money[this.player]<50||userCombatant.life>userCombatant.base.life-10||this.battle.itemManager.total[this.player]<=1))&&
                !(this.listing.event[a]==361&&this.battle.relicManager.total[this.player]<3)&&
                !(this.listing.event[a]==362&&(userCombatant.base.life<2||userManager.deck.numberAbstract(9,[[1]])<2||userManager.deck.numberAbstract(9,[[2]])<2))&&
                !(this.listing.event[a]==363&&(userCombatant.life<25||userCombatant.base.life<13||userManager.deck.numberAbstract(19,[1])<2))&&
                !(this.listing.event[a]==367&&(userCombatant.base.life<2))&&
                !(this.listing.event[a]==368&&(userManager.deck.numberAbstract(19,[1])<2)||userCombatant.base.life<5)&&
                !(this.listing.event[a]==369&&(this.battle.currency.money[this.player]<100||this.battle.nodeManager.world>=2))&&
                !(this.listing.event[a]==370&&(this.battle.nodeManager.world!=1||this.battle.currency.money[this.player]<125))&&
                !(this.listing.event[a]==371&&userCombatant.life<11)&&
                !(this.listing.event[a]==372&this.battle.currency.money[this.player]<125)&&
                !(this.listing.event[a]==373&&this.battle.nodeManager.world!=0)&&
                !(this.listing.event[a]==374&&(this.battle.nodeManager.world!=0||userManager.deck.numberAbstract(4,[[1]]).length<4||userManager.deck.numberAbstract(4,[[2]]).length<4))&&
                !(this.listing.event[a]==375&&userCombatant.life<9)&&
                !(this.listing.event[a]==376&&(userCombatant.life>userCombatant.base.life-10||this.battle.nodeManager.world!=0))&&
                !(this.listing.event[a]==377&&userCombatant.life<28)&&
                !(this.listing.event[a]==378&&(userCombatant.life>userCombatant.base.life-10||userManager.deck.numberAbstract(3,[1])<3))&&
                //!(this.listing.event[a]==379&&(this.battle.currency.money[this.player]<100||this.battle.relicManager.total[this.player]<1||this.battle.itemManager.hasEmpty(this.player)))&&
                !(this.listing.event[a]==379&&(this.battle.nodeManager.world!=0||this.battle.currency.money[this.player]<100||this.battle.itemManager.total[this.player]<=1))&&
                !(this.listing.event[a]==380&&(userCombatant.life<12||userManager.deck.cards.filter(card=>card.class==11).length<1))&&
                !(variants.mtg&&(
                    (this.listing.event[a]==23&&effectiveEnergy[3]<2)||
                    (this.listing.event[a]==32&&effectiveEnergy[5]<2)||
                    (this.listing.event[a]==35&&effectiveEnergy[0]<1)||
                    (this.listing.event[a]==57&&effectiveEnergy[2]<2)||
                    (this.listing.event[a]==78&&effectiveEnergy[3]<2)||
                    (this.listing.event[a]==99&&effectiveEnergy[4]<1)||
                    (this.listing.event[a]==102&&effectiveEnergy[3]<1)||
                    (this.listing.event[a]==103&&(effectiveEnergy[1]<1||effectiveEnergy[4]<1))||
                    (this.listing.event[a]==106&&(effectiveEnergy[1]<1||effectiveEnergy[4]<1||effectiveEnergy[5]<1))||
                    (this.listing.event[a]==131&&(effectiveEnergy[2]<1||effectiveEnergy[4]<1))||
                    (this.listing.event[a]==136&&effectiveEnergy[3]<1)||
                    (this.listing.event[a]==204&&effectiveEnergy[5]<2)||
                    (this.listing.event[a]==205&&effectiveEnergy[3]<2)||
                    (this.listing.event[a]==239&&effectiveEnergy[3]<1)||
                    (this.listing.event[a]==247&&effectiveEnergy[3]<1)||
                    (this.listing.event[a]==251&&effectiveEnergy[4]<1)||
                    (this.listing.event[a]==316&&effectiveEnergy[3]<1)||
                    (this.listing.event[a]==349&&(effectiveEnergy[2]<1||effectiveEnergy[4]<1))||
                    (this.listing.event[a]==363&&effectiveEnergy[1]<2)||
                    (this.listing.event[a]==364&&effectiveEnergy[3]<2)||
                    (this.listing.event[a]==365&&(effectiveEnergy[1]<1||effectiveEnergy[4]<1))||
                    (this.listing.event[a]==368&&effectiveEnergy[3]<1)
                ))
            ){
                this.listing.sublist.push(this.listing.event[a])
                if(!this.listing.offer.includes(this.listing.event[a])){
                    this.listing.offer.push(this.listing.event[a])
                }
            }
        }
        //mark split
        if(this.battle.relicManager.hasRelic(697,this.player)){
            this.event=findName('Crossroads',types.event)
        }else if(this.listing.sublist.length==0){
            this.event=findName('The Waste Land',types.event)
        }else{
            let index=floor(random(0,this.listing.sublist.length))
            this.event=this.listing.sublist[index]
            for(let a=0,la=this.listing.event.length;a<la;a++){
                if(this.listing.event[a]==this.event){
                    this.listing.event.splice(a,1)
                    a--
                    la--
                }
            }
            this.listing.complete.push(this.event)
        }
        //current.eventManagers[0].listing.all.filter(a=>!current.eventManagers[0].listing.offer.includes(a))
        //this outputs if any events haven't been offered yet, typically run once world 3 is over
        //[].filter(a=>this.listing.sublist.includes(a)).forEach(a=>print(`event test found: ${a}`))
        //this outputs if any events in the array (currently empty) ARE actually offered
    }
    setup(){
        this.complete=false
        this.id=types.event[this.event].id
        this.name=types.event[this.event].name
        this.pages=[]
        for(let a=0,la=types.event[this.event].pages.length;a<la;a++){
            let base=types.event[this.event].pages[a]
            this.pages.push({desc:base.desc,option:copyArray(base.option),optionDesc:copyArray(base.optionDesc),link:copyArray(base.link)})
        }
        this.page=0
        this.primaryFade=1
        for(let a=0,la=this.pages.length;a<la;a++){
            this.fade.push(0)
        }
        if(this.firstEvent==''){
            this.firstEvent=this.name
        }
        let possible
        let correct
        let solution
        switch(this.id){
            case 30: case 298:
                if(this.battle.relicManager.hasRelic(259,this.player)){
                    for(let a=0,la=this.pages[0].optionDesc.length;a<la;a++){
                        if(this.pages[0].optionDesc[a].length>0){
                            //this.pages[0].optionDesc[a]+=' (Non-Bypassable)'
                            this.pages[0].optionDesc[a]+=' (Halved by 10 Foot Pole)'
                        }
                    }
                }
            break
            case 63:
                correct=floor(random(0,5))
                this.pages[0].option[correct]=types.event[this.listing.complete[0]].name
                this.pages[0].link[correct]=1
                let sublist=copyArray(this.listing.complete)
                let backlist=copyArray(this.listing.event)
                sublist.splice(0,1)
                if(sublist.includes(63)){
                    sublist.splice(sublist.indexOf(63),1)
                }
                for(let a=0,la=5;a<la;a++){
                    if(a!=correct){
                        if(sublist.length>0){
                            let index=floor(random(0,sublist.length))
                            this.pages[0].option[a]=types.event[sublist[index]].name
                            sublist.splice(index,1)
                        }else if(backlist.length>0){
                            let index=floor(random(0,backlist.length))
                            this.pages[0].option[a]=types.event[backlist[index]].name
                            backlist.splice(index,1)
                        }
                    }
                }
            break
            case 70:
                if(variants.mtg){
                    this.pages[0].optionDesc[0]='Replace a Base Mana With 2 Neutral Mana'
                    this.pages[1].optionDesc[0]=''
                }
            break
            case 85:
                possible=[]
                for(let a=1,la=constants.playerNumber+1;a<la;a++){
                    if(!this.battle.player.includes(a)){
                        possible.push(a)
                    }
                }
                this.selection=[]
                this.selected=[]
                for(let a=0,la=3;a<la;a++){
                    let index=floor(random(0,possible.length))
                    this.selection.push(possible[index])
                    this.pages[0].option[a]=types.combatant[possible[index]].name
                    this.pages[0].optionDesc[a]='Lose 25 Currency, Add a Card'
                    this.pages[0].link[a]=1
                    possible.splice(index,1)
                    this.selected.push(0)
                }
            break
            case 88:
                this.selection=this.battle.relicManager.getRandomRelicRarity(this.player,1,[0,1,2,3])[0]
                this.pages[0].optionDesc[0]=`Lose Relic - ${types.relic[this.selection].name}`
                this.pages[0].optionDesc[1]=`Lose Relic - ${types.relic[this.selection].name}`
            break
            case 123:
                this.selection=[]
            break
            case 139: case 260:
                this.selection=this.battle.relicManager.getRandomRelic(this.player,2)
                this.pages[0].optionDesc[0]=`Lose Relic - ${types.relic[this.selection[0]].name}, Gain ${relicSellValue(types.relic[this.selection[0]].rarity)*2} Currency`
                this.pages[0].optionDesc[1]=`Lose Relic - ${types.relic[this.selection[1]].name}, Gain ${relicSellValue(types.relic[this.selection[1]].rarity)*2} Currency`
            break
            case 140: case 206:
                possible=[]
                for(let a=0,la=this.battle.cardManagers[this.player].deck.cards.length;a<la;a++){
                    if(this.battle.cardManagers[this.player].deck.cards[a].rarity==2){
                        possible.push(a)
                    }
                }
                this.selection=possible[floor(random(0,possible.length))]
                this.pages[0].optionDesc[0]=`Remove Card - ${this.battle.cardManagers[this.player].deck.cards[this.selection].name.replace('\n',' ')}, Add a Rare Card`
            break
            case 155:
                possible=[]
                for(let a=1,la=constants.playerNumber+1;a<la;a++){
                    if(!this.battle.player.includes(a)){
                        possible.push(a)
                    }
                }
                let index=floor(random(0,possible.length))
                this.selection=possible[index]
                this.pages[0].desc=this.pages[0].desc.replace('$c',types.combatant[possible[index]].name)
                possible.splice(index,1)
            break
            case 166:
                this.selection=[floor(random(0,3)),0,0]
            break
            case 174:
                possible=[]
                for(let a=0,la=this.battle.cardManagers[this.player].listing.coc[3].length;a<la;a++){
                    if(
                        types.card[this.battle.cardManagers[this.player].listing.coc[3][a]].levels[0].class==1&&
                        types.card[this.battle.cardManagers[this.player].listing.coc[3][a]].levels[0].effect[0]>=5
                    ){
                        possible.push(this.battle.cardManagers[this.player].listing.coc[3][a])
                    }
                }
                solution=possible[floor(random(0,possible.length))]
                correct=floor(random(0,5))
                this.pages[0].link[correct]=1
                this.pages[0].desc=
`You enter a gameshow, seeing a giant flashing screen.
The announcer's voice rings from around you.
"You have the chance to win a reward, if you answer me this...
How much damage does ${types.card[solution].name.replace('\n',' ')} deal?"`
                for(let a=0,la=5;a<la;a++){
                    this.pages[0].option[a]=types.card[solution].levels[0].effect[0]+a-correct
                }
            break
            case 177:
                possible=[]
                for(let a=0,la=this.battle.cardManagers[this.player].listing.coc[3].length;a<la;a++){
                    if(
                        types.card[this.battle.cardManagers[this.player].listing.coc[3][a]].levels[0].class==2&&
                        types.card[this.battle.cardManagers[this.player].listing.coc[3][a]].levels[0].effect[0]>=5
                    ){
                        possible.push(this.battle.cardManagers[this.player].listing.coc[3][a])
                    }
                }
                solution=possible[floor(random(0,possible.length))]
                correct=floor(random(0,5))
                this.pages[0].link[correct]=1
                this.pages[0].desc=
`You find yourself faced with yet another gameshow.
This time, you're asked to answer a single question
for a prize: how much block does ${types.card[solution].name.replace('\n',' ')} give?"`
                for(let a=0,la=5;a<la;a++){
                    this.pages[0].option[a]=types.card[solution].levels[0].effect[0]+a-correct
                }
            break
            case 196:
                this.selection=floor(random(0,this.battle.cardManagers[this.player].deck.cards.length))
                this.pages[0].optionDesc[0]=`Remove ${this.battle.cardManagers[this.player].deck.cards[this.selection].name.replaceAll(`\n`,` `)}`
            break
            case 203:
                this.pages[0].desc=
`You've succeeded in defeating ${types.encounter[this.battle.nodeManager.nodes[2].combat].name}.
The Management citadel has fallen, and Governor Kirt Kodrax
emerges with his hands in the air. Konai has been liberated.
But you know that this is not the end. Soon, the Admiral-Manager
and his fleets will arrive, and you will be the one to meet him.

He will think you are there to talk. He will be wrong.
You are there to kill.`
                this.pages[6].desc=
`As the shadows of the starfleet above you shift slowly in the
sky, you step aboard the shuttle. You take one last look
at the surface of Konai, scarred from years of rebellion.\n`
                let chars=range(1,constants.playerNumber+1)
                this.battle.player.forEach(player=>{
                    if(chars.includes(player)){
                        chars.splice(chars.indexOf(player),1)
                    }
                })
                for(let a=0,la=3;a<la;a++){
                    this.pages[6].desc+=`\n`+[
`Joe behaves abnormally.`,
`George salutes you at attention.`,
`Lira gives you a last hug.`,
`Sakura winks cutely in your direction.`,
//`Certes remains silent as always.`,
`Certes seems excited to see you leave.`,
`Azis looks a little absentminded.`,
`Donakho fidgets with something.`,
`Setsuna bows her head a little.`,
`Airi clearly regrets nothing.`,
//`Edgar twirls a pistol in his hand.`,
`Edgar twirls his pistol in his hand`,
//`Chip is calculating the odds of success.`,
`Chip makes a bet that you will succeed.`,
`Shiru tries to look important.`,
//`DD-610 probably wishes it could show emotion.`,
`DD-610 tries its best to show emotion.`,
`Prehextorica didn't arrive on time.`,
`Vincent offers you a pill. You decline.`,
`Daiyousei flutters her wings in anticipation.`,
`Sanae is praying for your success.`,
`Shinmyoumaru promises you future riches.`,
`Merlin sings softly for you.`,
`Ducopo looks about ready to leave.`,
`Randy is scheming as usual.`,
//`Sagume tries her best not to talk.`,
`Sagume stays silent to not toy with fate.`,
`Fernando tries to cheer you up with a joke.`,
`Decratite is lost in thought.`,
`Dukelis raises his wing in support.`,
`Meri dusts her clothes off.`,
`Menessa adjusts her posture nervously.`,
                    ][chars.splice(floor(random(0,chars.length)),1)]
                }
                this.pages[6].desc+=
`\n\nThe time for hesitation is over.
It's time to finish this.`
            break
            case 204:
                this.pages[0].desc=this.pages[0].desc.replace('%c',types.combatant[this.battle.player[this.player]].identifier[0])
            break
            case 232:
                if(variants.mtg){
                    this.pages[0].optionDesc[0]='Replace a Base Mana With 2 Neutral Mana'
                }
            break
            case 218:
                this.selection=this.battle.relicManager.makeRelicSelection([3])[0]
                this.pages[0].optionDesc[1]=`Lose 120 Currency, Gain a Relic - ${types.relic[this.selection].name}`
            break
            case 230:
                this.selection=4
            break
            case 253:
                possible=[]
                for(let a=1,la=constants.playerNumber+1;a<la;a++){
                    if(!this.battle.player.includes(a)){
                        possible.push(a)
                    }
                }
                this.selection=randin(possible)
                this.pages[0].desc=this.pages[0].desc.replace('$c',types.combatant[this.selection].name)
                this.pages[1].desc=this.pages[1].desc.replace('$c',types.combatant[this.selection].name)
                this.pages[0].optionDesc[1]=this.pages[0].optionDesc[1].replace('$c',types.combatant[this.selection].name)
            break
            case 262:
                this.selection=this.battle.relicManager.getRandomRelicRarity(this.player,1,[0,1,2,3])[0]
                this.pages[0].optionDesc[0]=this.pages[0].optionDesc[0].replaceAll('$r',types.relic[this.selection].name)
            break
            case 264:
                let char=floor(random(1,constants.playerNumber+1))
                //let possible=this.battle.cardManagers[this.player].listing.coc[3].slice()
                possible=this.battle.cardManagers[this.player].listing.card[char][3].slice()
                let right=new card(this.layer,this.battle,this.player,0,0,possible.splice(floor(random(0,possible.length-1)),1)[0],0,0,-1)
                right.nonCalc=true
                right.fade=0
                solution=possible[floor(random(0,possible.length))]
                correct=floor(random(0,5))
                this.pages[1].link[correct]=2
                //this.pages[0].desc=this.pages[0].desc.replace('$d',right.getDesc().replaceAll('\n',', '))
                this.pages[1].desc=this.pages[1].desc.replace('$d',right.getDesc())
                for(let a=0,la=5;a<la;a++){
                    this.pages[1].option[a]=(correct==a?right.name:types.card[possible.splice(floor(random(0,possible.length-1)),1)[0]].name).replaceAll('\n',' ')
                }
            break
            case 267:
                this.selection=[this.battle.relicManager.getRandomRelicRarity(this.player,1,[0])[0],this.battle.relicManager.makeRelicSelection([3])[0]]
                this.pages[0].optionDesc[0]=`Lose Relic - ${types.relic[this.selection[0]].name}, Gain 250 Currency`
                this.pages[0].optionDesc[1]=`Lose Relic - ${types.relic[this.selection[0]].name}, Transform a Card`
                this.pages[0].optionDesc[2]=`Lose Relic - ${types.relic[this.selection[0]].name}, Gain a Relic - ${types.relic[this.selection[1]].name}`
            break
            case 268:
                this.selection=this.battle.itemManager.getRandomItem(this.player)
                this.pages[0].optionDesc[0]=this.pages[0].optionDesc[0].replace('$i',types.item[this.selection].name)
            break
            case 276:
                this.selection=this.battle.itemManager.getRandomItem(this.player)
                this.pages[0].optionDesc[0]=this.pages[0].optionDesc[0].replace('$i',types.item[this.selection].name)
            break
            case 277:
                this.selection=2
            break
            case 289:
                solution=range(1,constants.playerNumber+1).filter(a=>!this.battle.player.includes(a))
                this.selection=solution.splice(floor(random(0,solution.length)),1)[0]
                correct=floor(random(0,5))
                this.pages[1].link[correct]=2
                this.pages[1].desc=this.pages[1].desc.replace('$m',types.combatant[this.selection].moniker)
                for(let a=0,la=5;a<la;a++){
                    this.pages[1].option[a]=(correct==a?types.combatant[this.selection].name:types.combatant[solution.splice(floor(random(0,solution.length)),1)[0]].name).replaceAll('\n',' ')
                }
            break
            case 294:
                this.selection=this.battle.relicManager.makeRelicSelection([3])[0]
                this.pages[0].desc=this.pages[0].desc.replace('%c',types.combatant[this.battle.player[this.player]].identifier[1])
                this.pages[0].optionDesc[2]=`Lose 120 Currency, Gain a Relic - ${types.relic[this.selection].name}`
            break
            case 296:
                this.selection=floor(random(0,this.battle.cardManagers[this.player].remove.cards.length))
                this.pages[0].optionDesc[0]=this.pages[0].optionDesc[0].replace('%d',this.battle.cardManagers[this.player].remove.cards[this.selection].name.replaceAll('\n',' '))
            break
            case 312:
                this.selection=[[],[]]
                for(let a=1,la=constants.playerNumber+1;a<la;a++){
                    if(!this.battle.player.includes(a)){
                        this.selection[0].push(a)
                    }
                }
                for(let a=0,la=3;a<la;a++){
                    this.selection[1].push(this.selection[0].splice(floor(random(0,this.selection[0].length)),1)[0])
                    this.pages[0].option[a]=types.combatant[this.selection[1][a]].name
                    this.pages[0].optionDesc[a]=`Lose 50 Currency, Add a ${types.combatant[this.selection[1][a]].name} Card`
                    this.pages[0].link[a]=1
                }
            break
            case 317:
                possible=range(0,this.battle.cardManagers[this.player].deck.cards.length)
                this.selection=[possible.splice(floor(random(0,possible.length)))[0],possible.splice(floor(random(0,possible.length)))[0]]
                if(this.selection[1]<this.selection[0]){
                    this.selection=[this.selection[1],this.selection[0]]
                }
                this.pages[0].optionDesc[0]=`Remove Card - ${this.battle.cardManagers[this.player].deck.cards[this.selection[0]].name.replace('\n',' ')}`
                this.pages[0].optionDesc[1]=`Remove Card - ${this.battle.cardManagers[this.player].deck.cards[this.selection[1]].name.replace('\n',' ')}`
            break
            case 326:
                possible=range(0,this.battle.cardManagers[this.player].deck.cards.length).filter(a=>this.battle.cardManagers[this.player].deck.cards[a].colorless()&&!this.battle.cardManagers[this.player].deck.cards[a].spec.includes(7))
                this.selection=possible.splice(floor(random(0,possible.length)))[0]
                this.pages[0].optionDesc[1]=`Remove Card - ${this.battle.cardManagers[this.player].deck.cards[this.selection].name.replace('\n',' ')}, Gain 300 Currency`
            break
            case 334:
                this.selection=[]
                for(let a=0,la=2;a<la;a++){
                    if(this.listing.sublist.length==0){
                        this.selection.push(findName('The Waste Land',types.event))
                    }else{
                        this.selection.push(this.listing.sublist.splice(floor(random(0,this.listing.sublist.length)),1)[0])
                    }
                    this.pages[0].optionDesc[a]=`Encounter - ${types.event[this.selection[a]].name}`
                }
            break
            case 346:
                this.selection=[this.battle.relicManager.getRandomRelic(this.player,3)]
                this.selection[1]=this.battle.relicManager.makeRelicSelection(this.selection[0].map(relic=>constrain(types.relic[relic].rarity,0,4)))
                this.pages[0].optionDesc[0]=`Lose Relic - ${types.relic[this.selection[0][0]].name}, Gain a Relic - ${types.relic[this.selection[1][0]].name}`
                this.pages[0].optionDesc[1]=`Lose Relic - ${types.relic[this.selection[0][1]].name}, Gain a Relic - ${types.relic[this.selection[1][1]].name}`
                this.pages[0].optionDesc[2]=`Lose Relic - ${types.relic[this.selection[0][2]].name}, Gain a Relic - ${types.relic[this.selection[1][2]].name}`
            break
            case 359:
                this.selection=floor(random(0,this.battle.cardManagers[this.player].deck.cards.length))
                this.pages[0].optionDesc[2]=`Remove ${this.battle.cardManagers[this.player].deck.cards[this.selection].name.replaceAll(`\n`,` `)}, Heal 10 Health`
            break
            case 360:
                this.selection=this.battle.itemManager.getRandomItem(this.player)
                this.pages[0].optionDesc[1]=this.pages[0].optionDesc[1].replace('$i',types.item[this.selection].name)
            break
            case 361:
                this.selection=[this.battle.relicManager.getRandomRelicRarity(this.player,1,[0,1,2,3])[0],this.battle.relicManager.makeRelicSelection([3])[0]]
                this.pages[0].optionDesc[0]=this.pages[0].optionDesc[0].replaceAll('$r',types.relic[this.selection[0]].name).replaceAll('$n',types.relic[this.selection[1]].name)
                this.pages[0].optionDesc[1]=this.pages[0].optionDesc[1].replaceAll('$n',types.relic[this.selection[1]].name)
            break
            case 379:
                this.selection=this.battle.itemManager.getRandomItem(this.player)
                this.pages[0].optionDesc[2]=this.pages[0].optionDesc[2].replace('$i',types.item[this.selection].name)
            break
        }
    }
    display(){
        if(this.battle.players>1){
            displayPlayerSymbol(this.layer,40+this.player*(this.layer.width-80),60,this.battle.player[this.player],0,1,1)
        }
        this.layer.fill(200,this.primaryFade*0.5)
        this.layer.noStroke()
        if(this.battle.relicManager.hasRelic(103,this.player)){
            this.layer.rect(this.posKey,35,120,40,10)
        }
        this.layer.rect(this.posKey,300,360,480,10)
        this.layer.fill(0,this.primaryFade)
        if(this.battle.relicManager.hasRelic(103,this.player)){
            this.layer.textSize(20)
            this.layer.text('Skip',this.posKey,35)
        }
        this.layer.textSize(this.name.length>=25?24:30)
        this.layer.text(this.name,this.posKey,100)
        for(let a=0,la=this.pages.length;a<la;a++){
            if(this.fade[a]>0&&this.primaryFade>0){
                this.layer.fill(0,this.fade[a]*this.primaryFade)
                this.layer.textSize(10)
                this.layer.text(this.pages[a].desc,this.posKey,200)
                /*this.layer.text(this.pages[a].desc
                    .replace('|0|',types.combatant[this.battle.player[this.player]].identifier[0])
                    .replace('|1|',types.combatant[this.battle.player[this.player]].identifier[1])
                    ,this.posKey,200)*/
                this.layer.textSize(12)
                for(let b=0,lb=this.pages[a].option.length;b<lb;b++){
                    this.layer.text(b>0&&this.battle.relicManager.hasRelic(339,this.player)?'-':this.pages[a].option[b],this.posKey,300+b*50-(this.pages[a].optionDesc[b].length>0?2:0))
                }
                this.layer.textSize(8)
                for(let b=0,lb=this.pages[a].optionDesc.length;b<lb;b++){
                    let show=[
                        b>0&&this.battle.relicManager.hasRelic(339,this.player)?'':this.pages[a].optionDesc[b],
                        b>0&&this.battle.relicManager.hasRelic(617,this.player)?'Lose 20 Health':''
                    ].filter(a=>a.length>0)
                    this.layer.text(show.join(', '),this.posKey,310+b*50)
                }
                this.layer.noFill()
                this.layer.stroke(0,this.fade[a]*this.primaryFade)
                this.layer.strokeWeight(1)
                for(let b=0,lb=this.pages[a].option.length;b<lb;b++){
                    this.layer.rect(this.posKey,300+b*50,220,30,5)
                }
                this.layer.noStroke()
            }
        }
    }
    harm(combatant,amount){
        if(!this.battle.relicManager.hasRelic(259,this.player)){
            combatant.safeDamage(amount*(this.battle.relicManager.hasRelic(743,this.player)?0.5**this.battle.relicManager.active[743][this.player+1]:1))
            this.battle.cardManagers[this.player].trueAllGroupEffectArgs(65,[10568])
        }
    }
    harmBypass(combatant,amount){
        combatant.safeDamage(amount*(this.battle.relicManager.hasRelic(743,this.player)?0.5**this.battle.relicManager.active[743][this.player+1]:1)*(this.battle.relicManager.hasRelic(259,this.player)?0.5:1))
        this.battle.cardManagers[this.player].trueAllGroupEffectArgs(65,[10568])
    }
    harmMax(combatant,amount){
        if(!this.battle.relicManager.hasRelic(259,this.player)){
            combatant.loseMaxHP(amount*(this.battle.relicManager.hasRelic(743,this.player)?0.5**this.battle.relicManager.active[743][this.player+1]:1))
            this.battle.cardManagers[this.player].trueAllGroupEffectArgs(65,[10568])
        }
    }
    selfCall(type,a){
        switch(type){
            case 0:
                let userCombatant=this.battle.combatantManager.combatants[this.battle.combatantManager.getPlayerCombatantIndex(this.player)]
                let tempPage=0
                let cut=false
                if(a>0&&this.battle.relicManager.hasRelic(617,this.player)){
                    this.harm(userCombatant,20)
                }
                switch(this.id){
                    case 1:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,4)
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,0])
                        }
                    break
                    case 2:
                        if(this.page==1&&a==0){
                            this.battle.addCurrency(300,this.player)
                            this.harm(userCombatant,20)
                        }else if(this.page==2&&a==0){
                            userCombatant.heal(userCombatant.base.life)
                        }
                    break
                    case 3:
                        if(this.page==1&&a==0){
                            this.battle.relicManager.loseRandomRelic(this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].randomEffect(0,21,[])
                            this.battle.cardManagers[this.player].randomEffect(0,21,[])
                        }else if(this.page==3&&a==0){
                            this.harm(userCombatant,13)
                        }
                    break
                    case 4:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Mixture A',types.card),0,0)
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Mixture B',types.card),0,0)
                        }else if(this.page==0&&a==2){
                            this.battle.cardManagers[this.player].deck.add(findName('Mixture C',types.card),0,0)
                        }
                    break
                    case 5:
                        //if(this.page==0&&a<3&&floor(random(0,3))==0){
                        if(this.page==0&&a<3&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==1&&a==0){
                            this.battle.addCurrency(200,this.player)
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,30)
                            this.battle.cardManagers[this.player].trueAllGroupEffectArgs(65,[[10572,10762,11612]])
                        }
                    break
                    case 6:
                        if((this.page==0||this.page==1)&&a==0&&floor(random(0,3))==0){
                            tempPage=3-this.pages[this.page].link[a]
                        }else if((this.page==0||this.page==1)&&a==1){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Bar Fight',types.encounter)])
                        }else if(this.page==3&&a==0){
                            this.harm(userCombatant,6)
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Bar Fight',types.encounter)])
                        }
                    break
                    case 7:
                        if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }else if(this.page==2&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Upgrade Random Turn',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Upgrade Random Turn',types.relic)]}]])
                            this.battle.cardManagers[this.player].deck.add(findName('Pain',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 8:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Monkey',types.encounter)])
                        }else if(this.page==1&&a==0){
                            this.battle.relicManager.loseRandomRelic(this.player)
                        }
                    break
                    case 9:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Trenchcoat',types.encounter)])
                        }else if(this.page==0&&a==2&&floor(random(0,3))==0){
                            tempPage=1
                        }else if(this.page==1&&a==0){
                            this.harm(userCombatant,7)
                        }else if(this.page==3&&a==0){
                            this.harm(userCombatant,5)
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Trenchcoat',types.encounter)])
                        }
                    break
                    case 10:
                        if(this.page==1&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Goon',types.encounter)])
                        }
                    break
                    case 11:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[12][this.player].active=true
                            this.battle.overlayManager.overlays[12][this.player].activate()
                        }
                    break
                    case 12:
                        if(this.page<3&&a==0){
                            this.harm(userCombatant,5)
                            if(floor(random(0,4))==0){
                                tempPage=3-this.pages[this.page].link[a]
                            }
                        }else if(this.page==3&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 13:
                        if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.removeAbstract(6,[[6]])
                        }
                    break
                    case 14:
                        if(this.page==1&&a==0){
                            this.battle.addCurrency(75,this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Regret',types.card),0,constants.playerNumber+2)
                            this.battle.addCurrency(175,this.player)
                        }
                    break
                    case 15:
                        if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }
                    break
                    case 16:
                        if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[9][this.player].active=true
                            this.battle.overlayManager.overlays[9][this.player].activate()
                        }
                    break
                    case 17:
                        if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }
                    break
                    case 18:
                        if(this.page==1&&a==0){
                            userCombatant.gainMaxHP(5)
                        }else if(this.page==2&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                            this.battle.relicManager.addRandomRelic(this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Regret',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 19:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,12)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].randomEffect(0,2,[0])
                            this.battle.cardManagers[this.player].randomEffect(0,2,[0])
                        }
                    break
                    case 20:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(35,this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(105,this.player)
                        }else if(this.page==1&&a==0){
                            userCombatant.heal(15)
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }
                    break
                    case 21:
                        if(this.page==0&&a==0){
                            this.battle.addCurrency(300,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Doubt',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 22:
                        if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].allEffect(0,6)
                        }
                    break
                    case 23:
                        if(this.page==0&&a==0){
                            this.harmMax(userCombatant,userCombatant.base.life/4)
                        }else if(this.page==1&&a==0){
                            for(let b=0,lb=5;b<lb;b++){
                                this.battle.cardManagers[this.player].deck.add(findName('Apparition',types.card),0,0)
                            }
                        }
                    break
                    case 24:
                        if(this.page==0&&a<2){
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                            this.battle.loseCurrency(50,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.addCurrency(100,this.player)
                        }
                    break
                    case 25:
                        if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,floor(random(1,3)),0])
                        }else if(this.page==2&&a==0){
                            userCombatant.heal(25)
                        }
                    break
                    case 26:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,18)
                        }else if(this.page==1&&a==0){
                            userCombatant.gainMaxHP(5)
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Decay',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 27:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,2)
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,4)
                        }else if(this.page==3&&a==0){
                            this.harm(userCombatant,8)
                        }else if(this.page==4&&a==0){
                            this.harm(userCombatant,36)
                        }else if(this.page==5&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Duplicate Random Turn',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Duplicate Random Turn',types.relic)]}]])
                        }
                    break
                    case 28:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Slaver',types.encounter)])
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Guilt',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 29:
                        if(this.page==0&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Writhe',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 30:
                        if(this.page==0&&a<2){
                            if(userCombatant.life<=(this.battle.relicManager.hasRelic(259,this.player)?4:8)){
                                tempPage=-this.pages[this.page].link[a]
                            }else{
                                this.harmBypass(userCombatant,8)
                            }
                        }else if(this.page==0&&a==2){
                            if(userCombatant.life<=(this.battle.relicManager.hasRelic(259,this.player)?12:24)){
                                tempPage=-this.pages[this.page].link[a]
                            }else{
                                this.harmBypass(userCombatant,24)
                            }
                        }else if(this.page==1&&a==0){
                            this.battle.addCurrency(45,this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,1])
                        }else if(this.page==3&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 31:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(75,this.player)
                        }else if(this.page==0&&a==1&&floor(random(0,2))==0){
                            tempPage++
                        }else if((this.page==1||this.page==2)&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }else if(this.page==3&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Shame',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 32:
                        if(this.page==0&&a==0){
                            this.harmMax(userCombatant,userCombatant.base.life/4)
                            this.battle.cardManagers[this.player].deck.removeAbstract(7,[[1]])
                        }else if(this.page==1&&a==0){
                            for(let b=0,lb=4;b<lb;b++){
                                this.battle.cardManagers[this.player].deck.add(findName('Bite',types.card),0,0)
                            }
                        }
                    break
                    case 33:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].allEffect(0,4,[])
                        }else if(this.page==0&&a==1){
                            this.battle.addCurrency(999,this.player)
                        }else if(this.page==0&&a==2){
                            userCombatant.gainMaxHP(25)
                        }else if(this.page==1&&a==0){
                            this.battle.relicManager.addRelic(findInternal('No Heal',types.relic),this.player)
                            /*this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('No Heal',types.relic)]}]])*/
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Normality',types.card),0,constants.playerNumber+2)
                            this.battle.cardManagers[this.player].deck.add(findName('Normality',types.card),0,constants.playerNumber+2)
                        }else if(this.page==3&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Doubt',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 34:
                        if(this.page==0&&a==1&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,1])
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,1])
                        }
                    break
                    case 35:
                        if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Madness',types.card),0,0)
                            this.battle.cardManagers[this.player].deck.add(findName('Madness',types.card),0,0)
                            this.harmMax(userCombatant,6)
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Writhe',types.card),0,constants.playerNumber+2)
                        }else if(this.page==3&&a==0){
                            this.harmMax(userCombatant,4)
                        }
                    break
                    case 36:
                        if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].randomEffect(0,21,[])
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,6)
                        }
                    break
                    case 37:
                        if(this.page==0&&a==0){
                            this.battle.addCurrency(50,this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(25,this.player)
                        }else if(this.page==1&&a==0){
                            this.harm(userCombatant,11)
                        }
                    break
                    case 38:
                        if(this.page==1&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Fungal Duck',types.encounter)])
                        }else if(this.page==2&&a==0){
                            userCombatant.heal(25)
                            this.battle.cardManagers[this.player].deck.add(findName('Parasite',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 39:
                        if(this.page==0&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                            this.battle.relicManager.addRandomRelic(this.player)
                            this.battle.relicManager.addRandomRelic(this.player)
                        }else if(this.page==1&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Orb Walker',types.encounter)])
                        }
                    break
                    case 40:
                        if(this.page==0&&a==1&&this.battle.currency.money[this.player]>0){
                            this.battle.loseCurrency(this.battle.currency.money[this.player],this.player)
                        }else if(this.page==1&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Robbery',types.encounter)])
                        }
                    break
                    case 41:
                        if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,0])
                        }else if(this.page==3&&a==0){
                            userCombatant.heal(10)
                        }
                    break
                    case 42:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==1&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                            this.battle.addCurrency(45,this.player)
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,25)
                            this.battle.cardManagers[this.player].trueAllGroupEffectArgs(65,[[10572,10762,11612]])
                        }
                    break
                    case 43:
                        if(this.page==0&&a==0){
                            transition.scene='shop'
                            this.battle.purchaseManager.setup(1)
                        }
                    break
                    case 44:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[17][this.player].active=true
                            this.battle.overlayManager.overlays[17][this.player].activate()
                        }else if(this.page==4&&a==0){
                            userCombatant.heal(5)
                        }else if(this.page==5&&a==0){
                            userCombatant.heal(userCombatant.base.life)
                        }else if(this.page==6&&a==0){
                            userCombatant.heal(userCombatant.base.life)
                            userCombatant.gainMaxHP(10)
                        }else if(this.page==7&&a==0){
                            this.harm(userCombatant,10)
                        }
                    break
                    case 45:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(40,this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(80,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].randomEffect(0,2,[0])
                            this.battle.cardManagers[this.player].randomEffect(0,2,[0])
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }else if(this.page==3&&a==0){
                            this.harm(userCombatant,1)
                        }
                    break
                    case 46:
                        if(this.page==0&&a==0){
                            this.battle.relicManager.loseRandomRelic(this.player)
                            //this.battle.relicManager.addRelic(findInternal('Rarer Rewards',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Rarer Rewards',types.relic)]}]])
                        }
                    break
                    case 47:
                        if(this.page==1&&a==0){
                            this.battle.itemManager.addItem(findName('Starflame Prototype',types.item),this.player)
                        }else if(this.page==2&&a==0){
                            userCombatant.heal(6)
                        }
                    break
                    case 48:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Billy Beatup',types.encounter)])
                        }else if(this.page==0&&a==1&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==1&&a==0){
                            this.battle.addCurrency(125,this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.loseCurrency(125,this.player)
                        }
                    break
                    case 49:
                        if(this.page==0&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('More Currency',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('More Currency',types.relic)]}]])
                        }else if(this.page==3&&a==0){
                            this.harm(userCombatant,30)
                        }else if(this.page==4&&a==0){
                            this.harmMax(userCombatant,5)
                        }else if(this.page==5&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Injury',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 50:
                        if(this.page==1&&a==0){
                            this.battle.itemManager.addItem(findName('Cola',types.item),this.player)
                        }
                    break
                    case 51:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(100,this.player)
                        }else if(this.page==1&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Currency Per Node',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Currency Per Node',types.relic)]}]])
                        }
                    break
                    case 52:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,6)
                        }else if(this.page==3&&a==0){
                            this.harm(userCombatant,3)
                            if(floor(random(0,4))==0){
                                tempPage=2
                            }
                        }else if(this.page==4&&a==0){
                            this.harm(userCombatant,6)
                        }else if(this.page==6&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 53:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,0])
                        }else if(this.page==3&&a==0){
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,0,0,[],[3])
                        }
                    break
                    case 54:
                        if(this.page==1&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Random Fatigue Cost Decrease',types.relic),this.player)
                            //this.battle.relicManager.addRelic(findInternal('Always Move',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Always Move',types.relic)]}]])
                        }else if(this.page==2&&a==0){
                            this.battle.addCurrency(55,this.player)
                        }
                    break
                    case 55:
                        if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,0,0,[],[3])
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,99)
                        }else if(this.page==3&&a==0){
                            this.harm(userCombatant,9)
                        }
                    break
                    case 56:
                        if(this.page>=0&&this.page<=1&&a==1){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Monkey Gangster',types.encounter)])
                        }else if(this.page==1&&a==0){
                            this.battle.loseCurrency(40,this.player)
                        }
                    break
                    case 57:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.cards=[]
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Ouroboros',types.card),0,0)
                            this.battle.cardManagers[this.player].deck.add(findName('Ourostep',types.card),0,0)
                        }
                    break
                    case 58:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[12][this.player].active=true
                            this.battle.overlayManager.overlays[12][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].allEffect(0,7)
                        }
                    break
                    case 59:
                        if(this.page==1&&a==0){
                            for(let a=0,la=2;a<la;a++){
                                this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,0,0,[],[2])
                            }
                        }else if(this.page==2&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 60:
                        if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Glock',types.card),0,0)
                        }else if(this.page==2&&a==0){
                            userCombatant.heal(12)
                        }
                    break
                    case 61:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,6])
                        }
                    break
                    case 62:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Drunk',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(50,this.player)
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==1&&a==0){
                            this.battle.addCurrency(400,this.player)
                        }else if(this.page==3&&a==0){
                            this.harm(userCombatant,6)
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }
                    break
                    case 63:
                        if(this.page==1&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 64:
                        if(this.page>=1&&this.page<=3&&a>=0&&a<=2){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,31,[1,2,-99][this.page-1],[1,2,11][a]])
                        }
                    break
                    case 65:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[88][this.player].active=true
                            this.battle.overlayManager.overlays[88][this.player].activate()
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[52][this.player].active=true
                            this.battle.overlayManager.overlays[52][this.player].activate()
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==2){
                            this.battle.cardManagers[this.player].deck.add(findName('Backfire',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 66:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(50,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.nodeManager.harmBoss+=0.4
                        }
                    break
                    case 67:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(40,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.nodeManager.freeMove[0]+=2
                        }
                    break
                    case 68:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[89][this.player].active=true
                            this.battle.overlayManager.overlays[89][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].randomEffect(0,54)
                        }else if(this.page==0&&a==2){
                            this.battle.overlayManager.overlays[90][this.player].active=true
                            this.battle.overlayManager.overlays[90][this.player].activate()
                        }
                    break
                    case 69:
                        if(this.page==0&&a==1){
                            this.harm(userCombatant,6)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('EMP\nGun',types.card),0,0)
                        }else if(this.page==2&&a==0){
                            for(let a=0,la=3;a<la;a++){
                                this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,1,0,[],[0,0])
                            }
                        }
                    break
                    case 70:
                        if(this.page==0&&a==0){
                            this.battle.loseEnergyBase(this.player)
                        }else if(this.page==1&&a==0&&!variants.mtg){
                            //this.battle.relicManager.addRelic(findInternal('2 Cost Down Per Turn',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('2 Cost Down Per Turn',types.relic)]}]])
                        }
                    break
                    case 71:
                        if(this.page==0&&a==0){
                            this.battle.nodeManager.enterNode(0,10,true)
                        }else if(this.page==0&&a==1){
                            this.battle.nodeManager.enterNode(1,10,true)
                        }else if(this.page==0&&a==2){
                            this.pickEvent()
                            this.setup()
                            cut=true
                        }
                    break
                    case 72:
                        if(this.page==0&&a==0){
                            this.battle.addCurrency(450,this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.loseCurrency(450,this.player)
                        }else if(this.page==2&&a==1){
                            this.battle.loseCurrency(300,this.player)
                        }else if(this.page==2&&a==2){
                            this.battle.cardManagers[this.player].deck.add(findName('Unfortunate',types.card),0,constants.playerNumber+2)
                        }else if(this.page==3&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Lucky\nCharm',types.card),0,0)
                        }
                    break
                    case 73:
                        if(this.page==0&&a==0){
                            transition.scene='shop'
                            this.battle.purchaseManager.setup(2)
                        }
                    break
                    case 74:
                        if(this.page==0&&a==1){
                            this.harm(userCombatant,4)
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,8)
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }else if(this.page==3&&a==0){
                            this.battle.overlayManager.overlays[9][this.player].active=true
                            this.battle.overlayManager.overlays[9][this.player].activate()
                        }
                    break
                    case 75:
                        if(this.page==0&&a==0){
                            userCombatant.heal(20)
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,floor(random(1,3)),0])
                        }else if(this.page==1&&a==0){
                            this.battle.loseCurrency(35,this.player)
                        }else if(this.page==4&&a==0){
                            this.harm(userCombatant,1)
                        }
                    break
                    case 76:
                        if(this.page==0&&a==0){
                            userCombatant.gainMaxHP(16)
                            this.battle.cardManagers[this.player].deck.add(findName('Lunar\nNight',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,8)
                            this.battle.cardManagers[this.player].deck.add(findName('Lunar\nSoil',types.card),0,0)
                            this.battle.cardManagers[this.player].deck.add(findName('Lunar\nSoil',types.card),0,0)
                        }
                    break
                    case 77:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(50,this.player)
                        }else if(this.page==1&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Normal Spectrals',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Normal Spectrals',types.relic)]}]])
                        }
                    break
                    case 78:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,20)
                            this.battle.cardManagers[this.player].deck.removeAbstract(7,[[2]])
                        }else if(this.page==1&&a==0){
                            for(let b=0,lb=3;b<lb;b++){
                                this.battle.cardManagers[this.player].deck.add(findName('Shade',types.card),0,0)
                            }
                        }
                    break
                    case 79:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,26)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Starry\nSky',types.card),0,0)
                        }
                    break
                    case 80:
                        if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[91][this.player].active=true
                            this.battle.overlayManager.overlays[91][this.player].activate()
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[92][this.player].active=true
                            this.battle.overlayManager.overlays[92][this.player].activate()
                        }
                    break
                    case 81:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].randomEffect(0,52,[1])
                            this.battle.cardManagers[this.player].randomEffect(0,52,[1])
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].randomEffect(0,52,[2])
                            this.battle.cardManagers[this.player].randomEffect(0,52,[2])
                        }else if(this.page==1&&a==0){
                            this.battle.addCurrency(25,this.player)
                        }
                    break
                    case 82:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[93][this.player].active=true
                            this.battle.overlayManager.overlays[93][this.player].activate()
                        }
                    break
                    case 83:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[87][this.player].active=true
                            this.battle.overlayManager.overlays[87][this.player].activate()
                        }
                    break
                    case 84:
                        if(this.page==0&&a==0){
                            this.harmMax(userCombatant,14)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(25,this.player)
                        }else if(this.page==1&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Shuffle Miracle',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Shuffle Miracle',types.relic)]}]])
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }
                    break
                    case 85:
                        for(let b=0,lb=3;b<lb;b++){
                            if(this.page==0&&a==b&&this.selected[b]==0){
                                this.battle.loseCurrency(25,this.player)
                                this.selected[b]=1
                                this.pages[0].option[b]='Purchased'
                                this.pages[0].optionDesc[b]=''
                                this.pages[0].link[b]=0
                                this.battle.overlayManager.overlays[3][this.player].active=true
                                this.battle.overlayManager.overlays[3][this.player].activate([0,3,20,this.selection[b]])
                            }
                        }
                    break
                    case 86:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(150,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('11 of\nNothings',types.card),0,0)
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('1 of\nNothings',types.card),0,0)
                        }
                    break
                    case 87:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,15)
                        }else if(this.page==1&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Click to Swap',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            //this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Click to Swap',types.relic)]}]])
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Click to Move',types.relic)]}]])
                        }else if(this.page==2&&a==0){
                            this.battle.addCurrency(120,this.player)
                        }
                    break
                    case 88:
                        if(this.page==0&&(a==0||a==1)){
                            this.battle.relicManager.loseRelic(this.selection,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.addCurrency(325,this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[15][this.player].active=true
                            this.battle.overlayManager.overlays[15][this.player].activate([])
                            this.battle.overlayManager.overlays[15][this.player].args[1]=2
                        }
                    break
                    case 89:
                        if(this.page==0&&a==1){
                            this.harm(userCombatant,10)
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,30)
                        }else if(this.page==1&&a==0){
                            this.battle.relicManager.addSetRelic(0,this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.relicManager.addSetRelic(1,this.player)
                        }else if(this.page==3&&a==0){
                            this.battle.relicManager.addSetRelic(2,this.player)
                        }
                    break
                    case 90:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(125,this.player)
                        }else if(this.page==1&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Turn 10 Turn',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Turn 10 Turn',types.relic)]}]])
                        }else if(this.page==1&&a==1){
                            //this.battle.relicManager.addRelic(findInternal('Turn 5 Buffer',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Turn 5 Buffer',types.relic)]}]])
                        }else if(this.page==1&&a==2){
                            //this.battle.relicManager.addRelic(findInternal('Turn 10 Remove Fatigue',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Turn 10 Remove Fatigue',types.relic)]}]])
                        }
                    break
                    case 91:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,16])
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+5,3])
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+5,3])
                        }
                    break
                    case 92:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.removeAbstract(6,[[6]])
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+2,3])
                            //this.battle.relicManager.addRelic(findInternal('Curse Strength',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Curse Strength',types.relic)]}]])
                        }
                    break
                    case 93:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(60,this.player)
                        }else if(this.page==1&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Random Value',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Random Value',types.relic)]}]])
                        }
                    break
                    case 94:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(200,this.player)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,6])
                        }
                    break
                    case 95:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Duck Hunt',types.encounter)])
                        }
                    break
                    case 96:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Duck\nFluff',types.card),0,constants.playerNumber+2)
                        }else if(this.page==1&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 97:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(65,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Money\nShower',types.card),0,0)
                        }
                    break
                    case 98:
                        if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[43][this.player].active=true
                            this.battle.overlayManager.overlays[43][this.player].activate()
                        }
                    break
                    case 99:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(40,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Titanite',types.card),0,0)
                        }
                    break
                    case 100:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,15)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(33,this.player)
                        }else if((this.page==1||this.page==2)&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,0,32])
                        }else if(this.page==3&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName(`Reimu's\nWrath`,types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 101:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Inchling\nBowl',types.card),0,0)
                        }else if(this.page==0&&a==1){
                            current.addCurrency(25,this.player)
                        }
                    break
                    case 102:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Final\nRest',types.card),0,0)
                        }else if(this.page==0&&a==1){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 103:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Mountain\nEcho',types.card),0,0)
                        }else if(this.page==0&&a==1){
                            userCombatant.heal(7)
                        }
                    break
                    case 104:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Sniper Outpost',types.encounter)])
                        }
                    break
                    case 105:
                        if(this.page==0&&a==0){
                            this.battle.combatantManager.allies[this.player].push(findName('Bowler Duck',types.combatant))
                        }
                    break
                    case 106:
                        if(this.page==0&&a>=0&&a<=1){
                            this.battle.loseCurrency(25,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,0,32])
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Spring-Colored\nPath',types.card),0,0)
                        }
                    break
                    case 107:
                        if((this.page==0||this.page==4)&a==0&&this.battle.currency.money[this.player]>=5){
                            this.battle.loseCurrency(5,this.player)
                            if(floor(random(0,8))!=0){
                                tempPage++
                            }
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }
                    break
                    case 108:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].randomEffect(0,21)
                        }else if(this.page==1&&a==0){
                            this.battle.addCurrency(70,this.player)
                        }
                    break
                    case 109:
                        if(this.page==0&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Glitched Cards',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Glitched Cards',types.relic)]}]])
                            if(floor(random(0,4))!=0){
                                tempPage=1
                            }
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Gamer',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 110:
                        if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Good\nNews',types.card),0,0)
                        }else if(this.page==1&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Bad\nNews',types.card),0,0)
                            this.battle.addCurrency(200,this.player)
                        }else if(this.page==1&&a==2){
                            this.battle.cardManagers[this.player].deck.add(findName('Entertaining\nNews',types.card),0,0)
                        }
                    break
                    case 111:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,27)
                        }else if(this.page==1&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Click to Block',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Click to Block',types.relic)]}]])
                        }
                    break
                    case 112:
                        if(this.page==0&&a==0){
                            transition.scene='shop'
                            this.battle.purchaseManager.setup(3)
                        }
                    break
                    case 113:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(125,this.player)
                            this.battle.overlayManager.overlays[28][this.player].active=true
                            this.battle.overlayManager.overlays[28][this.player].activate()
                        }
                    break
                    case 114:
                        if(this.page==0&&a==1){
                            this.battle.loseCurrency(150,this.player)
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(375,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[15][this.player].active=true
                            this.battle.overlayManager.overlays[15][this.player].activate([])
                            this.battle.overlayManager.overlays[15][this.player].args[1]=2
                        }else if(this.page==3&&a==0){
                            this.battle.overlayManager.overlays[15][this.player].active=true
                            this.battle.overlayManager.overlays[15][this.player].activate([])
                            this.battle.overlayManager.overlays[15][this.player].args[1]=3
                        }
                    break
                    case 115:
                        if(this.page==0&&a==1){
                            this.harm(userCombatant,15)
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,5)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,0,0,[],[3])
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }
                    break
                    case 116:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Canyon',types.encounter)])
                        }
                    break
                    case 117:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Negotiator',types.encounter)])
                        }
                    break
                    case 118:
                        if(this.page==0&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Rest Max HP',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Rest Max HP',types.relic)]}]])
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName(`Ducky's Chocolate Experience (1)`,types.encounter)])
                        }else if(this.page==0&&a==1){
                            //this.battle.relicManager.addRelic(findInternal('Shop Max HP',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Shop Max HP',types.relic)]}]])
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName(`Ducky's Chocolate Experience (2)`,types.encounter)])
                        }
                    break
                    case 119:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Prison Informant',types.encounter)])
                        }
                    break
                    case 120:
                        if(this.page==0&&a==0){
                            this.battle.addCurrency(100,this.player)
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,18)
                        }
                    break
                    case 121:
                        if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.randomEffect(55)
                            this.battle.addCurrency(300,this.player)
                        }else if(this.page==1&&a==0){
                            //this.battle.relicManager.addRelic(findInternal(`Low Health Permanent Strength`,types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`Low Health Permanent Strength`,types.relic)]}]])
                        }
                    break
                    case 122:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(50,this.player)
                            //this.battle.relicManager.addRelic(findInternal(`Basic Heal`,types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`Basic Heal`,types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(50,this.player)
                            userCombatant.heal(userCombatant.base.life)
                        }
                    break
                    case 123:
                        if(this.page==0&&a==0){
                            this.selection=[floor(random(2,5)),floor(random(0,8))]
                            this.pages[1].optionDesc[0]=`Lose ${this.selection[0]} Health${this.battle.relicManager.hasRelic(259,this.player)?` (Halved by 10 Foot Pole)`:``}, ${[
                                `Gain 5 Currency`,
                                `Gain 10 Currency`,
                                `Gain 25 Currency`,
                                `Gain an Item`,
                                `Add a Card`,
                                `Gain a Common Relic`,
                                `Upgrade a Card`,
                                `Get Nothing`
                            ][this.selection[1]]}`
                        }else if((this.page==1||this.page==2||this.page==3)&&a==0){
                            if(userCombatant.life<=0){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.harmBypass(userCombatant,this.selection[0])
                                switch(this.selection[1]){
                                    case 0:
                                        this.battle.addCurrency(5,this.player)
                                    break
                                    case 1:
                                        this.battle.addCurrency(10,this.player)
                                    break
                                    case 2:
                                        this.battle.addCurrency(25,this.player)
                                    break
                                    case 3:
                                        this.battle.itemManager.addRandomItem(this.player)
                                    break
                                    case 4:
                                        this.battle.overlayManager.overlays[3][this.player].active=true
                                        this.battle.overlayManager.overlays[3][this.player].activate([0,floor(random(0,2)),0])
                                    break
                                    case 5:
                                        this.battle.relicManager.addSetRelic(0,this.player)
                                    break
                                    case 6:
                                        this.battle.overlayManager.overlays[5][this.player].active=true
                                        this.battle.overlayManager.overlays[5][this.player].activate()
                                    break
                                }
                                this.selection=[this.selection[0]+floor(random(0,3)),floor(random(0,8))]
                                this.pages[this.page==2?3:2].optionDesc[0]=`Lose ${this.selection[0]} Health, ${[
                                    `Gain 5 Currency`,
                                    `Gain 10 Currency`,
                                    `Gain 25 Currency`,
                                    `Gain an Item`,
                                    `Gain a Card Reward`,
                                    `Gain a Common Relic`,
                                    `Upgrade a Card`,
                                    `Get Nothing`
                                ][this.selection[1]]}`
                            }
                        }
                    break
                    case 124:
                        if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,36,1])
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }
                    break
                    case 125:
                        if(this.page==0&a==0){
                            //this.battle.relicManager.addRelic(findInternal(`6 Card 3 Damage All`,types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`6 Card 3 Damage All`,types.relic)]}]])
                        }else if(this.page==0&a==1){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,0])
                        }else if(this.page==0&a==2){
                            userCombatant.gainMaxHP(5)
                        }
                    break
                    case 126:
                        if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[101][this.player].active=true
                            this.battle.overlayManager.overlays[101][this.player].activate()
                        }
                    break
                    case 127:
                        if(this.page==0&&a==0&&this.battle.currency.money[this.player]>0){
                            this.battle.loseCurrency(this.battle.currency.money[this.player],this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Buy\nSafety',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 128:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(20,this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(25,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.itemManager.addItem(findName('Quality Coffee',types.item),this.player)
                        }else if(this.page==2&&a==0){
                            userCombatant.gainMaxHP(3)
                        }
                    break
                    case 129:
                        if(this.page==0&&a==0){
                            this.harmMax(userCombatant,12)
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Direct\nSunlight',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,8)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Sunny, Glowing\nSunlight',types.card),0,constants.playerNumber+5)
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[104][this.player].active=true
                            this.battle.overlayManager.overlays[104][this.player].activate([])
                            this.battle.overlayManager.overlays[104][this.player].args[1]=2
                        }else if(this.page==3&&a==0){
                            this.battle.overlayManager.overlays[103][this.player].active=true
                            this.battle.overlayManager.overlays[103][this.player].activate([])
                            this.battle.overlayManager.overlays[103][this.player].args[1]=2
                        }
                    break
                    case 130:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,2)
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,4)
                        }else if(this.page==3&&a==0){
                            this.harm(userCombatant,8)
                        }else if(this.page==4&&a==0){
                            this.harm(userCombatant,18)
                        }else if(this.page==5&&a==0){
                            //this.battle.relicManager.addRelic(findInternal(variants.mtg?'Click For Mana':'Click For Energy',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(variants.mtg?'Click For Mana':'Click For Energy',types.relic)]}]])
                        }
                    break
                    case 131:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Maelstrom',types.card),0,0)
                            this.harm(userCombatant,15)
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,2,0,[],[3])
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,2,0,[],[3])
                            this.battle.overlayManager.overlays[15][this.player].active=true
                            this.battle.overlayManager.overlays[15][this.player].activate([0,3,1])
                            this.battle.overlayManager.overlays[15][this.player].args[1]=2
                        }
                    break
                    case 132:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(25,this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(100,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Paper\nBall',types.card),0,0)
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Deluxe\nPaper Ball',types.card),0,0)
                        }
                    break
                    case 133:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(25,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[105][this.player].active=true
                            this.battle.overlayManager.overlays[105][this.player].activate()
                        }
                    break
                    case 134:
                        if(this.page==0&&a==0){
                            this.battle.addCurrency(200,this.player)
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Traitor Event',types.encounter)])
                        }
                    break
                    case 135:
                        if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[102][this.player].active=true
                            this.battle.overlayManager.overlays[102][this.player].activate()
                        }
                    break
                    case 136:
                        if(this.page==0&&a==0){
                            tempPage=floor(random(0,4))
                        }else if(this.page==1&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('First Enemy Mortal',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`First Enemy Mortal`,types.relic)]}]])
                        }else if(this.page==2&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('First Enemy Remove Block',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`First Enemy Remove Block`,types.relic)]}]])
                        }else if(this.page==3&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Temptation of\nthe Next World',types.card),0,0)
                        }else if(this.page==4&&a==0){
                            this.harm(userCombatant,5)
                        }
                    break
                    case 137:
                        if(
                            this.page==0&&a==0&&floor(random(0,2))==0||
                            this.page==0&&a==1&&floor(random(0,4))!=0
                        ){
                            tempPage=1
                        }else if(this.page==0&&a==2||this.page==2&&a==0){
                            this.harm(userCombatant,10)
                        }else if((this.page==1||this.page==3||this.page==5)&&a==0){
                            this.battle.addCurrency(150,this.player)
                        }
                    break
                    case 138:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[131][this.player].active=true
                            this.battle.overlayManager.overlays[131][this.player].activate()
                            this.battle.overlayManager.overlays[131][this.player].args[1]=2
                        }
                    break
                    case 139:
                        if(this.page==0&&(a==0||a==1)){
                            this.battle.relicManager.loseRelic(this.selection[a],this.player)
                            this.battle.addCurrency(relicSellValue(types.relic[this.selection[a]].rarity)*2,this.player)
                        }
                    break
                    case 140:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.remove(this.selection)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,0])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(150,this.player)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,0])
                        }
                    break
                    case 141:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(50,this.player)
                        }else if(this.page==0&&a==1&&floor(random(0,4))==0){
                            tempPage=1
                        }else if(this.page==3&&a==0){
                            this.battle.loseCurrency(200,this.player)
                        }
                    break
                    case 142:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Gangster Machinegunner Informant',types.encounter)])
                        }
                    break
                    case 143:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Walker Driver Informant',types.encounter)])
                        }
                    break
                    case 144:
                        if(this.page==0&&a==1){
                            this.harm(userCombatant,4)
                        }else if(this.page==1&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Armored Biker',types.encounter)])
                        }
                    break
                    case 145:
                        if(this.page==1&&a==0){
                            this.battle.addCurrency(100,this.player)
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Prison Guard Gunner',types.encounter)])
                        }
                    break
                    case 146:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Shield Prison Guard',types.encounter)])
                            this.battle.cardManagers.forEach(manager=>manager.hand.add(findName('Handcuffed',types.card),0,constants.playerNumber+1))
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(50,this.player)
                        }
                    break
                    case 147:
                        if(this.page==0&&a==1&&floor(random(0,4))==0){
                            tempPage++
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,11)
                        }else if(this.page==3&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 148:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(100,this.player)
                        }else if(this.page==0&&a==1){
                            for(let a=0,la=3;a<la;a++){
                                this.battle.cardManagers[this.player].randomEffect(0,21,[])
                            }
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(20,this.player)
                            this.harm(userCombatant,10)
                        }
                    break
                    case 149:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(250,this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(100,this.player)
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,20)
                        }else if(this.page==3&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('B-B-Busted',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 150:
                        if(this.page==0&&(a>=0&&a<=2)){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,[14,15,25][a]])
                        }
                    break
                    case 151:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[132][this.player].active=true
                            this.battle.overlayManager.overlays[132][this.player].activate([0])
                        }
                    break
                    case 152:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,46,3])
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,46,12])
                        }
                    break
                    case 153:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,33)
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,13)
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[136][this.player].active=true
                            this.battle.overlayManager.overlays[136][this.player].activate()
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[99][this.player].active=true
                            this.battle.overlayManager.overlays[99][this.player].activate()
                        }
                    break
                    case 154:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(40,this.player)
                            this.battle.itemManager.addItemSlots(1,this.player)
                        }else if(this.page==0&&a==1){
                            for(let b=0,lb=this.battle.itemManager.items[this.player].length;b<lb;b++){
                                this.battle.itemManager.addRandomItem(this.player)
                            }
                        }
                    break
                    case 155:
                        if(this.page==0&&a>=0&&a<=2){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,47,this.selection,a+1])
                        }
                    break
                    case 156:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[137][this.player].active=true
                            this.battle.overlayManager.overlays[137][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[138][this.player].active=true
                            this.battle.overlayManager.overlays[138][this.player].activate()
                        }
                    break
                    case 158:
                        if(this.page==0&&a==0){
                            this.harmMax(userCombatant,12)
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Starry\nGlare',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,8)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Star, Showering\nStarlight',types.card),0,constants.playerNumber+5)
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[119][this.player].active=true
                            this.battle.overlayManager.overlays[119][this.player].activate([])
                            this.battle.overlayManager.overlays[119][this.player].args[1]=3
                        }else if(this.page==3&&a==0){
                            this.battle.overlayManager.overlays[9][this.player].active=true
                            this.battle.overlayManager.overlays[9][this.player].activate([])
                        }
                    break
                    case 159:
                        if(this.page==0&&a==0){
                            this.battle.nodeManager.enterNode(3,10,true)
                        }else if(this.page==0&&a==1){
                            this.battle.nodeManager.enterNode(4,10,true)
                        }else if(this.page==0&&a==2){
                            this.pickEvent()
                            this.setup()
                            cut=true
                        }
                    break
                    case 160:
                        if((this.page==0||this.page==2)&a==0){
                            this.harm(userCombatant,5)
                            if(floor(random(0,4))!=0){
                                tempPage++
                            }
                        }else if(this.page==1&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 161:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==1&&a==0){
                            this.battle.addCurrency(500,this.player)
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,10)
                            this.battle.cardManagers[this.player].trueAllGroupEffectArgs(65,[[10572,10762,11612]])
                        }else if(this.page==3&&a==0){
                            this.battle.addCurrency(100,this.player)
                        }else if(this.page==4&&a==0){
                            this.battle.addCurrency(500,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Guilt',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 162:
                        if(this.page==1&&a==0){
                            this.battle.addCurrency(100,this.player)
                        }else if(this.page==2&&a==0){
                            this.harmMax(userCombatant,5)
                        }else if(this.page==2&&a==1){
                            this.harmMax(userCombatant,1)
                        }else if(this.page==3&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('3 Turn Temporary Strength',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`3 Turn Temporary Strength`,types.relic)]}]])
                        }
                    break
                    case 163:
                        if(this.page==0&&(a==0||a==1)){
                            this.battle.loseCurrency(25,this.player)
                        }else if(this.page==0&&a==2){
                            this.battle.addCurrency(25,this.player)
                        }else if(this.page==1&&a==0){
                            userCombatant.heal(15)
                        }else if(this.page==2&&a==0){
                            userCombatant.gainMaxHP(4)
                        }
                    break
                    case 164:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[148][this.player].active=true
                            this.battle.overlayManager.overlays[148][this.player].activate([])
                        }
                    break
                    case 165:
                        if((this.page==0||this.page==2)&&a==0){
                            this.battle.overlayManager.overlays[149][this.player].active=true
                            this.battle.overlayManager.overlays[149][this.player].activate([])
                        }
                    break
                    case 166:
                        if(this.page==0&&a>=0&&a<=2){
                            this.selection[1]=a
                            let options=[]
                            for(let b=0,lb=3;b<lb;b++){
                                if(a!=b&&this.selection[0]!=b){
                                    options.push(b)
                                }
                            }
                            this.selection[2]=options[floor(random(0,options.length))]
                            this.pages[1].desc=`Standing in front of Door ${a+1}, Monty Hall then walks
over to Door ${this.selection[2]+1} and opens it, revealing no money behind it.
He asks if you'd like to switch to Door ${4-this.selection[1]-this.selection[2]} or stay with Door ${a+1}.`
                        }else if(this.page==1&&a==0){
                            tempPage=3-this.selection[1]-this.selection[2]==this.selection[0]?2:3
                        }else if(this.page==1&&a==1){
                            tempPage=this.selection[1]==this.selection[0]?2:3
                        }else if(this.page==2&&a==0){
                            this.battle.addCurrency(300,this.player)
                        }
                    break
                    case 167:
                        if(this.page==0&&a==0){
                            this.harmMax(userCombatant,12)
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Moon\nStillness',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,8)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Luna, Silent\nMoonlight',types.card),0,0)
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[15][this.player].active=true
                            this.battle.overlayManager.overlays[15][this.player].activate([])
                            this.battle.overlayManager.overlays[15][this.player].args[1]=3
                        }else if(this.page==3&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate([])
                        }
                    break
                    case 168:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[151][this.player].active=true
                            this.battle.overlayManager.overlays[151][this.player].activate([])
                        }
                    break
                    case 169:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(40,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Anatase',types.card),0,0)
                        }
                    break
                    case 170:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(300,this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Disenfranchised',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 171:
                        if(this.page==0&&a==0){
                            userCombatant.heal(userCombatant.base.life)
                            this.battle.addCurrency(200,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Sickly',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            this.battle.addCurrency(50,this.player)
                        }
                    break
                    case 172:
                        if(this.page==0&&(a==0||a==1)){
                            this.battle.loseCurrency(50,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Ferrero',types.card),0,0)
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Lindt',types.card),0,0)
                        }
                    break
                    case 173:
                        if(this.page==1&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Turn 3 Free Card',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`Turn 3 Free Card`,types.relic)]}]])
                        }else if(this.page==2&&a==0){
                            this.battle.addCurrency(200,this.player)
                            userCombatant.heal(10)
                        }
                    break
                    case 174:
                        if(this.page==1&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 175:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(50,this.player)
                            this.battle.overlayManager.overlays[174][this.player].active=true
                            this.battle.overlayManager.overlays[174][this.player].activate([])
                        }
                    break
                    case 176:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Call\nDuckteam',types.card),0,0)
                        }
                    break
                    case 177:
                        if(this.page==1&&a==0){
                            this.battle.addCurrency(400,this.player)
                        }
                    break
                    case 178:
                        if(this.page==0&&a==0&&floor(random(0,10))!=0){
                            tempPage++
                        }else if(this.page==1&&a==0){
                            this.battle.loseCurrency(50,this.player)
                            if(floor(random(0,5))<=2){
                                tempPage++
                            }
                        }else if(this.page==1&&a==1){
                            this.battle.loseCurrency(150,this.player)
                            if(floor(random(0,5))==0){
                                tempPage++
                            }
                        }else if(this.page==2&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }else if(this.page==3&&a==0){
                            this.harm(userCombatant,10)
                        }
                    break
                    case 179:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(50,this.player)
                            userCombatant.heal(userCombatant.base.life)
                        }else if(this.page==0&&a==1){
                            this.battle.itemManager.addItem(findName('Rice',types.item),this.player)
                        }
                    break
                    case 180:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(1,this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.addCurrency(200,this.player)
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==3&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Spoilage',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 181:
                        if(this.page==1&&a==0||this.page==2&&a==0||this.page==3&&a==0){
                            this.harmMax(userCombatant,12)
                        }else if(this.page==1&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Direct\nSunlight',types.card),0,constants.playerNumber+2)
                        }else if(this.page==2&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Moon\nStillness',types.card),0,constants.playerNumber+2)
                        }else if(this.page==3&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Starry\nGlare',types.card),0,constants.playerNumber+2)
                        }else if(this.page==1&&a==2||this.page==2&&a==2||this.page==3&&a==2){
                            this.harm(userCombatant,8)
                        }else if(this.page==4&&a==0){
                            //this.battle.cardManagers[this.player].deck.add(findName('Sunny, Glowing\nSunlight',types.card),0,constants.playerNumber+5)
                            this.battle.cardManagers[this.player].deck.add(findName('Sunny, Glowing\nSunlight',types.card),0,0)
                        }else if(this.page==7&&a==0){
                            //this.battle.cardManagers[this.player].deck.add(findName('Luna, Silent\nMoonlight',types.card),0,constants.playerNumber+5)
                            this.battle.cardManagers[this.player].deck.add(findName('Luna, Silent\nMoonlight',types.card),0,0)
                        }else if(this.page==10&&a==0){
                            //this.battle.cardManagers[this.player].deck.add(findName('Star, Showering\nStarlight',types.card),0,constants.playerNumber+5)
                            this.battle.cardManagers[this.player].deck.add(findName('Star, Showering\nStarlight',types.card),0,0)
                        }else if(this.page==5&&a==0){
                            this.battle.overlayManager.overlays[104][this.player].active=true
                            this.battle.overlayManager.overlays[104][this.player].activate([])
                            this.battle.overlayManager.overlays[104][this.player].args[1]=2
                        }else if(this.page==6&&a==0){
                            this.battle.overlayManager.overlays[103][this.player].active=true
                            this.battle.overlayManager.overlays[103][this.player].activate([])
                            this.battle.overlayManager.overlays[103][this.player].args[1]=2
                        }else if(this.page==8&&a==0){
                            this.battle.overlayManager.overlays[15][this.player].active=true
                            this.battle.overlayManager.overlays[15][this.player].activate([])
                            this.battle.overlayManager.overlays[15][this.player].args[1]=3
                        }else if(this.page==9&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate([])
                        }else if(this.page==11&&a==0){
                            this.battle.overlayManager.overlays[119][this.player].active=true
                            this.battle.overlayManager.overlays[119][this.player].activate([])
                            this.battle.overlayManager.overlays[119][this.player].args[1]=3
                        }else if(this.page==12&&a==0){
                            this.battle.overlayManager.overlays[9][this.player].active=true
                            this.battle.overlayManager.overlays[9][this.player].activate([])
                        }
                    break
                    case 182:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==1&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Minor\nInjury',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 183:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==1&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Lost Management Officer',types.encounter)])
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }else if(this.page==2&&a==1){
                            this.battle.addCurrency(125,this.player)
                        }else if(this.page==2&&a==2){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,12])
                        }
                    break
                    case 184:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(150,this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(75,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.nodeManager.revealAll([0,1])
                        }else if(this.page==2&&a==0){
                            this.battle.nodeManager.revealAll([5])
                        }
                    break
                    case 185:
                        if(this.page==1&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Innate Card',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`Innate Card`,types.relic)]}]])
                        }else if(this.page==2&&a==0){
                            this.battle.combatantManager.finalBossSwitch+=250
                        }else if(this.page==3&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Iku, Sky\nEnvoy',types.card),0,constants.playerNumber+5)
                        }
                    break
                    case 186:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(50,this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,1])
                        }
                    break
                    case 187:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(100,this.player)
                        }else if(this.page==1&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Currency Per Node',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`Currency Per Node`,types.relic)]}]])
                            //this.listing.event.push(findName('Great Recession',types.event))
                        }
                    break
                    case 188:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(this.battle.currency.money[this.player],this.player)
                            if(this.battle.relicManager.hasRelic(findInternal('Currency Per Node',types.relic),this.player)){
                                this.battle.relicManager.loseRelic(findInternal('Currency Per Node',types.relic),this.player)
                            }
                        }
                    break
                    case 189:
                        if((this.page==1||this.page==10)&&a==0){
                            if(userCombatant.life<=5){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.harm(userCombatant,5)
                                if(floor(random(0,2))==0){
                                    tempPage+=9-this.pages[this.page].link[a]
                                }
                            }
                        }else if((this.page==1||this.page==10)&&a==1){
                            if(this.battle.currency.money[this.player]<40){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.battle.loseCurrency(40,this.player)
                                if(floor(random(0,2))==0){
                                    tempPage+=9-this.pages[this.page].link[a]
                                }
                            }
                        }else if((this.page==1||this.page==10)&&a==2){
                            this.battle.cardManagers[this.player].randomEffect(0,21,[])
                            if(floor(random(0,2))==0){
                                tempPage+=9-this.pages[this.page].link[a]
                            }
                        }else if(this.page==4&&a==0){
                            if(userCombatant.life<=5){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.harm(userCombatant,5)
                                if(floor(random(0,3))==0){
                                    tempPage+=2
                                }else if(floor(random(0,2))==0){
                                    tempPage++
                                }
                            }
                        }else if(this.page==4&&a==1){
                            if(this.battle.currency.money[this.player]<40){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.battle.loseCurrency(40,this.player)
                                if(floor(random(0,3))==0){
                                    tempPage+=2
                                }else if(floor(random(0,2))==0){
                                    tempPage++
                                }
                            }
                        }else if(this.page==4&&a==2){
                            this.battle.cardManagers[this.player].randomEffect(0,21,[])
                            if(floor(random(0,3))==0){
                                tempPage+=2
                            }else if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==6&&a==0){
                            this.battle.relicManager.addSetRelic(2,this.player)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,0])
                        }
                    break
                    case 190:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(150,this.player)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,12])
                        }else if((this.page==1||this.page==10)&&a==0){
                            if(userCombatant.life<=5){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.harm(userCombatant,5)
                                if(floor(random(0,2))==0){
                                    tempPage+=9-this.pages[this.page].link[a]
                                }
                            }
                        }else if((this.page==1||this.page==10)&&a==1){
                            if(this.battle.currency.money[this.player]<40){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.battle.loseCurrency(40,this.player)
                                if(floor(random(0,2))==0){
                                    tempPage+=9-this.pages[this.page].link[a]
                                }
                            }
                        }else if((this.page==1||this.page==10)&&a==2){
                            this.battle.cardManagers[this.player].randomEffect(0,21,[])
                            if(floor(random(0,2))==0){
                                tempPage+=9-this.pages[this.page].link[a]
                            }
                        }else if(this.page==4&&a==0){
                            if(userCombatant.life<=5){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.harm(userCombatant,5)
                                if(floor(random(0,3))==0){
                                    tempPage+=2
                                }else if(floor(random(0,2))==0){
                                    tempPage++
                                }
                            }
                        }else if(this.page==4&&a==1){
                            if(this.battle.currency.money[this.player]<40){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.battle.loseCurrency(40,this.player)
                                if(floor(random(0,3))==0){
                                    tempPage+=2
                                }else if(floor(random(0,2))==0){
                                    tempPage++
                                }
                            }
                        }else if(this.page==4&&a==2){
                            this.battle.cardManagers[this.player].randomEffect(0,21,[])
                            if(floor(random(0,3))==0){
                                tempPage+=2
                            }else if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==6&&a==0){
                            this.battle.relicManager.addSetRelic(2,this.player)
                            this.battle.overlayManager.overlays[25][a].active=true
                            this.battle.overlayManager.overlays[25][a].activate([0,[
                                {type:1,value:[0,2,0]},
                                {type:1,value:[0,2,12]},
                            ]])
                        }else if((this.page==12||this.page==14)&&a==0){
                            if(userCombatant.life<=10){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.harm(userCombatant,10)
                                if(floor(random(0,2))==0){
                                    tempPage+=12
                                }
                            }
                        }else if((this.page==12||this.page==14)&&a==1){
                            if(this.battle.currency.money[this.player]<80){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.battle.loseCurrency(80,this.player)
                                if(floor(random(0,2))==0){
                                    tempPage+=12
                                }
                            }
                        }else if((this.page==12||this.page==14)&&a==2){
                            this.battle.cardManagers[this.player].deck.add(findName('Blind\nAggression',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 191:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(25,this.player)
                        }else if(this.page==0&&(a==1||a==2)){
                            this.battle.loseCurrency(50,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Paper\nBall',types.card),0,0)
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Ferrero',types.card),0,0)
                        }else if(this.page==3&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Lindt',types.card),0,0)
                        }
                    break
                    case 192:
                        if(this.page==0&&a==0){
                            userCombatant.gainMaxHP(16)
                            this.battle.cardManagers[this.player].deck.add(findName('Multitudes',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,8)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,15])
                        }
                    break
                    case 193:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,constants.playerNumber+1,58])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(50,this.player)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,0])
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(250,this.player)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,0])
                        }
                    break
                    case 194:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[184][this.player].active=true
                            this.battle.overlayManager.overlays[184][this.player].activate([])
                        }
                    break
                    case 195:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Call\nDucksquad',types.card),0,0)
                        }
                    break
                    case 196:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.remove(this.selection)
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,6)
                            this.selection=floor(random(0,this.battle.cardManagers[this.player].deck.cards.length))
                            this.pages[0].optionDesc[0]=`Remove ${this.battle.cardManagers[this.player].deck.cards[this.selection].name.replaceAll(`\n`,` `)}`
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,3)
                        }
                    break
                    case 197:
                        if(this.page==0&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('World 3 Heal',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('World 3 Heal',types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            userCombatant.heal(userCombatant.base.life)
                            this.battle.cardManagers[this.player].deck.add(findName('Overweight',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 198:
                        if(this.page==1&&a==0){
                            //this.battle.relicManager.addRelic(findInternal('Double Add',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Double Add',types.relic)]}]])
                        }else if(this.page==1&&a==1){
                            //this.battle.relicManager.addRelic(findInternal('Card Service Duplicate',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Card Service Duplicate',types.relic)]}]])
                        }else if(this.page==1&&a==2){
                            //this.battle.relicManager.addRelic(findInternal('First Duplicate',types.relic),this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('First Duplicate',types.relic)]}]])
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,10)
                        }
                    break
                    case 199:
                        if(this.page==0&&a==0){
                            userCombatant.heal(30)
                            this.battle.cardManagers[this.player].deck.add(findName('Sleep\nLoss',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Big Bush Thing',types.encounter)])
                        }
                    break
                    case 200:
                        if(this.page==1&&a==0){
                            userCombatant.gainMaxHP(5)
                            this.battle.itemManager.loseAll(this.player)
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,1)
                            this.battle.cardManagers[this.player].deck.randomEffect(2,[1])
                        }
                    break
                    case 201:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,0,62,1])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(50,this.player)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,0])
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(250,this.player)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,0])
                        }
                    break
                    case 202:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Duck\nFluff',types.card),0,constants.playerNumber+2)
                        }else if(this.page==1&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }else if(this.page==2&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Fat Duck',types.encounter)])
                        }
                    break
                    case 203:
                        if(this.page==1&&a==0){
                            userCombatant.gainMaxHP(10)
                        }else if(this.page==1&&a==1){
                            this.battle.overlayManager.overlays[28][this.player].active=true
                            this.battle.overlayManager.overlays[28][this.player].activate()
                        }else if(this.page==1&&a==2){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }else if(this.page==1&&a==3){
                            this.battle.overlayManager.overlays[12][this.player].active=true
                            this.battle.overlayManager.overlays[12][this.player].activate()
                        }else if(this.page==1&&a==4){
                            game.diff=25
                            transition.trigger=true
                            transition.scene='victory'
                            this.battle.setupStats()
                            for(let a=0,la=this.battle.players;a<la;a++){
                                if(!this.battle.collectionManager.won[this.battle.player[a]]<game.diff){
                                    this.battle.collectionManager.won[this.battle.player[a]]=game.diff
                                    this.battle.collectionManager.saveWon()
                                }
                            }
                        }
                    break
                    case 204:
                        if(this.page==0&&a==0){
                            this.harmMax(userCombatant,userCombatant.base.life/4)
                            this.battle.cardManagers[this.player].deck.removeAbstract(7,[[1]])
                            /*for(let b=0,lb=4;b<lb;b++){
                                this.battle.cardManagers[this.player].deck.add(findName('Bite',types.card),0,0)
                            }*/
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[93][this.player].active=true
                            this.battle.overlayManager.overlays[93][this.player].activate()
                        }else if(this.page==1&&a==0){
                            for(let b=0,lb=4;b<lb;b++){
                                this.battle.cardManagers[this.player].deck.add(findName('Bite',types.card),0,0)
                            }
                        }
                    break
                    case 205:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,20)
                            this.battle.cardManagers[this.player].deck.removeAbstract(7,[[2]])
                            /*for(let b=0,lb=3;b<lb;b++){
                                this.battle.cardManagers[this.player].deck.add(findName('Shade',types.card),0,0)
                            }*/
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[200][this.player].active=true
                            this.battle.overlayManager.overlays[200][this.player].activate()
                        }else if(this.page==1&&a==0){
                            //for(let b=0,lb=3;b<lb;b++){
                            for(let b=0,lb=4;b<lb;b++){
                                this.battle.cardManagers[this.player].deck.add(findName('Shade',types.card),0,0)
                            }
                        }
                    break
                    case 206:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.remove(this.selection)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,0])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(150,this.player)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,0])
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(300,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Black\nLotus',types.card),0,0)
                        }
                    break
                    case 207:
                        if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,floor(random(1,3)),0])
                        }else if(this.page==1&&a==1){
                            this.battle.itemManager.addItem(findName('Grimoire Page',types.item),this.player)
                        }else if(this.page==4&&a==0){
                            userCombatant.heal(25)
                        }
                    break
                    case 208:
                        let go=false
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(125,this.player)
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,4)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,0])
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Turn 10 Turn',types.relic)]}]])
                            go=true
                        }else if(this.page==1&&a==1){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Turn 5 Buffer',types.relic)]}]])
                            go=true
                        }else if(this.page==1&&a==2){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Turn 10 Remove Fatigue',types.relic)]}]])
                            go=true
                        }else if(this.page==4&&a==0){
                            this.battle.addCurrency(500,this.player)
                            this.battle.relicManager.loseRelic(this.selection,this.player)
                        }
                        if(go){
                            let books=[]
                            if(this.battle.relicManager.hasRelic(493,this.player)){
                                books.push(0)
                            }
                            if(this.battle.relicManager.hasRelic(614,this.player)){
                                books.push(1)
                            }
                            if(this.battle.relicManager.hasRelic(633,this.player)){
                                books.push(2)
                            }
                            if(books.length>0){
                                tempPage=5
                                this.selection=[493,614,633][randin(books)]
                                this.pages[4].optionDesc[0]=`Gain 500 Currency, Lose Relic - ${types.relic[this.selection].name}`
                            }
                        }
                    break
                    case 210:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage+=2
                        }else if(this.page==1&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Goon',types.encounter)])
                        }else if(this.page==3&&a==0){
                            this.battle.overlayManager.overlays[9][this.player].active=true
                            this.battle.overlayManager.overlays[9][this.player].activate()
                        }
                    break
                    case 211:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,15)
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Click to Swap',types.relic)]}]])
                        }else if(this.page==2&&a==0){
                            this.battle.addCurrency(120,this.player)
                        }else if(this.page==2&&a==1){
                            this.battle.nodeManager.harmBoss+=0.4
                        }
                    break
                    case 212:
                        if(this.page==0&&a==0&&!variants.mtg){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Energy Down/2 Cost Down Per Turn',types.relic)]}]])
                        }
                    break
                    case 213:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(1000,this.player)
                            this.battle.overlayManager.overlays[15][this.player].active=true
                            this.battle.overlayManager.overlays[15][this.player].activate([])
                            this.battle.overlayManager.overlays[15][this.player].args[1]=3
                        }else if(this.page==0&&a==1){
                            for(let a=0,la=3;a<la;a++){
                                this.battle.cardManagers[this.player].randomEffect(0,21,[])
                            }
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(50,this.player)
                            this.harm(userCombatant,5)
                        }
                    break
                    case 214:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(100,this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`Currency Per Node`,types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Money\nShower',types.card),0,0)
                        }
                    break
                    case 215:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(40,this.player)
                            this.battle.itemManager.addItemSlots(1,this.player)
                        }else if(this.page==0&&a==1){
                            for(let b=0,lb=this.battle.itemManager.items[this.player].length;b<lb;b++){
                                this.battle.itemManager.addRandomItem(this.player)
                            }
                        }else if(this.page==0&&a==2){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Empty Items',types.relic)]}]])
                            this.battle.cardManagers[this.player].deck.add(findName('Lethargy',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 216:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[43][this.player].active=true
                            this.battle.overlayManager.overlays[43][this.player].activate()
                        }else if(this.page==0&&a==1){
                            transition.scene='shop'
                            this.battle.purchaseManager.setup(2)
                        }
                    break
                    case 217:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(30,this.player)
                            userCombatant.heal(15)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(180,this.player)
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }
                    break
                    case 218:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(80,this.player)
                            this.battle.cardManagers[this.player].randomEffect(0,2,[0])
                            this.battle.cardManagers[this.player].randomEffect(0,2,[0])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(120,this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[this.selection]}]])
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,1)
                        }
                    break
                    case 219:
                        if(this.page==0&&a==0){
                            userCombatant.gainMaxHP(5)
                        }else if(this.page==0&&a==1){
                            for(let a=0,la=3;a<la;a++){
                                this.battle.relicManager.addRandomRelic(this.player)
                            }
                            this.battle.cardManagers[this.player].deck.add(findName('Regret',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 220:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==0&&a==1&&floor(random(0,2))==0){
                            tempPage+=2
                        }else if(this.page==1&&a==0){
                            this.battle.addCurrency(100,this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.addCurrency(100,this.player)
                            this.harm(userCombatant,18)
                        }else if(this.page==3&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Negotiator',types.encounter)])
                        }
                    break
                    case 221:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,36,1])
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[201][this.player].active=true
                            this.battle.overlayManager.overlays[201][this.player].activate()
                            this.battle.overlayManager.overlays[201][this.player].args[1]=4
                        }else if(this.page==0&&a==2){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }
                    break
                    case 222:
                        if(this.page==0&&a==0){
                            this.battle.addCurrency(400,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Drunk',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(50,this.player)
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,6)
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }else if(this.page==4&&a==0&&floor(random(0,2))){
                            tempPage=1
                        }else if(this.page==4&&a==1){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Bar Fight',types.encounter)])
                        }else if(this.page==6&&a==0){
                            this.harm(userCombatant,6)
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Bar Fight',types.encounter)])
                        }
                    break
                    case 223:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,12)
                        }else if(this.page==1&&a==0){
                            this.harm(userCombatant,12)
                            this.battle.overlayManager.overlays[103][this.player].active=true
                            this.battle.overlayManager.overlays[103][this.player].activate([])
                            this.battle.overlayManager.overlays[103][this.player].args[1]=2
                        }else if(this.page==1&&a==1){
                            this.battle.cardManagers[this.player].randomEffect(0,2,[0])
                            this.battle.cardManagers[this.player].randomEffect(0,2,[0])
                        }
                    break
                    case 224:
                        if(this.page==0&&a==0){
                            this.battle.addCurrency(400,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Folly',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            this.battle.addCurrency(400,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Manslaughter',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 225:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('EMP\nGun',types.card),0,0)
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,6)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,0,1])
                        }
                    break
                    case 226:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(50,this.player)
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(125,this.player)
                        }else if(this.page==0&&a==2){
                            this.battle.relicManager.addRandomRelic(this.player)
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==2&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }else if(this.page==4&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Shame',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 227:
                        if(this.page==0&&a==1&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==0&&a==2){
                            this.battle.relicManager.addRandomRelic(this.player)
                            this.battle.relicManager.addRandomRelic(this.player)
                            this.battle.relicManager.addRandomRelic(this.player)
                            transition.scene='battle'
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,1])
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,1])
                        }else if(this.page==4&&a==0){
                            this.battle.setupBattle(types.encounter[findName('Orb Walker',types.encounter)])
                        }
                    break
                    case 228:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].randomEffect(0,52,[1])
                            this.battle.cardManagers[this.player].randomEffect(0,52,[1])
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].randomEffect(0,52,[2])
                            this.battle.cardManagers[this.player].randomEffect(0,52,[2])
                        }else if(this.page==0&&a==2){
                            this.battle.cardManagers[this.player].randomEffect(0,21)
                            this.battle.cardManagers[this.player].randomEffect(0,21)
                        }else if(this.page==1&&a==0){
                            this.battle.addCurrency(25,this.player)
                        }
                    break
                    case 229:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Sniper Outpost',types.encounter)])
                        }else if(this.page==0&&a==1){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Canyon',types.encounter)])
                        }
                    break
                    case 230:
                        if((this.page==0||this.page==2)&a==0){
                            this.harm(userCombatant,this.selection)
                            this.selection+=2
                            this.pages[2].optionDesc[0]=`Lose ${this.selection} Health`
                            if(floor(random(0,4))!=0){
                                tempPage++
                            }
                        }else if(this.page==1&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 231:
                        if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Always Move and Block',types.relic)]}]])
                        }else if(this.page==2&&a==0){
                            this.battle.addCurrency(110,this.player)
                        }
                    break
                    case 232:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,0,0,[],[3])
                        }else if(this.page==0&&a==1){
                            let nodes=this.battle.nodeManager.nodes.filter(node=>node.tilePosition.y==this.battle.nodeManager.tilePosition.y+1)
                            if(nodes.length>0){
                                this.battle.nodeManager.forceX=randin(nodes).tilePosition.x
                            }
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,9)
                        }
                    break
                    case 233:
                        if(this.page==0&&a==1){
                            this.harm(userCombatant,4)
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,8)
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[9][this.player].active=true
                            this.battle.overlayManager.overlays[9][this.player].activate()
                        }else if(this.page==3&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }
                    break
                    case 234:
                        if(this.page==0&&a==1){
                            this.battle.addCurrency(100,this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.loseCurrency(25,this.player)
                            this.battle.overlayManager.overlays[105][this.player].active=true
                            this.battle.overlayManager.overlays[105][this.player].activate()
                        }else if(this.page==4&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Prison Guard Gunner',types.encounter)])
                        }
                    break
                    case 235:
                        if(this.page==0&&a==0){
                            userCombatant.heal(userCombatant.base.life)
                            this.battle.addCurrency(200,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Sickly',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            this.battle.itemManager.addItem(findName('Duck Pills',types.item),this.player)
                        }else if(this.page==0&&a==2){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Sick Duck',types.encounter)])
                        }
                    break
                    case 236:
                        if(this.page==0&&a==0||this.page==2&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,16])
                        }else if(this.page==0&&a==1||this.page==1&&a==0){
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+5,3])
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,1,0,[],[constants.playerNumber+5,3])
                        }else if(this.page==4&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('PhD',types.encounter)])
                        }
                    break
                    case 237:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[89][this.player].active=true
                            this.battle.overlayManager.overlays[89][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].randomEffect(0,93)
                        }else if(this.page==0&&a==2){
                            this.battle.overlayManager.overlays[90][this.player].active=true
                            this.battle.overlayManager.overlays[90][this.player].activate()
                        }
                    break
                    case 238:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Glitched Cards',types.relic)]}]])
                            this.battle.cardManagers[this.player].deck.add(findName('Gamer',types.card),0,constants.playerNumber+2)
                        }else if(this.page==3&a==0){
                            if(this.battle.currency.money[this.player]<25){
                                tempPage--
                            }else{
                                this.battle.loseCurrency(25,this.player)
                                if(floor(random(0,4))!=0){
                                    tempPage++
                                }
                            }
                        }else if(this.page==4&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }
                    break
                    case 239:
                        if(this.page==0&&a==0){
                            this.harmMax(userCombatant,userCombatant.base.life/4)
                            for(let b=0,lb=5;b<lb;b++){
                                this.battle.cardManagers[this.player].deck.add(findName('Apparition',types.card),0,0)
                            }
                        }else if(this.page==0&&a==1){
                            this.harmMax(userCombatant,userCombatant.base.life/4)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('6 Turn Intangible',types.relic)]}]])
                        }
                    break
                    case 240:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==1&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Lost Management Officer',types.encounter)])
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }else if(this.page==2&&a==1){
                            this.battle.addCurrency(125,this.player)
                        }else if(this.page==2&&a==2){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,12])
                        }else if(this.page==2&&a==3){
                            this.pages[7].desc=`You learn who his top commander is: ${types.encounter[this.battle.nodeManager.listing.static[3][2][this.battle.nodeManager.finalBoss]].name}.`
                        }
                    break
                    case 241:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,1)
                        }
                    break
                    case 242:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(50,this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Normal Spectrals',types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.harmMax(userCombatant,2)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Normal Dev Cards',types.relic)]}]])
                        }
                    break
                    case 243:
                        if(this.page==1&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`Turn 3 Free Card`,types.relic)]}]])
                            this.battle.addCurrency(125,this.player)
                        }else if(this.page==3&&a==0){
                            this.harm(userCombatant,25)
                            this.battle.cardManagers[this.player].trueAllGroupEffectArgs(65,[[10572,10762,11612]])
                        }else if(this.page==5&&a==0){
                            this.battle.addCurrency(100,this.player)
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('HVM Corporal',types.encounter)])
                        }
                    break
                    case 244:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }else if(this.page==2&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('General Zaroff',types.encounter)])
                        }else if(this.page==3&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,0])
                        }else if(this.page==4&&a==0){
                            userCombatant.heal(10)
                        }
                    break
                    case 245:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==1&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Minor\nInjury',types.card),0,constants.playerNumber+2)
                        }else if(this.page==3&&a==0){
                            this.harm(userCombatant,27)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Click to Block',types.relic)]}]])
                        }
                    break
                    case 246:
                        if(this.page==1&&a==0){
                            this.battle.loseCurrency(50,this.player)
                            this.battle.nodeManager.freeMove[0]+=2
                        }else if(this.page==4&&a==0){
                            this.battle.loseCurrency(125,this.player)
                            this.battle.overlayManager.overlays[28][this.player].active=true
                            this.battle.overlayManager.overlays[28][this.player].activate()
                        }
                    break
                    case 247:
                        if(this.page==0&&a<=2&&floor(random(0,2))==0){
                            tempPage=3-a
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`First Enemy Mortal`,types.relic)]}]])
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`First Enemy Vulnerable`,types.relic)]}]])
                            //this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`First Enemy Remove Block`,types.relic)]}]])
                        }else if(this.page==3&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Temptation of\nthe Next World',types.card),0,0)
                        }else if(this.page==4&&a==0){
                            this.harm(userCombatant,5)
                        }
                    break
                    case 248:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Prison Informant',types.encounter)])
                        }else if(this.page==0&&a==1){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Easy Prison Informant',types.encounter)])
                        }
                    break
                    case 249:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Gangster Machinegunner Informant',types.encounter)])
                        }else if(this.page==0&&a==1){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Easy Gangster Machinegunner Informant',types.encounter)])
                        }
                    break
                    case 250:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Walker Driver Informant',types.encounter)])
                        }else if(this.page==0&&a==1){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Easy Walker Driver Informant',types.encounter)])
                        }
                    break
                    case 251:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(40,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Titanite',types.card),0,0)
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Titanite',types.card),0,0)
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Duck Miner',types.encounter)])
                        }
                    break
                    case 252:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Armored Biker',types.encounter)])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(50,this.player)
                        }else if(this.page==0&&a==2&&floor(random(0,4))==0){
                            tempPage=1
                        }else if(this.page==3&&a==0){
                            this.battle.loseCurrency(200,this.player)
                        }
                    break
                    case 253:
                        if(this.page==0&&a==0){
                            this.battle.addCurrency(200,this.player)
                            transition.scene='battle'
                            let composite=JSON.parse(JSON.stringify(types.encounter[findName(`Traitor Event`,types.encounter)]))
                            composite.enemy[0].name=types.combatant[this.selection].name
                            this.battle.setupBattle(composite)
                            //this.battle.setupBattle(types.encounter[findName(`Traitor - ${types.combatant[this.selection].name}`,types.encounter)])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(50,this.player)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,20,this.selection])
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,20,this.selection])
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,20,this.selection])
                        }
                    break
                    case 254:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Call\nDucksquad',types.card),0,0)
                        }else if(this.page==0&&a==1){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName(`Ducksquad`,types.encounter)])
                        }
                    break
                    case 255:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('More Currency',types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(variants.mtg?'Click For Mana':'Click For Energy',types.relic)]}]])
                        }else if((this.page==2||this.page==10)&&a==0){
                            this.harm(userCombatant,30)
                        }else if((this.page==2||this.page==10)&&a==1){
                            this.harmMax(userCombatant,5)
                        }else if((this.page==2||this.page==10)&&a==2){
                            this.battle.cardManagers[this.player].deck.add(findName('Injury',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 256:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[87][this.player].active=true
                            this.battle.overlayManager.overlays[87][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.harmMax(userCombatant,6)
                            this.battle.overlayManager.overlays[12][this.player].active=true
                            this.battle.overlayManager.overlays[12][this.player].activate()
                        }
                    break
                    case 257:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Monkey',types.encounter)])
                        }else if(this.page>=1&&this.page<=2&&a==1){
                            this.battle.addCurrency(100,this.player)
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Monkey Gangster',types.encounter)])
                        }else if(this.page==2&&a==0){
                            this.battle.loseCurrency(100,this.player)
                        }else if(this.page==4&&a==0){
                            this.battle.relicManager.loseRandomRelic(this.player)
                        }
                    break
                    case 258:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            //this.battle.setupBattle(types.encounter[findName('Duck Hunt',types.encounter)])
                            this.battle.setupBattle(types.encounter[findName('Duck Hunt Joint',types.encounter)])
                        }else if(this.page==0&&a==1){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Duck Hunt Reverse',types.encounter)])
                        }
                    break
                    case 259:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].randomEffect(0,52,[11])
                        }else if(this.page==0&&a==2&&floor(random(0,4))==0){
                            tempPage++
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,11)
                        }else if((this.page==3||this.page==4)&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 260:
                        if(this.page==0&&(a==0||a==1)){
                            this.battle.relicManager.loseRelic(this.selection[a],this.player)
                            this.battle.addCurrency(relicSellValue(types.relic[this.selection[a]].rarity)*2,this.player)
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(400,this.player)
                        }else if(this.page==3&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Innate Block',types.relic)]}]])
                        }
                    break
                    case 261:
                        if(this.page==0&&a==0){
                            transition.scene='shop'
                            this.battle.purchaseManager.setup(5)
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,6)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(randin([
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
                            ]),types.relic)]}]])
                        }
                    break
                    case 262:
                        if(this.page==0&&a==0){
                            this.battle.relicManager.loseRelic(this.selection,this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Rarer Rewards',types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.battle.relicManager.loseRandomRelic(this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Rarer Rewards',types.relic)]}]])
                        }
                    break
                    case 263:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Rest Max HP',types.relic)]}]])
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName(`Ducky's Chocolate Experience (1)`,types.encounter)])
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Shop Max HP',types.relic)]}]])
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName(`Ducky's Chocolate Experience (2)`,types.encounter)])
                        }else if(this.page==0&&a==2){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Rest Max HP',types.relic)]},{type:2,value:[findInternal('Shop Max HP',types.relic)]}]])
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName(`Ducky's Chocolate Experience (3)`,types.encounter)])
                        }
                    break
                    case 264:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(50,this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 265:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(80,this.player)
                            this.battle.overlayManager.overlays[202][this.player].active=true
                            this.battle.overlayManager.overlays[202][this.player].activate([0,0])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(80,this.player)
                            this.battle.overlayManager.overlays[203][this.player].active=true
                            this.battle.overlayManager.overlays[203][this.player].activate([])
                        }
                    break
                    case 266:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[204][this.player].active=true
                            this.battle.overlayManager.overlays[204][this.player].activate([])
                        }
                    break
                    case 267:
                        if(this.page==0&&a==0){
                            this.battle.relicManager.loseRelic(this.selection[0],this.player)
                            this.battle.addCurrency(250,this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.relicManager.loseRelic(this.selection[0],this.player)
                            this.battle.overlayManager.overlays[9][this.player].active=true
                            this.battle.overlayManager.overlays[9][this.player].activate()
                        }else if(this.page==0&&a==2){
                            this.battle.relicManager.loseRelic(this.selection[0],this.player)
                            this.battle.relicManager.addRelic(this.selection[1],this.player)
                        }
                    break
                    case 268:
                        if(this.page==0&&a==0){
                            userCombatant.gainMaxHP(5)
                            this.battle.itemManager.loseItem(this.selection,this.player)
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,8)
                            this.battle.cardManagers[this.player].deck.randomEffect(2,[1])
                        }
                    break
                    case 269:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.randomEffect(2,[2])
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.randomEffect(2,[3])
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,10)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Quantum Card',types.relic)]}]])
                        }
                    break
                    case 270:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(50,this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,1])
                        }else if(this.page==2&&a==1){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Robot Damage',types.relic)]}]])
                        }
                    break
                    case 271:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[131][this.player].active=true
                            this.battle.overlayManager.overlays[131][this.player].activate()
                            this.battle.overlayManager.overlays[131][this.player].args[1]=2
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[166][this.player].active=true
                            this.battle.overlayManager.overlays[166][this.player].activate()
                        }
                    break
                    case 272:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('More Currency',types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Attack Respawn',types.relic)]}]])
                        }else if(this.page==0&&a==2){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(variants.mtg?'Click For Mana':'Click For Energy',types.relic)]}]])
                        }else if((this.page==2||this.page==10||this.page==11)&&a==0){
                            this.harm(userCombatant,30)
                        }else if((this.page==2||this.page==10||this.page==11)&&a==1){
                            this.harmMax(userCombatant,5)
                        }else if((this.page==2||this.page==10||this.page==11)&&a==2){
                            this.battle.cardManagers[this.player].deck.add(findName('Injury',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 273:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(25,this.player)
                            this.battle.itemManager.addItem(findName('Warm Tea',types.item),this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(50,this.player)
                            this.battle.itemManager.addItem(findName('Hot Tea',types.item),this.player)
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(25,this.player)
                            userCombatant.gainMaxHP(3)
                        }
                    break
                    case 274:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Battle Dummy',types.encounter)])
                        }else if(this.page==0&&a==1){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Elite Dummy',types.encounter)])
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,1)
                        }
                    break
                    case 275:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[205][this.player].active=true
                            this.battle.overlayManager.overlays[205][this.player].activate([1,3])
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[205][this.player].active=true
                            this.battle.overlayManager.overlays[205][this.player].activate([4,5])
                        }else if(this.page==0&&a==2){
                            this.battle.overlayManager.overlays[205][this.player].active=true
                            this.battle.overlayManager.overlays[205][this.player].activate([2,2])
                        }
                    break
                    case 276:
                        if((this.page==0||this.page==1)&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,types.item[this.selection].rarity==-2?1:constrain(types.item[this.selection].rarity,0,2),0])
                            this.battle.itemManager.loseItem(this.selection,this.player)
                            if(this.battle.itemManager.total[this.player]==0){
                                tempPage++
                            }else{
                                this.selection=this.battle.itemManager.getRandomItem(this.player)
                                this.pages[1].optionDesc[0]=`Lose Item - ${types.item[this.selection].name}, Gain a Card Reward`
                            }
                        }
                    break
                    case 277:
                        if((this.page==2||this.page==4)&a==0){
                            if(userCombatant.life>this.selection){
                                this.harm(userCombatant,this.selection)
                                userCombatant.gainMaxHP(1)
                                this.selection+=2
                                this.pages[4].optionDesc[0]=`Lose ${this.selection} Health, Gain 1 Max Health`
                            }
                        }else if((this.page==3||this.page==5)&a==0){
                            if(userCombatant.base.life>this.selection){
                                this.harmMax(userCombatant,this.selection)
                                this.battle.overlayManager.overlays[9][this.player].active=true
                                this.battle.overlayManager.overlays[9][this.player].activate()
                                this.selection+=2
                                this.pages[5].optionDesc[0]=`Lose ${this.selection} Max Health, Transform a Card`
                            }
                        }
                    break
                    case 278:
                        if(this.page==0&a==0){
                            this.battle.loseCurrency(150,this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Starting Cheap Offcolor',types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[15][this.player].active=true
                            this.battle.overlayManager.overlays[15][this.player].activate([])
                            this.battle.overlayManager.overlays[15][this.player].args[1]=2
                            this.battle.cardManagers[this.player].deck.add(findName('Rivalry',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 279:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Death Intangible',types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.battle.combatantManager.finalBossSwitch+=250
                        }else if(this.page==0&&a==2){
                            this.battle.overlayManager.overlays[14][this.player].active=true
                            this.battle.overlayManager.overlays[14][this.player].activate()
                        }
                    break
                    case 280:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[119][this.player].active=true
                            this.battle.overlayManager.overlays[119][this.player].activate([])
                            this.battle.overlayManager.overlays[119][this.player].args[1]=2
                            this.battle.loseCurrency(this.battle.currency.money[this.player],this.player)
                        }else if(this.page==0&&a==1){
                            userCombatant.gainMaxHP(5)
                        }else if(this.page==0&&a==2){
                            this.battle.cardManagers[this.player].randomEffect(0,38,[0])
                        }
                    break
                    case 281:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,20)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('World 3 Currency',types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,10)
                            for(let b=0,lb=this.battle.itemManager.items[this.player].length;b<lb;b++){
                                this.battle.itemManager.addRandomItem(this.player)
                            }
                        }
                    break
                    case 282:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].randomEffect(0,95,[74])
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].randomEffect(0,79,[62])
                        }else if(this.page==0&&a==2){
                            this.battle.itemManager.addItem(findName('Gust Bread',types.item),this.player)
                        }
                    break
                    case 283:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].allEffect(0,127)
                        }else if(this.page==0&&a==2){
                            this.battle.cardManagers[this.player].deck.add(findName('Enlighten',types.card),0,0)
                        }
                    break
                    case 284:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                            this.battle.cardManagers[this.player].deck.add(findName('Minor\nInjury',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            for(let b=0,lb=this.battle.itemManager.items[this.player].length;b<lb;b++){
                                this.battle.itemManager.addItem(findName('Nails',types.item),this.player)
                            }
                        }else if(this.page==0&&a==2){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,1])
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,1])
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,1])
                            this.battle.cardManagers[this.player].deck.add(findName('Injury',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 285:
                        if(this.page==0&&a==0){
                            this.battle.addCurrency(500,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Cleaning\nCrew',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Boss Strength',types.relic)]}]])
                            this.battle.cardManagers[this.player].deck.add(findName('Vexed',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(1,this.player)
                            userCombatant.heal(1)
                        }
                    break
                    case 286:
                        if(this.page==0&&a==0){
                            userCombatant.heal(9)
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[206][this.player].active=true
                            this.battle.overlayManager.overlays[206][this.player].activate([1,4])
                        }
                    break
                    case 287:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,0,0])
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,6)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,0])
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,15)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,0])
                        }else if(this.page==0&&a==3){
                            this.harm(userCombatant,30)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('3 Turn Counter All',types.relic)]}]])
                            //this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('6 Turn Draw 3',types.relic)]}]])
                        }
                    break
                    case 288:
                        if(this.page==0&&a==0){
                            this.battle.itemManager.addItem(findName('Glowwater',types.item),this.player)
                        }else if(this.page==0&&a==1){
                            //this.harmMax(userCombatant,6)
                            this.harmMax(userCombatant,3)
                            this.battle.itemManager.addItem(findName('Ambergris',types.item),this.player)
                        }else if(this.page==0&&a==2){
                            //this.harmMax(userCombatant,12)
                            this.harmMax(userCombatant,6)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Shiny Attack',types.relic)]}]])
                        }
                    break
                    case 289:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(50,this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.addCurrency(100,this.player)
                        }
                    break
                    case 290:
                        if(this.page==0&&a==1){
                            this.harm(userCombatant,1)
                        }else if(this.page==2&&a==0){
                            this.battle.addCurrency(400,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Regret',types.card),0,constants.playerNumber+2)
                        }else if(this.page==2&&a==1){
                            this.battle.relicManager.addRandomRelic(this.player)
                            this.battle.relicManager.addRandomRelic(this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Unproven',types.card),0,constants.playerNumber+2)
                        }else if(this.page==2&&a==2){
                            this.battle.overlayManager.overlays[119][this.player].active=true
                            this.battle.overlayManager.overlays[119][this.player].activate([])
                            this.battle.overlayManager.overlays[119][this.player].args[1]=2
                            this.battle.cardManagers[this.player].deck.add(findName('Anxiety',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 291:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[104][this.player].active=true
                            this.battle.overlayManager.overlays[104][this.player].activate([])
                            this.battle.overlayManager.overlays[104][this.player].args[1]=3
                            this.battle.cardManagers[this.player].deck.add(findName('Fragile',types.card),0,constants.playerNumber+2)
                            this.battle.cardManagers[this.player].deck.add(findName('Fragile',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            this.battle.addCurrency(999,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Normality',types.card),0,constants.playerNumber+2)
                            this.battle.cardManagers[this.player].deck.add(findName('Normality',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==2){
                            userCombatant.gainMaxHP(30)
                            this.battle.cardManagers[this.player].deck.add(findName('Doubt',types.card),0,constants.playerNumber+2)
                            this.battle.cardManagers[this.player].deck.add(findName('Doubt',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 292:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,20)
                            this.battle.addCurrency(300,this.player)
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,20)
                            this.battle.itemManager.addItem(findName('Full Medkit',types.item),this.player)
                        }
                    break
                    case 293:
                        if(this.page==0&&a==0){
                            this.battle.itemManager.loseAll(this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].randomEffect(0,21,[])
                            this.battle.cardManagers[this.player].randomEffect(0,21,[])
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,13)
                        }
                    break
                    case 294:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(80,this.player)
                            this.battle.cardManagers[this.player].randomEffect(0,2,[0])
                            this.battle.cardManagers[this.player].randomEffect(0,2,[0])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(80,this.player)
                            /*this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[this.battle.relicManager.makeRelicSelection([0])[0]]}]])*/
                            this.battle.relicManager.addSetRelic(0,this.player)
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(120,this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[this.selection]}]])
                        }else if(this.page==0&&a==3){
                            this.harm(userCombatant,1)
                        }
                    break
                    case 295:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[102][this.player].active=true
                            this.battle.overlayManager.overlays[102][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(50,this.player)
                            this.battle.overlayManager.overlays[101][this.player].active=true
                            this.battle.overlayManager.overlays[101][this.player].activate()
                        }
                    break
                    case 296:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].remove.send(this.battle.cardManagers[this.player].deck.cards,this.selection,this.selection+1,0)
                        }else if(this.page==0&&a==1){
                            this.battle.relicManager.addRelic(this.battle.relicManager.stashSkip.splice(floor(random(0,this.battle.relicManager.stashSkip.length)),1)[0],this.player)
                        }else if(this.page==0&&a==2){
                            transition.scene='battle'
                            this.battle.setupBattle(this.battle.nodeManager.pastEncounters.splice(floor(random(0,this.battle.nodeManager.pastEncounters.length)),1)[0])
                        }
                    break
                    case 297:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Upgrade Random Turn',types.relic)]}]])
                            this.battle.cardManagers[this.player].deck.add(findName('Pain',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==2){
                            this.battle.cardManagers[this.player].randomEffect(0,3,[0])
                            this.battle.cardManagers[this.player].randomEffect(0,3,[0])
                            for(let a=0,la=4;a<la;a++){
                                this.battle.cardManagers[this.player].randomEffect(0,2,[0])
                            }
                        }
                    break
                    case 298:
                        if(this.page==0&&a==0){
                            if(userCombatant.life<=(this.battle.relicManager.hasRelic(259,this.player)?4:8)){
                                tempPage=-this.pages[this.page].link[a]
                            }else{
                                this.harmBypass(userCombatant,8)
                                this.battle.addCurrency(50,this.player)
                            }
                        }else if(this.page==0&&a==1){
                            if(userCombatant.life<=(this.battle.relicManager.hasRelic(259,this.player)?4:8)){
                                tempPage=-this.pages[this.page].link[a]
                            }else{
                                this.harmBypass(userCombatant,8)
                                this.battle.overlayManager.overlays[3][this.player].active=true
                                this.battle.overlayManager.overlays[3][this.player].activate([0,1,1])
                            }
                        }else if(this.page==0&&a==2){
                            if(userCombatant.life<=(this.battle.relicManager.hasRelic(259,this.player)?12:24)){
                                tempPage=-this.pages[this.page].link[a]
                            }else{
                                this.harmBypass(userCombatant,24)
                                this.battle.relicManager.addRandomRelic(this.player)
                            }
                        }
                    break
                    case 299:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Madness',types.card),0,0)
                            this.battle.cardManagers[this.player].deck.add(findName('Madness',types.card),0,0)
                            this.harmMax(userCombatant,6)
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Writhe',types.card),0,constants.playerNumber+2)
                            userCombatant.gainMaxHP(4)
                        }else if(this.page==0&&a==2){
                            this.harmMax(userCombatant,4)
                        }
                    break
                    case 300:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.randomEffect(2,[1])
                            this.harm(userCombatant,5)
                        }else if(this.page==0&&a==1){
                            userCombatant.heal(userCombatant.base.life)
                            this.battle.cardManagers[this.player].deck.add(findName('Drunk',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==2){
                            this.harmMax(userCombatant,5)
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 301:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Rest Max HP',types.relic)]}]])
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName(`Ducky's Chocolate Experience (1)`,types.encounter)])
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Shop Max HP',types.relic)]}]])
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName(`Ducky's Chocolate Experience (2)`,types.encounter)])
                        }else if(this.page==0&&a==2){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Rest Max HP',types.relic)]},{type:2,value:[findInternal('Shop Max HP',types.relic)]}]])
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName(`Ducky's Chocolate Experience (3)`,types.encounter)])
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Edition Add Currency',types.relic)]}]])
                        }
                    break
                    case 302:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Trenchcoat',types.encounter)])
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,7)
                        }else if(this.page==0&&a==2&&floor(random(0,3))==0){
                            tempPage=1
                        }else if(this.page==3&&a==0){
                            transition.scene='battle'
                            /*this.battle.setupBattle(types.encounter[findName('Trenchcoat',types.encounter)])
                            this.battle.turnManager.loadEnemyTurnsMove()
                            this.battle.turnManager.loadEnemyTurnsMove()*/
                            this.battle.setupBattle(types.encounter[findName('Trenchcoat Surrounded',types.encounter)])
                        }
                    break
                    case 303:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Robbery',types.encounter)])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(this.battle.currency.money[this.player],this.player)
                        }
                    break
                    case 304:
                        if(this.page==0&&a==0){
                            /*this.battle.cardManagers[this.player].deck.deAbstract(7,1,[[2]])
                            this.battle.cardManagers[this.player].deck.add(findName('Goop',types.card),0,0)*/
                            this.battle.cardManagers[this.player].randomEffect(0,96,[2])
                            this.harm(userCombatant,11)
                        }else if(this.page==0&&a==1){
                            this.battle.addCurrency(50,this.player)
                            this.harm(userCombatant,11)
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(50,this.player)
                        }
                    break
                    case 305:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Fungal Duck',types.encounter)])
                        }else if(this.page==0&&a==1){
                            userCombatant.heal(25)
                            this.battle.cardManagers[this.player].deck.add(findName('Parasite',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==2){
                            userCombatant.loseHealth(15)
                            this.battle.cardManagers[this.player].randomEffect(0,2,[0])
                        }
                    break
                    case 306:
                        if(this.page==0&&a==2&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,0,0,[],[2])
                        }else if(this.page==2&&a==0){
                            this.battle.relicManager.addSetRelic(0,this.player)
                        }else if(this.page==3&&a==0){
                            this.battle.relicManager.addSetRelic(0,this.player)
                            this.battle.relicManager.addSetRelic(0,this.player)
                        }
                    break
                    case 307:
                        if(this.page>=1&&this.page<=4&&a>=0&&a<=3){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,31,[0,1,2,-99][this.page-1],[1,2,11,-99][a]])
                        }
                    break
                    case 308:
                        if(this.page==0&&a==0){
                            userCombatant.heal(20)
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,12])
                        }else if(this.page==1&&a==0){
                            this.battle.loseCurrency(35,this.player)
                        }else if(this.page==4&&a==0){
                            this.harm(userCombatant,1)
                            this.listing.event.push(findName('Followed',types.event))
                        }
                    break
                    case 309:
                        if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Lucky\nCharm',types.card),0,0)
                        }else if(this.page==2&&a==1){
                            this.battle.addCurrency(300,this.player)
                        }else if(this.page==2&&a==2){
                            this.battle.addCurrency(450,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Starve',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 310:
                        if(this.page==0&&a==0){
                            this.harmMax(userCombatant,14)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Shuffle Miracle',types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(75,this.player)
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }
                    break
                    case 311:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Rest Max HP',types.relic)]}]])
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName(`Ducky's Chocolate Experience (1)`,types.encounter)])
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Shop Max HP',types.relic)]}]])
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName(`Ducky's Chocolate Experience (2)`,types.encounter)])
                        }else if(this.page==0&&a==2){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Rest Max HP',types.relic)]},{type:2,value:[findInternal('Shop Max HP',types.relic)]}]])
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName(`Ducky's Chocolate Experience (3)`,types.encounter)])
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Golden\nCandy',types.card),0,0)
                        }else if(this.page==1&&a==1){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Edition Add Currency',types.relic)]}]])
                        }
                    break
                    case 312:
                        for(let b=0,lb=3;b<lb;b++){
                            if(this.page==0&&a==b&&this.selection[1][a]>0){
                                if(this.battle.currency.money[this.player]>=50){
                                    this.battle.loseCurrency(50,this.player)
                                    this.battle.overlayManager.overlays[3][this.player].active=true
                                    this.battle.overlayManager.overlays[3][this.player].activate([0,3,20,this.selection[1][a]])
                                    if(this.selection[0].length==0){
                                        this.selection[1][a]=0
                                        this.pages[0].option[b]='Purchased'
                                        this.pages[0].optionDesc[b]=''
                                    }else{
                                        this.selection[1][a]=this.selection[0].splice(floor(random(0,this.selection[0].length)),1)[0]
                                        this.pages[0].option[b]=types.combatant[this.selection[1][a]].name
                                        this.pages[0].optionDesc[b]=`Lose 50 Currency, Add a ${types.combatant[this.selection[1][a]].name} Card`
                                    }
                                }else{
                                    tempPage--
                                }
                            }
                        }
                        //if(this.page==1&&a==0&&this.battle.currency.money[this.player]<50){
                        if(this.page==1&&a==0&&this.battle.currency.money[this.player]<50){
                            tempPage+=3
                        }
                    break
                    case 313:
                        if(this.page==0&&a==0){
                            this.battle.relicManager.addSetRelic(0,this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.relicManager.addSetRelic(1,this.player)
                            this.harm(userCombatant,12)
                        }else if(this.page==0&&a==2){
                            this.battle.relicManager.addSetRelic(2,this.player)
                            this.harm(userCombatant,30)
                        }
                    break
                    case 314:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.removeAbstract(6,[[6]])
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Multitudes',types.card),0,constants.playerNumber+2)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Curse Strength',types.relic)]}]])
                        }
                    break
                    case 315:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(60,this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Random Value',types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(300,this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Random Value',types.relic)]},{type:2,value:[findInternal('Random Value',types.relic)]},{type:2,value:[findInternal('Random Value',types.relic)]},{type:2,value:[findInternal('Random Value',types.relic)]},{type:2,value:[findInternal('Random Value',types.relic)]}]])
                        }
                    break
                    case 316:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Void\nEmbrace',types.card),0,0)
                        }else if(this.page==0&&a==1){
                            this.harmMax(userCombatant,6)
                            this.battle.overlayManager.overlays[52][this.player].active=true
                            this.battle.overlayManager.overlays[52][this.player].activate()
                        }else if(this.page==0&&a==2){
                            this.battle.cardManagers[this.player].randomEffect(0,3,[0])
                            this.battle.cardManagers[this.player].randomEffect(0,3,[0])
                            this.battle.overlayManager.overlays[52][this.player].active=true
                            this.battle.overlayManager.overlays[52][this.player].activate()
                        }
                    break
                    case 317:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.remove(this.selection[0])
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.remove(this.selection[1])
                        }else{
                            this.battle.cardManagers[this.player].deck.remove(this.selection[1])
                            this.battle.cardManagers[this.player].deck.remove(this.selection[0])
                        }
                    break
                    case 318:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[207][this.player].active=true
                            this.battle.overlayManager.overlays[207][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[208][this.player].active=true
                            this.battle.overlayManager.overlays[208][this.player].activate()
                        }
                    break
                    case 319:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(400,this.player)
                            this.battle.overlayManager.overlays[15][this.player].active=true
                            this.battle.overlayManager.overlays[15][this.player].activate([])
                            this.battle.overlayManager.overlays[15][this.player].args[1]=2
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(1000,this.player)
                            this.battle.overlayManager.overlays[15][this.player].active=true
                            this.battle.overlayManager.overlays[15][this.player].activate([])
                            this.battle.overlayManager.overlays[15][this.player].args[1]=3
                        }
                    break
                    case 320:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(250,this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(100,this.player)
                            this.harm(userCombatant,20)
                        }else if(this.page==0&&a==2){
                            this.battle.cardManagers[this.player].deck.add(findName('B-B-Busted',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 321:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(25,this.player)
                            userCombatant.heal(15)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(25,this.player)
                            userCombatant.gainMaxHP(4)
                        }else if(this.page==0&&a==2){
                            this.battle.addCurrency(25,this.player)
                        }
                    break
                    case 322:
                        if(this.page==0&&a==0){
                            userCombatant.heal(userCombatant.base.life)
                            this.battle.addCurrency(200,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Sickly',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            for(let b=0,lb=this.battle.itemManager.items[this.player].length;b<lb;b++){
                                //this.battle.itemManager.addItem(findName('Duck Pills',types.item),this.player)
                                this.battle.itemManager.addItem(findName(['Red Duck Pill','Blue Duck Pill','Anaglyph Duck Pill','Purple Duck Pill'][floor(random(0,4))],types.item),this.player)
                            }
                        }else if(this.page==0&&a==2){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Sick Duck',types.encounter)])
                        }
                    break
                    case 323:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(1000,this.player)
                            this.battle.overlayManager.overlays[15][this.player].active=true
                            this.battle.overlayManager.overlays[15][this.player].activate([])
                            this.battle.overlayManager.overlays[15][this.player].args[1]=3
                        }else if(this.page==0&&a==1){
                            for(let a=0,la=3;a<la;a++){
                                this.battle.cardManagers[this.player].randomEffect(0,21,[])
                            }
                        }else if(this.page==0&&a==2){
                            this.battle.cardManagers[this.player].deck.add(findName('Disenfranchised',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 324:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(400,this.player)
                            this.battle.overlayManager.overlays[15][this.player].active=true
                            this.battle.overlayManager.overlays[15][this.player].activate([])
                            this.battle.overlayManager.overlays[15][this.player].args[1]=2
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(1200,this.player)
                            this.battle.overlayManager.overlays[15][this.player].active=true
                            this.battle.overlayManager.overlays[15][this.player].activate([])
                            this.battle.overlayManager.overlays[15][this.player].args[1]=3
                        }
                    break
                    case 325:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,36,1])
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[201][this.player].active=true
                            this.battle.overlayManager.overlays[201][this.player].activate()
                            this.battle.overlayManager.overlays[201][this.player].args[1]=4
                        }else if(this.page==0&&a==2){
                            this.battle.overlayManager.overlays[209][this.player].active=true
                            this.battle.overlayManager.overlays[209][this.player].activate([0])
                        }else if(this.page==0&&a==3){
                            this.battle.overlayManager.overlays[9][this.player].active=true
                            this.battle.overlayManager.overlays[9][this.player].activate()
                        }
                    break
                    case 326:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`Low Health Permanent Strength`,types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.remove(this.selection)
                            this.battle.addCurrency(300,this.player)
                        }
                    break
                    case 327:
                        if(this.page==0&&a==0){
                            //this.harmMax(userCombatant,13)
                            this.harmMax(userCombatant,10)
                            this.battle.overlayManager.overlays[136][this.player].active=true
                            this.battle.overlayManager.overlays[136][this.player].activate()
                        }else if(this.page==0&&a==1){
                            //this.harmMax(userCombatant,7)
                            this.harmMax(userCombatant,5)
                            this.battle.overlayManager.overlays[99][this.player].active=true
                            this.battle.overlayManager.overlays[99][this.player].activate()
                        }
                    break
                    case 328:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[137][this.player].active=true
                            this.battle.overlayManager.overlays[137][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[138][this.player].active=true
                            this.battle.overlayManager.overlays[138][this.player].activate()
                        }else if(this.page==0&&a==2){
                            this.battle.itemManager.addSetItem(2,this.player)
                        }
                    break
                    case 329:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(25,this.player)
                            userCombatant.heal(15)
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(25,this.player)
                            userCombatant.gainMaxHP(4)
                        }else if(this.page==0&&a==2){
                            this.battle.addCurrency(25,this.player)
                        }else if(this.page==0&&a==3){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Mob Doctor',types.encounter)])
                        }
                    break
                    case 330:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(150,this.player)
                            this.battle.nodeManager.revealAll([0,1])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(75,this.player)
                            this.battle.nodeManager.revealAll([5])
                        }
                    break
                    case 331:
                        if(this.page==0&&a==0){
                            userCombatant.gainMaxHP(16)
                            this.battle.cardManagers[this.player].deck.add(findName('Temporal',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,8)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,1])
                        }
                    break
                    case 332:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(100,this.player)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,12])
                        }else if((this.page==1||this.page==10)&&a==0){
                            if(userCombatant.life<=5){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.harm(userCombatant,5)
                                if(floor(random(0,2))==0){
                                    tempPage+=9-this.pages[this.page].link[a]
                                }
                            }
                        }else if((this.page==1||this.page==10)&&a==1){
                            if(this.battle.currency.money[this.player]<40){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.battle.loseCurrency(40,this.player)
                                if(floor(random(0,2))==0){
                                    tempPage+=9-this.pages[this.page].link[a]
                                }
                            }
                        }else if((this.page==1||this.page==10)&&a==2){
                            this.harmMax(userCombatant,1)
                            if(floor(random(0,2))==0){
                                tempPage+=9-this.pages[this.page].link[a]
                            }
                        }else if(this.page==4&&a==0){
                            if(userCombatant.life<=5){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.harm(userCombatant,5)
                                if(floor(random(0,5))==0){
                                    tempPage+=2
                                }else if(floor(random(0,2))==0){
                                    tempPage++
                                }
                            }
                        }else if(this.page==4&&a==1){
                            if(this.battle.currency.money[this.player]<40){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.battle.loseCurrency(40,this.player)
                                if(floor(random(0,5))==0){
                                    tempPage+=2
                                }else if(floor(random(0,2))==0){
                                    tempPage++
                                }
                            }
                        }else if(this.page==4&&a==2){
                            this.harmMax(userCombatant,1)
                            if(floor(random(0,3))==0){
                                tempPage+=2
                            }else if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==6&&a==0){
                            this.battle.overlayManager.overlays[0][a].active=true
                            this.battle.overlayManager.overlays[0][a].activate([0,[
                                {type:1,value:[0,2,0]},
                                {type:1,value:[0,2,12]},
                            ]])
                            this.battle.relicManager.addSetRelic(2,this.player)
                        }else if((this.page==12||this.page==14)&&a==0){
                            if(userCombatant.life<=5){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.harm(userCombatant,5)
                                if(floor(random(0,2))==0){
                                    tempPage+=12
                                }
                            }
                        }else if((this.page==12||this.page==14)&&a==1){
                            if(this.battle.currency.money[this.player]<40){
                                tempPage=this.page-this.pages[this.page].link[a]
                            }else{
                                this.battle.loseCurrency(40,this.player)
                                if(floor(random(0,2))==0){
                                    tempPage+=12
                                }
                            }
                        }else if((this.page==12||this.page==14)&&a==2){
                            this.battle.cardManagers[this.player].deck.add(findName('Minor\nInjury',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 333:
                        if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[210][this.player].active=true
                            this.battle.overlayManager.overlays[210][this.player].activate([])
                        }else if(this.page==2&&a==1){
                            this.battle.overlayManager.overlays[74][this.player].active=true
                            this.battle.overlayManager.overlays[74][this.player].activate([])
                        }else if(this.page==2&&a==2){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,31,-99,1])
                        }
                    break
                    case 334:
                        if(this.page==0&&a>=0&&a<=1){
                            this.event=this.selection[a]
                            for(let a=0,la=this.listing.event.length;a<la;a++){
                                if(this.listing.event[a]==this.event){
                                    this.listing.event.splice(a,1)
                                    a--
                                    la--
                                }
                            }
                            this.listing.complete.push(this.event)
                            this.setup()
                            return
                        }
                    break
                    case 335:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Always Move and Block',types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.battle.addCurrency(110,this.player)
                        }
                    break
                    case 336:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[87][this.player].active=true
                            this.battle.overlayManager.overlays[87][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('3 Turn Defense Draw',types.relic)]}]])
                        }else if(this.page==0&&a==2){
                            this.harmMax(userCombatant,6)
                            this.battle.overlayManager.overlays[12][this.player].active=true
                            this.battle.overlayManager.overlays[12][this.player].activate()
                        }
                    break
                    case 337:
                        if(this.page==1&&a==0){
                            this.battle.loseCurrency(50,this.player)
                            this.battle.nodeManager.freeMove[0]+=2
                        }else if(this.page==4&&a==0){
                            this.battle.loseCurrency(125,this.player)
                            this.battle.overlayManager.overlays[28][this.player].active=true
                            this.battle.overlayManager.overlays[28][this.player].activate()
                        }else if(this.page==7&&a==0){
                            this.battle.loseCurrency(200,this.player)
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,6])
                        }
                    break
                    case 338:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Bart',types.encounter)])
                        }else if(this.page==0&&a==1&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==1&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }else if(this.page==2&&a==0){
                            this.harmMax(userCombatant,1)
                        }
                    break
                    case 339:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Duck Hunt Joint',types.encounter)])
                        }else if(this.page==0&&a==1){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Duck Hunt',types.encounter)])
                        }else if(this.page==0&&a==2){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Duck Hunt Reverse',types.encounter)])
                        }
                    break
                    case 340:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Robbery',types.encounter)])
                        }else if(this.page==0&&a==1){
                            this.selection=this.battle.currency.money[this.player]
                            this.battle.loseCurrency(this.battle.currency.money[this.player],this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.setupBattle(types.encounter[findName('Robbery',types.encounter)])
                            transition.scene='battle'
                            //this.battle.setupBattle(types.encounter[findName('Robbery Revenge',types.encounter)])
                            this.battle.combatantManager.combatants.forEach(combatant=>{
                                if(combatant.name=='Romeo'){
                                    combatant.statusEffect('Currency',this.selection)
                                }
                            })
                        }
                    break
                    case 341:
                        if(this.page==0&&a==0){
                            this.battle.combatantManager.allies[this.player].push(findName('Bowler Duck',types.combatant))
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Guilt',types.card),0,constants.playerNumber+2)
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Bowler Duck',types.encounter)])
                        }
                    break
                    case 342:
                        if(this.page==0&&a==1&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==1&&a==0){
                            this.battle.loseCurrency(25,this.player)
                            this.battle.overlayManager.overlays[105][this.player].active=true
                            this.battle.overlayManager.overlays[105][this.player].activate()
                        }else if(this.page==4&&a==0){
                            this.battle.addCurrency(100,this.player)
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Prison Guard Gunner',types.encounter)])
                        }else if(this.page==5&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Prison Guard Gunner Surrounded',types.encounter)])
                        }
                    break
                    case 343:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Sniper Outpost',types.encounter)])
                        }else if(this.page==0&&a==1){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Canyon',types.encounter)])
                        }else if(this.page==1&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Sniper Outpost + Canyon',types.encounter)])
                        }else if(this.page==1&&a==1){
                            this.battle.addCurrency(100,this.player)
                            this.harmMax(userCombatant,2)
                        }
                    break
                    case 344:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Sniper Outpost',types.encounter)])
                        }else if(this.page==0&&a==1){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Canyon',types.encounter)])
                        }else if(this.page==0&&a==2){
                            this.harmMax(userCombatant,2)
                        }else if(this.page==2&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Starved Sniper Outpost',types.encounter)])
                            //this.battle.combatantManager.allEffect(1,[0.6])
                        }else if(this.page==2&&a==1){
                            this.battle.addCurrency(200,this.player)
                            this.harmMax(userCombatant,2)
                        }
                    break
                    case 345:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Rest Max HP',types.relic)]}]])
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName(`Ducky's Chocolate Experience (1)`,types.encounter)])
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Shop Max HP',types.relic)]}]])
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName(`Ducky's Chocolate Experience (2)`,types.encounter)])
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Edition Add Currency',types.relic)]}]])
                        }
                    break
                    case 346:
                        if(this.page==0&&(a==0||a==1||a==2)){
                            this.battle.relicManager.loseRelic(this.selection[0][a],this.player)
                            this.battle.relicManager.addRelic(this.selection[1][a],this.player)
                        }else if(this.page==0&&a==3){
                            this.harm(userCombatant,4)
                        }
                    break
                    case 347:
                        if(this.page==0&&a==1){
                            this.battle.itemManager.addItem(findName('Mutagens',types.item),this.player)
                        }else if(this.page==1&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Mixture A',types.card),0,0)
                        }else if(this.page==1&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Mixture B',types.card),0,0)
                        }else if(this.page==1&&a==2){
                            this.battle.cardManagers[this.player].deck.add(findName('Mixture C',types.card),0,0)
                        }
                    break
                    case 348:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('World 3 Heal',types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.battle.itemManager.addItem(findName('Chosen Cheese',types.item),this.player)
                        }else if(this.page==0&&a==2){
                            userCombatant.heal(userCombatant.base.life)
                            this.battle.cardManagers[this.player].deck.add(findName('Overweight',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 349:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Maelstrom',types.card),0,0)
                            this.harm(userCombatant,15)
                        }else if(this.page==0&&a==1){
                            this.battle.itemManager.addItem(findName('Permanganic Acid',types.item),this.player)
                        }else if(this.page==0&&a==2){
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,2,0,[],[3])
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,2,0,[],[3])
                            this.battle.overlayManager.overlays[15][this.player].active=true
                            this.battle.overlayManager.overlays[15][this.player].activate([0,3,1])
                            this.battle.overlayManager.overlays[15][this.player].args[1]=2
                        }
                    break
                    case 350:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(1,this.player)
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,10)
                            this.battle.itemManager.addItem(findName('Broken Parts',types.item),this.player)
                        }else if(this.page==0&&a==2){
                            this.battle.addCurrency(200,this.player)
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        //}else if(this.page==3&&a==0){
                        }else if(this.page==4&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Spoilage',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 351:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[17][this.player].active=true
                            this.battle.overlayManager.overlays[17][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.itemManager.addItem(findName('Bottled Song',types.item),this.player)
                        }else if(this.page==4&&a==0){
                            userCombatant.heal(5)
                        }else if(this.page==5&&a==0){
                            userCombatant.heal(userCombatant.base.life)
                        }else if(this.page==6&&a==0){
                            userCombatant.heal(userCombatant.base.life)
                            userCombatant.gainMaxHP(10)
                        }else if(this.page==7&&a==0){
                            this.harm(userCombatant,5)
                        }
                    break
                    case 352:
                        if(this.page==0&&a==0){
                            userCombatant.heal(30)
                            this.battle.cardManagers[this.player].deck.add(findName('Sleep\nLoss',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            this.battle.itemManager.addItem(findName(`Soldier's Soup`,types.item),this.player)
                        }else if(this.page==0&&a==2){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Big Bush Thing',types.encounter)])
                        }
                    break
                    case 353:
                        if(this.page==0&&a==0){
                            this.battle.combatantManager.allies[this.player].push(findName('Bowler Duck',types.combatant))
                        }else if(this.page==0&&a==1){
                            this.battle.itemManager.addItem(findName(`Bowler Hat`,types.item),this.player)
                        }
                    break
                    case 354:
                        if(this.page==0&&a==0){
                            this.battle.addCurrency(100,this.player)
                        }else if(this.page==2&&a==0){
                            this.harmMax(userCombatant,5)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`3 Turn Temporary Strength`,types.relic)]}]])
                        }else if(this.page==2&&a==1){
                            this.harmMax(userCombatant,3)
                            this.battle.overlayManager.overlays[9][this.player].active=true
                            this.battle.overlayManager.overlays[9][this.player].activate()
                        }else if(this.page==2&&a==2){
                            this.harmMax(userCombatant,1)
                        }
                    break
                    case 355:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Shield Prison Guard',types.encounter)])
                            this.battle.cardManagers.forEach(manager=>{
                                manager.hand.add(findName('Handcuffed',types.card),0,constants.playerNumber+1)
                                manager.hand.slideTop()
                            })
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(50,this.player)
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,3)
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==3&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Shield Prison Guard',types.encounter)])
                        }
                    break
                    case 356:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,0,0,[],[3])
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,15)
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,5)
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }else if(this.page==3&&a==0){
                            this.battle.cardManagers[this.player].randomEffect(0,21,[])
                        }
                    break
                    case 357:
                        if(this.page==0&&a==0){
                            this.harmMax(userCombatant,12)
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Buy\nSafety',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(this.battle.currency.money[this.player],this.player)
                        }
                    break
                    case 358:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,14])
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,15])
                        }else if(this.page==0&&a==2){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,3,25])
                        }
                    break
                    case 359:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[43][this.player].active=true
                            this.battle.overlayManager.overlays[43][this.player].activate()
                        }else if(this.page==0&&a==1){
                            transition.scene='shop'
                            this.battle.purchaseManager.setup(2)
                        }else if(this.page==0&&a==2){
                            this.battle.cardManagers[this.player].deck.remove(this.selection)
                            userCombatant.heal(10)
                        }
                    break
                    case 360:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(50,this.player)
                            this.battle.overlayManager.overlays[174][this.player].active=true
                            this.battle.overlayManager.overlays[174][this.player].activate([])
                        }else if(this.page==0&&a==1){
                            this.battle.itemManager.loseItem(this.selection,this.player)
                            this.battle.overlayManager.overlays[174][this.player].active=true
                            this.battle.overlayManager.overlays[174][this.player].activate([])
                        }
                    break
                    case 361:
                        if(this.page==0&&a==0){
                            this.battle.relicManager.loseRelic(this.selection[0],this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[this.selection[1]]}]])
                        }else if(this.page==0&&a==1){
                            this.battle.relicManager.loseRandomRelic(this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[this.selection[1]]}]])
                        }
                    break
                    case 362:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.deAbstract(7,1,[[1]])
                            this.battle.cardManagers[this.player].deck.basicEffect(0,1)
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.deAbstract(7,1,[[2]])
                            this.battle.cardManagers[this.player].deck.basicEffect(0,2)
                        }else if(this.page==0&&a==2){
                            this.harmMax(userCombatant,1)
                            this.battle.overlayManager.overlays[28][this.player].active=true
                            this.battle.overlayManager.overlays[28][this.player].activate()
                        }
                    break
                    case 363:
                        if(this.page==0&&a==0){
                            this.harm(userCombatant,12)
                        }else if(this.page==1&&a==0){
                            this.harm(userCombatant,12)
                        }else if(this.page==1&&a==1){
                            this.battle.cardManagers[this.player].randomEffect(0,2,[0])
                            this.battle.cardManagers[this.player].randomEffect(0,2,[0])
                        }else if(this.page==3&&a==0){
                            this.harmMax(userCombatant,12)
                        }else if(this.page==3&&a==1){
                            this.battle.overlayManager.overlays[103][this.player].active=true
                            this.battle.overlayManager.overlays[103][this.player].activate([])
                            this.battle.overlayManager.overlays[103][this.player].args[1]=2
                        }else if(this.page==5&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Stunning\nSunlight',types.card),0,0)
                        }else if(this.page==5&&a==1){
                            this.battle.overlayManager.overlays[104][this.player].active=true
                            this.battle.overlayManager.overlays[104][this.player].activate([])
                            this.battle.overlayManager.overlays[104][this.player].args[1]=2
                        }
                    break
                    case 364:
                        if(this.page==0&&a==0){
                            this.battle.addCurrency(400,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Folly',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==1){
                            this.battle.addCurrency(400,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Manslaughter',types.card),0,constants.playerNumber+2)
                        }else if(this.page==0&&a==2){
                            this.battle.cardManagers[this.player].deck.add(findName('Corruption',types.card),0,0)
                        }
                    break
                    case 365:
                        if(this.page==0&&a==0){
                            userCombatant.gainMaxHP(5)
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].deck.add(findName('Toric\nToughness',types.card),0,0)
                        }else if(this.page==0&&a==2){
                            for(let a=0,la=3;a<la;a++){
                                this.battle.relicManager.addRandomRelic(this.player)
                            }
                            this.battle.cardManagers[this.player].deck.add(findName('Regret',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 366:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[218][this.player].active=true
                            this.battle.overlayManager.overlays[218][this.player].activate()
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[88][this.player].active=true
                            this.battle.overlayManager.overlays[88][this.player].activate()
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==0&&a==2){
                            this.battle.overlayManager.overlays[52][this.player].active=true
                            this.battle.overlayManager.overlays[52][this.player].activate()
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==2){
                            this.battle.cardManagers[this.player].deck.add(findName('Backfire',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 367:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Energy Down/2 Cost Down Per Turn',types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.harmMax(userCombatant,1)
                            this.battle.overlayManager.overlays[220][this.player].active=true
                            this.battle.overlayManager.overlays[220][this.player].activate()
                        }else if(this.page==0&&a==2){
                            this.battle.cardManagers[this.player].deck.add(findName('Purity',types.card),0,0)
                        }
                    break
                    case 368:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Void\nEmbrace',types.card),0,0)
                        }else if(this.page==0&&a==1){
                            this.harmMax(userCombatant,4)
                            this.battle.overlayManager.overlays[52][this.player].active=true
                            this.battle.overlayManager.overlays[52][this.player].activate()
                        }else if(this.page==0&&a==2){
                            this.battle.cardManagers[this.player].randomEffect(0,3,[0])
                            this.battle.overlayManager.overlays[52][this.player].active=true
                            this.battle.overlayManager.overlays[52][this.player].activate()
                        }
                    break
                    case 369:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(100,this.player)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal(`Currency Per Node`,types.relic)]}]])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(100,this.player)
                            this.battle.overlayManager.overlays[218][this.player].active=true
                            this.battle.overlayManager.overlays[218][this.player].activate()
                        }else if(this.page==0&&a==2){
                            this.battle.loseCurrency(100,this.player)
                            tempPage=floor(random(0,3))
                        }else if(this.page==4&&a==0){
                            this.battle.addCurrency(100,this.player)
                        }else if(this.page==5&&a==0){
                            this.battle.addCurrency(500,this.player)
                        }
                    break
                    case 370:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Billy Beatup',types.encounter)])
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(125,this.player)
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==1&&a==0){
                            this.battle.addCurrency(250,this.player)
                        }
                    break
                    case 371:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==0&&a==1){
                            this.battle.addCurrency(100,this.player)
                        }else if(this.page==0&&a==2){
                            this.battle.addCurrency(500,this.player)
                            this.battle.cardManagers[this.player].deck.add(findName('Guilt',types.card),0,constants.playerNumber+2)
                        }else if(this.page==1&&a==0){
                            this.battle.addCurrency(500,this.player)
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,10)
                            this.battle.cardManagers[this.player].trueAllGroupEffectArgs(65,[[10572,10762,11612]])
                        }
                    break
                    case 372:
                        if(this.page==0&&a==0){
                            this.battle.loseCurrency(50,this.player)
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==0&&a==1){
                            this.battle.loseCurrency(125,this.player)
                            this.battle.relicManager.addRandomRelic(this.player)
                        }else if(this.page==0&&a==2){
                            this.battle.relicManager.addRandomRelic(this.player)
                            if(floor(random(0,2))==0){
                                tempPage++
                            }
                        }else if(this.page==2&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }else if(this.page==4&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Shame',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 373:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,1])
                        }else if(this.page==0&&a==1&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==0&&a==2){
                            this.battle.relicManager.addRandomRelic(this.player)
                            this.battle.relicManager.addRandomRelic(this.player)
                            this.battle.relicManager.addRandomRelic(this.player)
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Orb Walker',types.encounter)])
                        }else if(this.page==2&&a==0){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,2,1])
                        }
                    break
                    case 374:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].randomEffect(0,52,[1])
                            this.battle.cardManagers[this.player].randomEffect(0,52,[1])
                            this.battle.addCurrency(25,this.player)
                        }else if(this.page==0&&a==1){
                            this.battle.cardManagers[this.player].randomEffect(0,52,[2])
                            this.battle.cardManagers[this.player].randomEffect(0,52,[2])
                            this.battle.addCurrency(25,this.player)
                        }else if(this.page==0&&a==2){
                            this.battle.cardManagers[this.player].randomEffect(0,21)
                            this.battle.cardManagers[this.player].randomEffect(0,21)
                            this.battle.addCurrency(25,this.player)
                        }
                    break
                    case 375:
                        if(this.page==0&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,4)
                            this.battle.overlayManager.overlays[9][this.player].active=true
                            this.battle.overlayManager.overlays[9][this.player].activate()
                        }else if(this.page==0&&a==2){
                            this.harm(userCombatant,8)
                            this.battle.overlayManager.overlays[6][this.player].active=true
                            this.battle.overlayManager.overlays[6][this.player].activate()
                        }
                    break
                    case 376:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[3][this.player].active=true
                            this.battle.overlayManager.overlays[3][this.player].activate([0,1,0])
                        }else if(this.page==0&&a==2){
                            userCombatant.heal(10)
                        }else if(this.page==1&&a==0){
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }else if(this.page==2&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('General Zaroff',types.encounter)])
                        }
                    break
                    case 377:
                        if(this.page==0&&a==0&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==0&&a==1){
                            this.harm(userCombatant,27)
                            this.battle.overlayManager.overlays[0][this.player].active=true
                            this.battle.overlayManager.overlays[0][this.player].activate([0,[{type:2,value:[findInternal('Click to Block',types.relic)]}]])
                        }else if(this.page==1&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }else if(this.page==2&&a==0){
                            this.battle.cardManagers[this.player].deck.add(findName('Minor\nInjury',types.card),0,constants.playerNumber+2)
                        }
                    break
                    case 378:
                        if(this.page==0&&a==0){
                            userCombatant.heal(9)
                            this.battle.overlayManager.overlays[5][this.player].active=true
                            this.battle.overlayManager.overlays[5][this.player].activate()
                        }else if(this.page==0&&a==1){
                            this.battle.overlayManager.overlays[49][this.player].active=true
                            this.battle.overlayManager.overlays[49][this.player].activate()
                        }
                    break
                    case 379:
                        if(this.page==0&&a==0){
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Monkey',types.encounter)])
                        }else if(this.page==0&&a==2){
                            this.battle.itemManager.loseItem(this.selection,this.player)
                        }else if(this.page>=1&&this.page<=2&&a==1){
                            this.battle.addCurrency(100,this.player)
                            transition.scene='battle'
                            this.battle.setupBattle(types.encounter[findName('Monkey Gangster',types.encounter)])
                        }else if(this.page==2&&a==0){
                            this.battle.loseCurrency(100,this.player)
                        }
                    break
                    case 380:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].randomEffect(0,52,[11])
                            this.battle.relicManager.addRandomRelic(this.player)
                        }else if(this.page==0&&a==1&&floor(random(0,4))==0){
                            tempPage++
                        }else if(this.page==2&&a==0){
                            this.harm(userCombatant,11)
                        }else if(this.page==3&&a==0){
                            this.battle.relicManager.addRandomRelic(this.player)
                        }
                    break
                    case 381:
                        if(this.page==0&&a==0){
                            this.battle.cardManagers[this.player].addRandomAbstract(0,0,0,0,0,[],[2])
                        }else if(this.page==0&&a==1){
                            this.battle.relicManager.addSetRelic(0,this.player)
                        }else if(this.page==0&&a==2&&floor(random(0,2))==0){
                            tempPage++
                        }else if(this.page==3&&a==0){
                            this.battle.relicManager.addSetRelic(0,this.player)
                            this.battle.relicManager.addSetRelic(0,this.player)
                        }
                    break
                    
                }
                if(!cut){
                    this.page=this.pages[this.page].link[a]+tempPage
                    if(this.page==-1){
                        this.complete=true
                    }else if(this.page==-2){
                        transition.trigger=true
                    }
                }
            break
        }
    }
    update(){
        for(let a=0,la=this.fade.length;a<la;a++){
            this.fade[a]=smoothAnim(this.fade[a],this.page==a,0,1,5)
        }
        this.primaryFade=smoothAnim(this.primaryFade,!this.complete,0,1,5)
    }
    onClick(){
        if(this.page>=0){
            for(let a=0,la=this.pages[this.page].option.length;a<la;a++){
                if(
                    pointInsideBox({position:inputs.rel},{position:{x:this.posKey,y:300+a*50},width:220,height:30})&&
                    !(a>0&&this.battle.relicManager.hasRelic(339,this.player))
                ){
                    this.selfCall(0,a)
                }
            }
            if(this.battle.relicManager.hasRelic(103,this.player)&&pointInsideBox({position:inputs.rel},{position:{x:this.posKey,y:35},width:120,height:40})){
                this.complete=true
            }
        }
    }
    onKey(key,code){
        if(this.page>=0){
            for(let a=0,la=this.pages[this.page].option.length;a<la;a++){
                if(
                    (int(key)-1==a||a==0&&code==ENTER)&&
                    !(a>0&&this.battle.relicManager.hasRelic(339,this.player))
                ){
                    this.selfCall(0,a)
                }
            }
            if(this.battle.relicManager.hasRelic(103,this.player)&&code==ENTER){
                this.complete=true
            }
        }
    }
}