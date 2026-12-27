function setup(){
    //createCanvas(windowWidth-50,windowHeight-50)
    createCanvas(windowWidth,windowHeight)
    setupConstants(0)
    setupGraphics()

    current=new battle(graphics.main,game.player)

    if(false){
        game.dev=true
        game.tooltip=false

            //game.diff=26
            //game.ascend=33

            /*stage.scene='tier'
            current.overlayManager=new overlayManager(current.layer,current,1)*/

        current.menu.combatant=[26]
        current.menu.deck=[-1]

            //variants.mtg=true

        if(variants.mtg){
            for(let a=0,la=current.menu.combatant.length;a<la;a++){
                current.setupMtgManaChoice(a)
                current.menu.mtg.manaChoice[a]=0
            }
        }
        current.startGame()

        transition.trigger=false

            //current.nodeManager.world=0

        stage.scene='battle'
        current.setupBattle(types.encounter[1])
        //current.setupBattle(types.encounter[findName('Testing',types.encounter)])


            /*stage.scene='histogram'
            graphics.test=15*/

            /*money(1000)
            quickNode(4)*/

            /*current.packManagers[0].packs[0].take()
            event(last(types.event).name)*/

            //fight('Admiral-Manager')

            //game.animRate=4

            /*current.packManagers[0].packs[0].take()
            current.packManagers[0].packs[1].take()
            current.packManagers[0].packs[2].take()
            current.cardManagers[0].deck.remove(0)
            current.cardManagers[0].deck.remove(0)
            current.cardManagers[0].deck.remove(2)
            current.cardManagers[0].deck.remove(2)
            current.cardManagers[0].deck.remove(4)
            current.cardManagers[0].deck.remove(5)*/

            //current.player=[1,2,3,4,5,6,7,8,9,10,11,12,13]
            //current.create()

            /*stage.scene='graphic'
            graphics.test=-1
            graphics.staticBackground.clear()

            current.player=current.menu.combatant
            current.players=current.player.length
            current.initialGraphics()
            setupBackground(graphics.test,graphics.staticBackground)*/

            //quickNode(3)
            
            /*transition.trigger=true
            transition.scene='perk'*/
            
            /*player(0).size=5
            player(0).offset.position.y+=300
            game.infoOff=true*/
            //player(0).goal.anim.direction+=180

            /*transition.trigger=true
            transition.scene='event'
            current.setupSpecificEvent(64)*/

            /*player(0).size=3
            player(0).goal.anim.direction=-30
            player(0).anim.direction=-30*/

            /*variants.mod=true
            for(let a=0,la=2;a<la;a++){
                current.modManager.addMod(285+a)
            }*/

            /*for(let a=0,la=1;a<la;a++){
                //current.relicManager.addRandomRelic(0)
                quickRelic(796+a,0)
                //quickRelic(types.relic.length-la+a,0)
            }*/
            //current.overlayManager.closeAll()

            //current.itemManager.addItemSlots(5,0)
            /*for(let a=0,la=1;a<la;a++){
                current.itemManager.addItem(179+a,0)
                //current.itemManager.addItem(types.item.length-la+a,0)
            }*/

            /*stage.scene='map'
            for(let a=0,la=3;a<la;a++){
                current.nodeManager.nextWorld()
            }*/

            //stage.scene='tier'
    }
}
function windowResized(){
    //resizeCanvas(windowWidth-50,windowHeight-50)
    resizeCanvas(windowWidth,windowHeight)
}