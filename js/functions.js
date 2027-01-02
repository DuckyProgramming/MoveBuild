/*
FRONT-FACING FUNCTION LISTING

checkDupes: finds cards that have the same exact name
checkDupeBaseLevels: finds cards that have the same level 1 (other than spec, with some exceptions)
checkDupeDoubleLevels: finds cards that have the same level 1 and 2 (other than spec, with some exceptions)
checkEvent: find events that have invalid joints
checkExists: finds unused attack ids
checkMislabel: finds cards with weird properties for their class
checkMtg: finds various bugs with the mtg versions of cards
checkMtgOld: deprecated version of the above
checkNonStandard: finds cards with abnormal specifications (e.g. "add a" instead of "add 1")
checkPast: checks past cards that have no modern analogue (unusable until a past cardset is loaded)
checkRepeats: finds card names that are substrings of other card names (deprecated)
checkReuse: finds cards that have the same attack id
checkReuseOld: deprecated version of the above
checkSpawns: finds enemy names in encounters that are invalid
checkTextWidth: checks relic texts that are too long to fit in the area
checkUnusedEncounter: finds enemy names that don't have an encounter associated with them
checkUnusedMod: finds enemy names that don't have a mod associated with them
checkUnnecessary: finds cards with reused attack ids
checkUnnecessaryDesc: finds cards with identical descriptions
checkUnnecessarySpec: finds cards with reused attack ids and a spec
checkZero: finds cards with 0 as an effect

outCosts: view costs by character
outClassCosts: view costs by character and class
outClass: view classes by character
outEncounter: view encounter listing
outEncounterOld: deprecated version of the above
outEvent: view event listing
outItem: view item listing
outItemCard: view number of cards that mention certain items
outListing: view listing of cards
outListingOld: deprecated version of the above
outMtg: view mtg colors by character
outMtgRelic: view relics that differ in rarity between their mtg and normal versions
outMtgSplit: view mtg neutral vs specific by character and rarity
outRelic: view relic listing
outSpec: view spec card number by character
outSpecList: view cards that have a specific spec
outText: view various combined text blocks on the console
outUniqueCards: view number of cards with distinct level 1 attack ids
outUniqueEffects: view number of attack ids that are used somewhere

saveCharIcon: saves character icons
saveItemIcon: saves item icons

testAttack: mass runs every attack of a specification to check for crashes

deque: custom class for some algorithms (unused actually lol)
*/
function isCyclic(obj){
	var seenObjects=[]
	function detect(obj){
		if(obj&&typeof obj=='object'){
			if(seenObjects.indexOf(obj)!=-1){
				return true
			}
			seenObjects.push(obj)
			for(var key in obj){
				if(obj.hasOwnProperty(key)&&detect(obj[key])){
					console.log(obj,'cycle at'+key)
					return true
		  		}
			}
		}
		return false
	}
	return detect(obj)
}
function isInt(value){
	return !isNaN(value)&&parseInt(Number(value))==value&&!isNaN(parseInt(value,10))
}
//mark systemic
function setupConstants(){
	constants.sqrt2=sqrt(2)
	constants.sqrt3=sqrt(3)
	constants.sqrt5=sqrt(5)
	constants.phi=0.5*sqrt(5)+0.5
}
function setupLayer(layer){
	layer.noStroke()
    layer.angleMode(DEGREES)
	layer.textAlign(CENTER,CENTER)
	layer.rectMode(CENTER)
	layer.colorMode(RGB,255,255,255,1)
}
function displayTransition(layer,transition){
	layer.noStroke()
	layer.fill(0)
	layer.rect(transition.anim*layer.width/4,layer.height/2,transition.anim*layer.width/2,layer.height)
	layer.rect(layer.width-transition.anim*layer.width/4,layer.height/2,transition.anim*layer.width/2,layer.height)
	layer.rect(layer.width/2,transition.anim*layer.height/4,layer.width,transition.anim*layer.height/2)
	layer.rect(layer.width/2,layer.height-max(transition.anim*layer.height/4,transition.bump.anim*10),layer.width,max(transition.anim*layer.height/2,transition.bump.anim*20))
	if(transition.anim<=0&&transition.trigger){
		switch(transition.scene){
			case `rest`: case `victory`: case `defeat`: case `stash`: case `bossstash`: case `event`: case `pack`: case `perk`:
				transition.loading=randin(types.loading)
			break
			default:
				transition.loading=``
			break
		}
	}
	layer.fill(255,transition.bump.anim*2)
	layer.textSize(12)
	layer.text(transition.loading,layer.width/2,layer.height-min(10,transition.anim*layer.height/2+transition.bump.anim*25-15))
	if(transition.trigger){
		switch(transition.scene){
			case `rest`: case `victory`: case `defeat`: case `stash`: case `bossstash`: case `event`: case `pack`: case `perk`:
				transition.bump.trigger=true
			break
			default:
				transition.bump.trigger=false
			break
		}
		if(transition.anim>=1.1){
			transition.trigger=false
			current.sceneChange(stage.scene,transition.scene)
			stage.scene=transition.scene
			if(transition.convert){
				transition.convert=false
				current.convert(stage.scene)
			}
			setTimeout(()=>{
				transition.bump.trigger=false
			},2500)
			switch(stage.scene){
				case 'title':
					graphics.staticBackground.clear()
					setupBackground(8,graphics.staticBackground)
				break
				case 'menu':
					graphics.staticBackground.clear()
					setupBackground(9,graphics.staticBackground)
				break
				case 'menu2':
					graphics.staticBackground.clear()
					setupBackground(10,graphics.staticBackground)
				break
				case 'variants':
					graphics.staticBackground.clear()
					setupBackground(11,graphics.staticBackground)
				break
				case 'custom':
					graphics.staticBackground.clear()
					setupBackground(12,graphics.staticBackground)
				break
				case 'tutorial':
					graphics.staticBackground.clear()
					setupBackground(13,graphics.staticBackground)
				break
				case 'collection':
					graphics.staticBackground.clear()
					setupBackground(14,graphics.staticBackground)
				break
				case 'query':
					graphics.staticBackground.clear()
					setupBackground(15,graphics.staticBackground)
				break
				case 'listQuery':
					graphics.staticBackground.clear()
					setupBackground(16,graphics.staticBackground)
				break
				case 'rest':
					graphics.staticBackground.clear()
					setupBackground(3,graphics.staticBackground)
				break
				case 'victory':
					graphics.staticBackground.clear()
					setupBackground(2,graphics.staticBackground)
				break
				case 'defeat':
					graphics.staticBackground.clear()
					setupBackground(1,graphics.staticBackground)
				break
				case 'stash':
					graphics.staticBackground.clear()
					setupBackground(4,graphics.staticBackground)
				break
				case 'bossstash':
					graphics.staticBackground.clear()
					setupBackground(6,graphics.staticBackground)
				break
				case 'pack':
					graphics.staticBackground.clear()
					setupBackground(7,graphics.staticBackground)
				break
				case 'perk':
					graphics.staticBackground.clear()
					setupBackground(0,graphics.staticBackground)
				break
				case 'event':
					graphics.staticBackground.clear()
					setupBackground(5,graphics.staticBackground)
				break
			}
		}else if(transition.anim<1.1){
			if(variants.speedmove){
				transition.anim=round(transition.anim*5+1)/5
			}else{
				transition.anim=round(transition.anim*10+1)/10
			}
		}
	}else if(transition.anim>0){
		if(variants.speedmove){
			transition.anim=round(transition.anim*5-1)/5
		}else{
			transition.anim=round(transition.anim*10-1)/10
		}
	}
	if(transition.bump.trigger){
		if(transition.bump.anim<1.1){
			transition.bump.anim=round(transition.bump.anim*10+1)/10
		}
	}else if(transition.bump.anim>0){
		transition.bump.anim=round(transition.bump.anim*10-1)/10
	}
}
function regTriangle(layer,x,y,radiusX,radiusY,direction){
	layer.triangle(x+lsin(direction)*radiusX,y+lcos(direction)*radiusY,x+lsin(direction+120)*radiusX,y+lcos(direction+120)*radiusY,x+lsin(direction+240)*radiusX,y+lcos(direction+240)*radiusY)
}
function regPoly(layer,x,y,sides,radiusX,radiusY,direction){
	layer.beginShape()
	for(k=0;k<sides;k++){
		layer.vertex(x+lsin(direction+k*360/sides)*radiusX,y+lcos(direction+k*360/sides)*radiusY)
	}
	layer.endShape(CLOSE)
}
function regPolyStellate(layer,x,y,sides,stellate,radiusX,radiusY,direction){
	layer.beginShape()
	for(k=0;k<sides;k++){
		layer.vertex(x+lsin(direction+k*360/sides*stellate)*radiusX,y+lcos(direction+k*360/sides*stellate)*radiusY)
	}
	layer.endShape(CLOSE)
}
function regPolyBroken(layer,x,y,sides,radiusX,radiusY,direction){
	layer.beginShape()
	for(k=0;k<sides;k++){
		layer.vertex(x+lsin(direction+(k-k%2*0.5)*360/sides)*radiusX,y+lcos(direction+(k-k%2*0.5)*360/sides)*radiusY)
	}
	layer.endShape(CLOSE)
}
function regPolyNudge(layer,x,y,sides,radiusX,radiusY,direction){
	layer.beginShape()
	for(k=0;k<sides;k++){
		layer.vertex(x+lsin(direction+k*360/sides)*radiusX,y+lcos(direction+k*360/sides)*radiusY-(k==0?0.5:0))
	}
	layer.endShape(CLOSE)
}
function regStar(layer,x,y,sides,radiusX,radiusY,radius2X,radius2Y,direction){
	layer.beginShape()
	for(k=0;k<sides*2;k++){
		layer.vertex(x+lsin(direction+k*180/sides)*(k%2==0?radiusX:radius2X),y+lcos(direction+k*180/sides)*(k%2==0?radiusY:radius2Y))
	}
	layer.endShape(CLOSE)
}
function regStarGear(layer,x,y,sides,gear,radiusX,radiusY,radius2X,radius2Y,direction){
	layer.beginShape()
	for(k=0;k<sides*(1+gear);k++){
		layer.vertex(x+lsin(direction+k*360/(1+gear)/sides)*(k%(1+gear)==0?radiusX:radius2X),y+lcos(direction+k*360/(1+gear)/sides)*(k%(1+gear)==0?radiusY:radius2Y))
	}
	layer.endShape(CLOSE)
}
function halfRegStar(layer,x,y,sides,radiusX,radiusY,radius2X,radius2Y,direction){
	layer.beginShape()
	for(k=0;k<sides*2+1;k++){
		layer.vertex(x+lsin(direction+k*90/sides)*(k%2==0?radiusX:radius2X),y+lcos(direction+k*90/sides)*(k%2==0?radiusY:radius2Y))
	}
	layer.endShape(CLOSE)
}
function regStarFlower(layer,x,y,sides,radiusX,radiusY,radius2X,radius2Y,direction){
	layer.beginShape()
	layer.vertex(x+lsin(direction)*radiusX,y+lcos(direction)*radiusY)
	for(k=0;k<sides;k++){
		layer.bezierVertex(
			x+lsin(direction+(k+1/6)*360/sides)*(radiusX*0.3+radius2X*0.7),y+lcos(direction+(k+1/6)*360/sides)*(radiusY*0.3+radius2Y*0.7),
			x+lsin(direction+(k+1/3)*360/sides)*(radiusX*0.1+radius2X*0.9),y+lcos(direction+(k+1/3)*360/sides)*(radiusY*0.1+radius2Y*0.9),
			x+lsin(direction+(k+0.5)*360/sides)*radius2X,y+lcos(direction+(k+0.5)*360/sides)*radius2Y
		)
		layer.bezierVertex(
			x+lsin(direction+(k+2/3)*360/sides)*(radiusX*0.1+radius2X*0.9),y+lcos(direction+(k+2/3)*360/sides)*(radiusY*0.1+radius2Y*0.9),
			x+lsin(direction+(k+5/6)*360/sides)*(radiusX*0.3+radius2X*0.7),y+lcos(direction+(k+5/6)*360/sides)*(radiusY*0.3+radius2Y*0.7),
			x+lsin(direction+(k+1)*360/sides)*radiusX,y+lcos(direction+(k+1)*360/sides)*radiusY
		)
	}
	layer.endShape(CLOSE)
}
function diamond(layer,x,y,width,height,direction){
	layer.quad(x-width*lcos(direction),y-width*lsin(direction),x-height*lsin(direction),y-height*lcos(direction),x+width*lcos(direction),y+width*lsin(direction),x+height*lsin(direction),y+height*lcos(direction))
}
function pentagon(layer,x1,y1,x2,y2,x3,y3,x4,y4,x5,y5){
	layer.beginShape()
	layer.vertex(x1,y1)
	layer.vertex(x2,y2)
	layer.vertex(x3,y3)
	layer.vertex(x4,y4)
	layer.vertex(x5,y5)
	layer.endShape(CLOSE)
}
function hexagon(layer,x1,y1,x2,y2,x3,y3,x4,y4,x5,y5,x6,y6){
	layer.beginShape()
	layer.vertex(x1,y1)
	layer.vertex(x2,y2)
	layer.vertex(x3,y3)
	layer.vertex(x4,y4)
	layer.vertex(x5,y5)
	layer.vertex(x6,y6)
	layer.endShape(CLOSE)
}
function plus(layer,size){
	layer.line(-size,-size*4,size,-size*4)
	layer.line(-size,-size*4,-size,-size)
	layer.line(size,-size*4,size,-size)
	layer.line(-size,size*4,size,size*4)
	layer.line(-size,size*4,-size,size)
	layer.line(size,size*4,size,size)
	layer.line(-size*4,-size,-size*4,size)
	layer.line(-size*4,-size,-size,-size)
	layer.line(-size*4,size,-size,size)
	layer.line(size*4,-size,size*4,size)
	layer.line(size*4,-size,size,-size)
	layer.line(size*4,size,size,size)
}
function flower(layer,size,color,width,height,fade,extent){
	layer.push()
	layer.scale(size)
	layer.strokeWeight(0.6)
	layer.strokeJoin(ROUND)
	for(let a=0,la=extent;a<la;a++){
		for(let b=0,lb=5;b<lb;b++){
			layer.fill(...mergeColor(color[0],color[1],a/la),fade)
			layer.stroke(...mergeColor(color[0],color[1],a/la),fade)
			if(a<la/2){
				layer.beginShape()
				layer.vertex(0,0)
				layer.bezierVertex(-width[0]*(1-a/la*2),-30,-width[1]*(1-a/la*2),-40,-width[2],-70)
				layer.vertex(-width[2]*(1-(a+1)/la*2),-height[0])
				layer.endShape(CLOSE)
			}
			layer.rotate(-72)
			layer.beginShape()
			layer.vertex(0,0)
			layer.bezierVertex(width[0],-30,width[1],-40,width[2],-70)
			if(a>=la/2){
				layer.vertex(width[2]*(-1+a/la*2),-height[0])
				layer.bezierVertex(width[1]*(-1+a/la*2),-40,width[0]*(-1+a/la*2),-30,0,0)
			}else{
				layer.vertex(0,-height[0])
			}
			layer.endShape(CLOSE)
		}
	}
	layer.noStroke()
	layer.fill(...color[2],fade)
	for(let a=0,la=5;a<la;a++){
		layer.rotate(60)
		layer.quad(0,-4,width[3],-16,0,-24,-width[3],-16)
		layer.rotate(12)
	}
	layer.fill(...color[3],fade)
	layer.ellipse(0,0,12,12)
	layer.pop()
}
function crystalFlower(layer,size,direction,color,width,height,fade){
	layer.push()
	layer.scale(size)
    layer.rotate(direction)
    for(let a=0,la=5;a<la;a++){
        for(let b=0,lb=100;b<lb;b++){
            layer.fill(...mergeColor(color[0],color[1],1-b/lb),fade)
            layer.beginShape()
            layer.vertex(0,0)
            layer.bezierVertex(-width[0]*(1-b/lb),-15*(1-b/lb),-width[0]*(1-b/lb),-55*(1-b/lb),-width[1]*(1-b/lb),-70*(1-b/lb))
            layer.vertex(0,-height[0]*(1-0.75*b/lb))
            layer.endShape(CLOSE)
        }
        layer.rotate(-72)
        for(let b=0,lb=100;b<lb;b++){
            layer.fill(...mergeColor([216,112,124],[247,225,225],1-b/lb),fade)
            layer.beginShape()
            layer.vertex(0,0)
            layer.bezierVertex(width[0]*(1-b/lb),-15*(1-b/lb),width[0]*(1-b/lb),-55*(1-b/lb),width[1]*(1-b/lb),-70*(1-b/lb))
            layer.vertex(0,-height[0]*(1-0.75*b/lb))
            layer.endShape(CLOSE)
        }
    }
    layer.fill(...color[2],fade)
    for(let a=0;a<5;a++){
        layer.rotate(60)
        layer.quad(0,-4,width[2],-16,0,-24,-width[2],-16)
        layer.rotate(12)
    }
    layer.fill(...color[3],fade)
    layer.ellipse(0,0,12,12)
    layer.pop()
}
function mergeColor(color1,color2,value){
	return value==0?color1:value==1?color2:[color1[0]*(1-value)+color2[0]*value,color1[1]*(1-value)+color2[1]*value,color1[2]*(1-value)+color2[2]*value]
}
function mergeColor3(color1,color2,color3){
	return [(color1[0]+color2[0]+color3[0])/3,(color1[1]+color2[1]+color3[1])/3,(color1[2]+color2[2]+color3[2])/3]
}
function upColor(color,value,key){
	return [color[0]+value*key[0],color[1]+value*key[1],color[2]+value*key[2]]
}
function flipColor(color){
	return [255-color[0],255-color[1],255-color[2]]
}
function RGBtoHSV(r,g,b){
	let minV=min(r,g,b)
	let maxV=max(r,g,b)
    let h,s=0
    let v=maxV
	let delta=maxV-minV
	if(maxV!=0&&delta!=0){
		s=delta/maxV
		if(r==maxV){
			h=(g-b)/delta
		}else if(g==maxV){
			h=2+(b-r)/delta
		}else{
			h=4+(r-g)/delta
		}
        h*=60
        if(h<0){
            h+=360
        }
    }else{
		s=0
		h=-1
	}
    return [h,s,v]
}
function HSVtoRGB(h,s,v){
	let i,f,p,q,t,r,g,b=0
	if(s==0){
		r,g,b=v
	}else{
		h/=60
		i=floor(h)
		f=h-i
		p=v*(1-s)
		q=v*(1-s*f)
		t=v*(1-s*(1-f))
		switch(i){
			case 0:
				r=v
				g=t
				b=p
			break
			case 1:
				r=q
				g=v
				b=p
			break
			case 2:
				r=p
				g=v
				b=t
			break
			case 3:
				r=p
				g=q
				b=v
			break
			case 4:
				r=t
				g=p
				b=v
			break
			default:
				r=v
				g=p
				b=q
			break
		}
	}
    return [r,g,b]
}
function mergeColorHSV(color1,color2,value){
	let color1f=RGBtoHSV(color1[0],color1[1],color1[2])
	let color2f=RGBtoHSV(color2[0],color2[1],color2[2])
    if(abs(color1f[0]-color2f[0])<90){
        return HSVtoRGB(color1f[0]*(1-value)+color2f[0]*value,color1f[1]*(1-value)+color2f[1]*value,color1f[2]*(1-value)+color2f[2]*value)
    }else if(color2f[0]>color1f[0]){
        return HSVtoRGB((color1f[0]*(1-value)+(color2f[0]-360)*value+360)%360,color1f[1]*(1-value)+color2f[1]*value,color1f[2]*(1-value)+color2f[2]*value)
    }else if(color2f[0]<color1f[0]){
        return HSVtoRGB((color1f[0]*(1-value)+(color2f[0]+360)*value)%360,color1f[1]*(1-value)+color2f[1]*value,color1f[2]*(1-value)+color2f[2]*value)
    }
}
function toggle(bool){
	return bool?false:true
}
function last(array){
    return array[array.length-1]
}
function lastKey(array,key){
    return array[array.length-key]
}
function bezierArc(x,y,width,height,angle1,angle2){
	let x1=x+lsin(angle1)*width/2
	let y1=y-lcos(angle1)*height/2
	let x2=x+lsin(angle2)*width/2
	let y2=y-lcos(angle2)*height/2
	let ax=x1-x
	let ay=y1-y
	let bx=x2-x
	let by=y2-x
	q1=ax**2+ay**2
	q2=q1+ax*bx+ay*by
	k2=4/3*(sqrt(2*q1*q2)-q2)/(ax*by-ay*bx)
	x3=xc+ax-k2*ay
	y3=yc+ay+k2*ax
	x4=xc+bx+k2*by
	y4=yc+by-k2*bx
	return [x1,y1,x3,y3,x4,y4,x2,y2]
}
function sign(value){
	return value<0?-1:1
}
function pointInsideBox(point,box){
	if(point==undefined||box==undefined){
		throw new Error('failed pointInsideBox')
	}
	return point.position.x>box.position.x-box.width/2&&point.position.x<box.position.x+box.width/2&&point.position.y>box.position.y-box.height/2&&point.position.y<box.position.y+box.height/2
}
function arrayPurge(array,purge){
	let base=copyArray(array)
	for(let a=0,la=array.length;a<la;a++){
		for(let b=0,lb=purge.length;b<lb;b++){
			if(array[a]==purge[b]){
				array.splice(a,1)
				a--
				la--
				b=lb
			}
		}
	}
	return base
}
function occurences(array,item){
	let total=0
	for(let a=0,la=array.length;a<la;a++){
		if(array[a]==item){
			total++
		}
	}
	return total
}
function arrayIncludes(array,includes){
	for(let a=0,la=array.length;a<la;a++){
		let lb=includes.length
		for(let b=0;b<lb;b++){
			if(includes[b]!=array[a][b]){
				lb=0
			}
		}
		if(lb>0){
			return true
		}
	}
	return false
}
function arrayCompare(array1,array2){
	if(array1.length!=array2.length){
		return false
	}
	for(let a=0,la=array1.length;a<la;a++){
		if(array1[a]!=array2[a]){
			return false
		}
	}
	return true
}
function arrayCompareLoose(array1,array2){
	for(let a=0,la=array1.length;a<la;a++){
		if(!array2.includes(array1[a])){
			return false
		}
	}
	return true
}
function calculateEffect(effect,user,type,player,relicManager,variant,args){
	switch(type){
		case 0: case 2: case 5: case 7: case 8: case 10: case 11: case 12: case 13: case 20: case 22:
			let damage=effect
			let bonus=0
			let totalStr=0
			if(variant&&args[0]&&relicManager.hasRelic(50,player)){
				bonus+=2
			}
			if(variant&&args[1]&&user.status.main[76]>0){
				bonus+=user.status.main[76]
			}
			if(variant&&args[2]&&user.status.main[166]>0){
				bonus+=user.status.main[166]
			}
			//if(variant&&args[3]&&user.status.main[340]>0){
			if(variant&&args[3]&&user.status.main[890]>0){
				bonus+=user.status.main[890]
			}
			if(variant&&args[4]&&user.status.main[402]!=0){
				bonus+=user.status.main[402]
			}
			if(variant&&args[4]&&user.status.main[1086]!=0){
				bonus+=user.status.main[1086]
			}
			if(variant&&args[6]&&user.status.main[403]>0){
				bonus+=user.status.main[403]
			}
			if(variant&&args[7]&&user.status.main[404]>0){
				bonus+=user.status.main[404]
			}
			if(variant&&args[8]&&user.status.main[413]>0){
				bonus+=user.status.main[413]
			}
			if(variant&&args[9]&&user.status.main[544]>0){
				bonus+=user.status.main[544]
			}
			if(variant&&args[10]&&user.status.main[797]>0){
				bonus+=user.status.main[797]
			}
			//if(variant&&args[11]&&user.status.main[890]>0){
			if(variant&&args[11]&&user.status.main[340]>0){
				bonus+=user.status.main[340]
			}
			if(variant&&args[12]=='Old\nRiptide'&&user.status.main[1041]>0){
				bonus+=user.status.main[1041]
			}
			if(variant&&args[12]=='Riptide'&&user.status.main[1060]>0){
				damage+=user.status.main[1060]
			}
			if(user.status.main[12]!=0&&type!=22){
				bonus+=user.status.main[12]*max(1+user.status.main[838]*0.1+user.status.main[839]*0.1,0.2)
			}
			if(user.status.main[40]>0){
				bonus+=user.status.main[40]
			}
			if(user.status.main[186]>0){
				bonus+=user.status.main[186]
			}
			if(user.status.main[75]>0){
				bonus-=user.status.main[75]
			}
			if(user.status.main[175]>0){
				bonus-=user.status.main[175]
			}
			if(user.status.main[231]>0){
				bonus+=user.status.main[231]
			}
			if(user.status.main[236]>0&&effect<=10){
				bonus+=user.status.main[236]
			}
			if(user.status.main[264]>0){
				bonus-=user.status.main[264]
			}
			if(user.status.main[353]>0){
				bonus+=user.status.main[353]
			}
			if(user.status.main[6]!=0){
				totalStr+=user.status.main[6]
			}
			if(user.status.main[17]!=0){
				totalStr+=user.status.main[17]
			}
			if(user.status.main[163]!=0){
				totalStr+=user.status.main[163]
			}
			if(user.status.main[195]!=0){
				totalStr+=user.status.main[195]
			}
			if(user.status.main[984]>0&&user.faith!=0){
				totalStr+=user.faith
			}
			if(user.status.main[985]>0&&user.caffeine!=0){
				totalStr+=user.caffeine
			}
			if(totalStr>0){
				damage*=1+totalStr*0.1
				bonus*=1+totalStr*0.1
			}else if(totalStr<0){
				damage*=max(0.2,1+totalStr*0.1)
				bonus*=max(0.2,1+totalStr*0.1)
			}
			if(user.status.main[0]>0){
				damage*=2
				bonus*=2
			}
			if(user.status.main[8]>0&&user.status.main[779]<=0){
				damage*=(user.battle.modded(213)&&user.id<user.battle.players?0:user.status.main[381]>0?1.25:0.75)**(1+user.status.main[859]/100)
				bonus*=(user.battle.modded(213)&&user.id<user.battle.players?0:user.status.main[381]>0?1.25:0.75)**(1+user.status.main[859]/100)
			}
			if(user.status.main[82]>0){
				damage*=2
				bonus*=2
			}
			if(user.status.main[154]>0){
				damage*=3
				bonus*=3
			}
			if(user.status.main[159]>0){
				damage*=1.5
				bonus*=1.5
			}
			if(user.status.main[198]>0){
				damage/=2
				bonus/=2
			}
			if(user.status.main[201]>0){
				damage=damage*2-1
				bonus*=2
			}
			if(user.status.main[216]>0){
				damage=damage*1.5+1
				bonus*=1.5
			}
			if(user.status.main[238]>0&&effect%2==1){
				damage*=2
				bonus*=2
			}
			if(user.status.main[239]>0&&effect<=10){
				damage*=2
				bonus*=2
			}
			if(user.status.main[242]>0&&effect>=20){
				damage*=2
				bonus*=2
			}
			if(user.status.main[271]>0){
				damage*=0.75
				bonus*=0.75
			}
			if(user.status.main[215]>0){
				damage=0
				bonus=0
			}
			if(user.status.main[301]>0){
				damage*=2
				bonus*=2
			}
			if(user.status.main[320]>0){
				damage*=2
				bonus*=2
			}
			if(user.status.main[357]>0){
				damage=0
				bonus=0
			}
			if(user.status.main[363]>0){
				damage*=2
				bonus*=2
			}
			if(args[4]&&user.status.main[975]!=0){
				damage*=2
				bonus*=2
			}
			if(user.stance==1){
				damage*=user.status.main[478]>0?3:2
				bonus*=user.status.main[478]>0?3:2
			}
			if(user.stance==4&&user.status.main[1019]<=0){
				damage*=user.status.main[1026]>0?1/3:0.5
				bonus*=user.status.main[1026]>0?1/3:0.5
			}
			if(user.stance==5){
				damage*=3
				bonus*=3
			}
			switch(type){
				case 0: case 22: return damage==effect&&bonus==0?tennify(effect):tennify(effect)+`(${tennify(damage+bonus)})`
				case 2: return (damage==effect?(effect==1?``:tennify(effect))+'X':tennify(effect)+`(${tennify(damage)})X`)+(bonus>0?`(+${tennify(bonus)})`:``)
				case 5: return (damage==effect?(effect==1?``:tennify(effect))+'XX':tennify(effect)+`(${tennify(damage)})XX`)+(bonus>0?`(+${tennify(bonus)})`:``)
				case 7: return effect==1?(damage==effect?`Combo`:`1(${tennify(damage)})*Combo`):(damage==effect?tennify(effect)+'*Combo':tennify(effect)+`(${tennify(damage)})*Combo`)
				case 8: return effect==1?(damage==effect&&bonus==0?tennify(effect)+'1*Combo':tennify(effect)+`1(${tennify(damage)})*Combo`)+(bonus>0?`(+${tennify(bonus)})`:``):(damage==effect&&bonus==0?tennify(effect)+'*Combo':tennify(effect)+`(${tennify(damage)})*Combo`)+(bonus>0?`(+${tennify(bonus)})`:``)
				case 10: return damage==effect?tennify(effect):tennify(effect)+`(${tennify(damage)})`
				case 11: return (damage==effect?(effect==1?``:`${tennify(effect)}`)+'X':tennify(effect)+`(${tennify(damage)})X`)
				case 12: return effect==1?(damage==effect?'Mantra':`1(${tennify(damage)})*Mantra`):(damage==effect?tennify(effect)+'*Mantra':tennify(effect)+`(${tennify(damage)})*Mantra`)
				case 13: return effect==1?(damage==effect?'':`1(${tennify(damage)})*`):(damage==effect?tennify(effect)+'*':tennify(effect)+`(${tennify(damage)})*`)
				case 20: return (damage==effect?(effect==1?``:tennify(effect))+'XY':tennify(effect)+`(${tennify(damage)})XY`)+(bonus>0?`(+${tennify(bonus)})`:``)

			}
		case 1: case 3: case 6: case 14: case 15: case 16: case 21:
			let block=effect
			let bonusB=0
			let totalDex=0
			if(variant&&args[5]&&user.status.main[585]!=0){
				bonusB+=user.status.main[585]
			}
			if(variant&&args[5]&&user.status.main[1087]!=0){
				bonusB+=user.status.main[1087]
			}
			if(variant&&args[9]&&user.status.main[544]>0){
				bonusB+=user.status.main[544]
			}
			if(variant&&args[10]&&user.status.main[797]>0){
				bonusB+=user.status.main[797]
			}
			if(user.status.main[827]!=0){
				bonusB+=user.status.main[827]*max(1+user.status.main[838]*0.1+user.status.main[839]*0.1,0.2)
			}
			if(user.status.main[168]>0){
				bonusB+=user.status.main[168]
			}
			if(user.status.main[185]>0){
				bonusB+=user.status.main[185]
			}
			if(user.status.main[187]>0){
				bonusB-=user.status.main[187]
			}
			if(user.status.main[7]!=0){
				totalDex+=user.status.main[7]
			}
			if(user.status.main[18]!=0){
				totalDex+=user.status.main[18]
			}
			if(user.status.main[984]>0&&user.faith>0){
				totalDex+=user.faith
			}
			if(user.status.main[985]>0&&user.caffeine>0){
				totalDex+=user.caffeine
			}
			if(totalDex>0){
				block*=1+totalDex*0.1
			}else if(totalDex<0){
				block*=max(0.2,1+totalDex*0.1)
			}
			if(user.status.main[9]>0&&user.status.main[779]<=0){
				block*=user.battle.modded(217)&&user.id<user.battle.players?0:0.75
			}
			if(user.status.main[16]>0&&!relicManager.hasRelic(633,player)){
				block=0
			}
			if(user.status.main[65]>0){
				block*=2
			}
			if(user.status.main[138]>0){
				block*=3
			}
			if(user.status.main[160]>0){
				block*=1.5
			}
			if(user.status.main[273]>0){
				block=0
			}
			if(args[5]&&user.status.main[976]!=0){
				block*=2
			}
			block=float(tennify(block))
			switch(type){
				case 1: return block==effect&&bonusB==0?tennify(effect):tennify(effect)+`(${tennify(block+bonusB)})`
				case 3: return (block==effect?(effect==1?``:tennify(effect))+'X':(effect==1?``:tennify(effect))+`(${tennify(block)})X`)+(bonusB>0?`(+${tennify(bonusB)})`:``)
				case 6: return effect==1?(block==effect?'Combo':`1(${tennify(block)})*Combo`):(block==effect?tennify(effect)+'*Combo':tennify(effect)+`(${tennify(block)})*Combo`)
				case 14: return block==effect?tennify(effect):tennify(effect)+`(${tennify(block)})`
				case 15: return effect==1?(block==effect?'':`1(${tennify(block)})*`):(block==effect?tennify(effect)+'*':tennify(effect)+`(${tennify(block)})*C`)
				case 16: return (block==effect?(effect==1?``:tennify(effect))+'X':tennify(effect)+`(${tennify(block)})X`)
				case 21: return (block==effect?(effect==1?``:tennify(effect))+'XX':(effect==1?``:tennify(effect))+`(${tennify(block)})XX`)+(bonusB>0?`(+${tennify(bonusB)})`:``)

			}
		case 4: case 9:
			let health=effect
			if(relicManager.hasRelic(53,player)){
				health*=1.5
			}
			if(relicManager.hasRelic(284,player)){
				health*=0.5
			}
			health=float(tennify(health))
			switch(type){
				case 4: return health==effect?tennify(effect):tennify(effect)+`(${tennify(health)})`
				case 9: return health==effect?(effect==1?``:tennify(effect))+`X`:tennify(effect)+`(${tennify(health)})X`
			}
		case 17: case 18:
			let barrier=effect
			let bonusBA=0
			let totalDexBA=0
			if(user.status.main[7]!=0){
				totalDexBA+=user.status.main[7]
			}
			if(user.status.main[18]!=0){
				totalDexBA+=user.status.main[18]
			}
			if(totalDexBA>0){
				barrier*=1+totalDexBA*0.1
			}else if(totalDexBA<0){
				barrier*=max(0.2,1+totalDexBA*0.1)
			}
			barrier=tennify(barrier)
			switch(type){
				case 17: return barrier==effect&&bonusBA==0?tennify(effect):tennify(effect)+`(${tennify(barrier+bonusBA)})`
				case 18: return (barrier==effect?(effect==1?``:tennify(effect))+'X':(effect==1?``:tennify(effect))+`(${tennify(barrier)})X`)+(bonusBA>0?`(+${tennify(bonusBA)})`:``)

			}
		case 19:
			let range=effect
			if(variant&&args[0]&&user.status.main[407]>0){
				range+=user.status.main[407]
			}
			if(variant&&args[5]&&user.status.main[412]>0){
				range+=user.status.main[412]
			}
			if(variant&&args[6]&&user.status.main[411]>0){
				range+=user.status.main[411]
			}
			return range==effect?`${effect}`:`${effect}(${range})`
		case 23:
			let num=effect
			let bonus23=0
			if(variant&&args[12]=='Divination'&&user.status.main[1040]>0){
				bonus23+=user.status.main[1040]
			}
			if(variant&&args[12]=='Divine\nWind'&&user.status.main[1078]>0){
				bonus23+=user.status.main[1078]
			}
			return bonus23!=0?`${num} (${num+bonus23})`:num
	}
}
function calculateIntent(effect,user,type){
	return calculateEffect(effect,user,type,-1,constants.disabledRelicManager,false,[])
}
function intentDescription(attack,user,info){
	try{
		switch(attack.type){
			case 1: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 1-1`
			case 2: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nRange 1-1`
			case 3: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile\nRange 1-1`
			case 4: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block`
			case 5: return `Add ${info?attack.effect[0]:'?'} ${info?attack.effect[1].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[0])}`
			case 6: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 1-2`
			case 7: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile\nRange 1-2`
			case 8: return `Add ${info?attack.effect[0]:'?'} ${info?attack.effect[1].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[0])}\nRange 1-2`
			case 9: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nRange 1-1`
			case 10: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block to All Enemies`
			case 11: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 5 Times\nRange 1-1`
			case 12: case 80: case 115: case 161: case 165: case 245: case 283: case 362: case 425: case 529:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 1-6\nNo Movement`
			case 13: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nIf Unblocked,\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-1`
			case 14: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nIf Unblocked,\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-2`
			case 15: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Weak\nRange 1-2`
			case 16: case 416:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nin All Directions\nRange 1-1`
			case 17: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nin All Directions\nTargets Cannot Move\nFor ${info?attack.effect[1]:`?`} Turn${pl(attack.effect[1])}\nRange 1-1`
			case 18: return `Gain ${info?attack.effect[0]:`?`} Strength`
			case 19: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nRange 1-2`
			case 20: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nRange 1-2`
			case 21: return `Do Nothing`
			case 22: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-1`
			case 23: return `Apply ${info?attack.effect[0]:`?`} Weak\nRange 1-1`
			case 24: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Bleed\nRange 1-2`
			case 25: return `Heal ${info?calculateIntent(attack.effect[0],user,4):`?`} Health\nFor All Enemies`
			case 26: return `All Enemies\nGain ${info?attack.effect[0]:`?`} Strength`
			case 27: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Frail\nRange 1-2`
			case 28: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nRange 1-2`
			case 29: return `Add ${info?attack.effect[0]:`?`} Block\nRetain Block\nFor 1 Turn`
			case 30: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?calculateIntent(attack.effect[1],user,1):`?`} Block\nRange 1-2`
			case 31: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nRange 1-1`
			case 32: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-2`
			case 33: return `Apply ${info?attack.effect[0]:`?`} Weak\nRange 1-2`
			case 34: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nGain 1 Combo Per Hit\nRange 1-1`
			case 35: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile\nGain 1 Combo\nRange 1-1`
			case 36: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nGain 1 Combo Per Hit\nIf Unblocked,\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-1`
			case 37: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage+${info?calculateIntent(attack.effect[1],user,0):`?`}*Combo\nRange 1-1`
			case 38: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 1-6`
			case 39: return `Spawn ${info?attack.effect[0]:`?`} ${info?attack.effect[1]+(attack.effect[1]=='Glitch'&&attack.effect[0]!=1?`e`:``)+pl(attack.effect[0]):`?`}`
			case 40: return `Create ${info?attack.effect[0]:`?`} Landmine${pl(attack.effect[0])}`;
			case 41: return `Create ${info?attack.effect[0]:`?`} Spike${pl(attack.effect[0])}`;
			case 42: return `Create ${info?attack.effect[0]:`?`} Trenche${pl(attack.effect[0])}`;
			case 43: return `Create Target Zone\nfor ${info?attack.effect[0]:`?`} Damage`
			case 44: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Bleed\n3 Tiles Wide\nRange 1-2`
			case 45: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nRange 1-6`
			case 46: return `Create Target Line\nfor ${info?attack.effect[0]:`?`} Damage`
			case 47: case 173:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nRange 1-6\nNo Movement`
			case 48: return `Add ${info?attack.effect[0]:`?`} Block\nRetain Block\nFor 2 Turns`
			case 49: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nRange 1-6\nNo Movement`
			case 50: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTarget Cannot Gain\nBlock for ${info?attack.effect[1]:``} Turn${pl(attack.effect[1])}\nRange 1-6\nNo Movement`
			case 51: return `Create ${info?attack.effect[0]:`?`} Trap${pl(attack.effect[0])}`;
			case 52: return `Create ${info?attack.effect[0]:`?`} Slime Tile${pl(attack.effect[0])}`;
			case 53: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\n3 Tiles Wide\nRange 1-2`
			case 54: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nin All Directions\nRange 1-1`
			case 55: return `Apply ${info?attack.effect[0]:`?`} Weak\nin All Directions\nRange 1-2`
			case 56: return `Create ${info?attack.effect[0]:`?`} Shield Particle${pl(attack.effect[0])}`
			case 57: return `Gain Block Equal\nto Health of\nShield Particles`
			case 58: return `Apply ${info?attack.effect[0]:`?`} Bleed\nRange 1-1`
			case 59: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nRange 1-6`
			case 60: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\n3 Tiles Wide\nRange 1-1`
			case 61: return `Apply ${info?attack.effect[0]:`?`} Frail\nRange 1-2`
			case 62: return `Apply ${info?attack.effect[0]:`?`} Vulnerable\nRange 1-2`
			case 63: return `All Enemies\nGain ${info?attack.effect[0]:`?`} Dexterity`
			case 64: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nIgnore Block\nRange 1-1`
			case 65: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block to All Enemies\nAll Enemies Retain Block\nFor 1 Turn`
			case 66: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-2`
			case 67: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nSteal ${info?attack.effect[1]:`?`} Currency\nRange 1-2`
			case 68: return `Leave Battle`
			case 69: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\n3 Tiles Wide\nRange 1-1`
			case 70: return `Heal ${info?calculateIntent(attack.effect[0],user,4):`?`} Health\nFor Core`
			case 71: case 546:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 1-3`
			case 72: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nGain ${info?attack.effect[1]:`?`} Strength`
			case 73: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-3`
			case 74: return `Add ${info?attack.effect[0]:'?'} ${info?attack.effect[1].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[0])}\nUpgrade All ${info?attack.effect[1].replace(/(\r\n|\n|\r)/gm,' '):'?'}s`
			case 75: return `Create Currency on All Tiles`
			case 76: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nIf Unblocked,\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-2`
			case 77: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 4 Times\nRange 1-2`
			case 78: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nBetween Self and\nOther Bronze Orbs`
			case 79: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 1-3`
			case 81: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-6\nNo Movement`
			case 82: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nIf Unblocked,\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\n3 Tiles Wide\nRange 1-1`
			case 83: case 463:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-6`
			case 84: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Weak\n3 Tiles Wide\nRange 1-1`
			case 85: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n2 Tiles Forward,\n1 Tile to the Side,\nor 1 Tile Diagonally`
			case 86: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n2 Tiles Forward,\n1 Tile to the Side,\nor 1 Tile Diagonally`
			case 87: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile\nin All Directions\nRange 1-1`
			case 88: return `You Cannot Move\nFor ${info?attack.effect[0]:`?`} Turn${pl(attack.effect[0])}`
			case 89: case 145: case 338:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nIf Unblocked,\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-6\nNo Movement`
			case 90: case 235:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile\nRange 1-6\nNo Movement`
			case 91: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-6\nNo Movement`
			case 92: return `Draw ${info?attack.effect[0]:`?`} Less\nCard${pl(attack.effect[0])} Next Turn`
			case 93: return `Target Loses ${info?attack.effect[0]:`?`} ${variants.mtg?`Random Mana`:`Energy`}`
			case 94: return `Apply ${info?attack.effect[0]:`?`} Anti-Control`
			case 95: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 4 Times\n3 Tiles Wide\nRange 1-1`
			case 96: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPulls at Range 2\nRange 1-2`
			case 97: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nPush 1 Tile\nRange 1-1`
			case 98: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile\nRange 1-6`
			case 99: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nRange 1-3`
			case 100: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 1-4`
			case 101: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 4 Times\nRange 1-1`
			case 102: return `Add ${info?attack.effect[0]:`?`} Block\nRetain Block\nFor 3 Turns`
			case 103: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nApply ${info?attack.effect[1]:`?`} Weak\nRange 1-1`
			case 104: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\n3 Tiles Wide\nRange 1-1`
			case 105: return `Add ${info?attack.effect[0]:'?'} ${info?attack.effect[1].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[0])}\n3 Tiles Wide\nRange 1-2`
			case 106: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush to End\nRange 1-6`
			case 107: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nGain ${info?attack.effect[1]:`?`} Strength\nRange 1-2`
			case 108: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nCounter ${info?calculateIntent(attack.effect[1],user,0):`?`}`
			case 109: return `Heal ${info?calculateIntent(attack.effect[0],user,4):`?`} Health`
			case 110: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nRetain Block\nFor 1 Turn\nCounter ${info?calculateIntent(attack.effect[1],user,0):`?`}`
			case 111: return `Gain ${info?attack.effect[0]:`?`} Metallicize`
			case 112: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nGain ${info?attack.effect[1]:`?`} Strength\nRange 1-2`
			case 113: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nHeal ${info?calculateIntent(attack.effect[0],user,4):`?`} Health\nRange 1-1`
			case 114: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Frail\n3 Tiles Wide\nRange 1-1`
			case 116: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nMove 1 Tile Away\nRange 1-1`
			case 117: return `Move to End of Board,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nto All Targets and Swap`
			case 118: case 236:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nRange 1-6\nNo Movement`
			case 119: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nDraw ${info?attack.effect[1]:`?`} Less\nCard${pl(attack.effect[1])} Next Turn\nRange 1-6\nNo Movement`
			case 120: return `Apply ${info?attack.effect[0]:`?`} Distracted\nin All Directions\nRange 1-1`
			case 121: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile Right\nRange 1-1`
			case 122: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile Left\nRange 1-1`
			case 123: return `Apply ${info?attack.effect[0]:`?`} Bleed\nRange 1-6\nNo Movement`
			case 124: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTarget Loses ${info?attack.effect[1]:`?`} ${variants.mtg?`Random Mana`:`Energy`}\n3 Tiles Wide\nRange 1-1`
			case 125: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nSwap With Target\nRange 1-6`
			case 126: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block to All Enemies\nAll Enemies Retain Block\nFor 2 Turns`
			case 127: case 363:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Splash Damage\nRange 2-2`
			case 128: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nIf Unblocked,\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-1`
			case 129: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 5 Times\nRange 1-6\nNo Movement`
			case 130: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile\nRange 1-6\nNo Movement`
			case 131: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Directions Wide\nRange 1-6\nNo Movement`
			case 132: return `Add ${info?attack.effect[0]:'?'} ${info?attack.effect[1].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[0])}\nin All Directions\nRange 1-1`
			case 133: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nin All Directions\nRange 1-1`
			case 134: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Splash Damage\nRange 1-6\nNo Movement\nIf No Target,\nCreate Target Zone`
			case 135: return `Move to End of Board,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nand Add ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nto All Targets and Swap`
			case 136: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nin All Directions\nKill Self\nRange 1-1`
			case 137: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 1-2\nTargets Adjacent Diagonals`
			case 138: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile Back Left\nRange 1-2`
			case 139: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile Back Right\nRange 1-2`
			case 140: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTarget Cannot Move\nFor ${info?attack.effect[1]:`?`} Turn${pl(attack.effect[1])}\nRange 1-6\nNo Movement`
			case 141: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTarget Loses ${info?attack.effect[1]:`?`} ${variants.mtg?`Random Mana`:`Energy`}\nRange 1-6\nNo Movement`
			case 142: return `Gain ${info?attack.effect[0]:`?`} Strength\nDeal ${info?calculateIntent(attack.effect[1],user,0):`?`} Damage\nPush 1 Tile\nin All Directions\nRange 1-1`
			case 143: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 2 Tiles\nRange 1-3`
			case 144: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nStaple ${info?attack.effect[1]:`?`} Card${pl(attack.effect[1])}\nRange 1-6\nNo Movement`
			case 146: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile\n3 Tiles Wide\nRange 1-2`
			case 147: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nin All Directions\nRange 1-1`
			case 148: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Poison\nRange 1-6\nNo Movement`
			case 149: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nApply ${info?attack.effect[1]:`?`} Bleed\nRange 1-2`
			case 150: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Splash Damage\nSmoke ${info?attack.effect[1]:`?`} Card${pl(attack.effect[1])}\nRange 2-2`
			case 151: case 482:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Burn\nRange 1-6\nNo Movement`
			case 152: return `Apply ${info?attack.effect[0]:`?`} Weak\nRange 1-6`
			case 153: return `Apply ${info?attack.effect[0]:`?`} Weak\n3 Tiles Wide\nRange 1-1`
			case 154: return `Move to End of Board,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nto All Targets and Swap\nSpawn Line of Poison Tiles`
			case 155: return `Spawn ${info?attack.effect[0]:`?`} ${info?attack.effect[1]+(attack.effect[1]=='Glitch'&&attack.effect[0]!=1?`e`:``)+(pl(attack.effect[0])):`?`} Nearby`
			case 156: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nPulls at Range 2\nRange 1-2`
			case 157: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nPush 1 Tile\nin All Directions\nRange 1-1`
			case 158: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTarget Exhausts ${info?attack.effect[1]:`?`} Card${pl(attack.effect[1])}\nRange 1-6\nNo Movement`
			case 159: return `Gain ${info?attack.effect[0]:`?`} Stack${pl(attack.effect[0])} of\na Random Buff or Nerf`
			case 160: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPull to 1 Range\nRange 1-1`
			case 162: return `Move until Collision,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Splash Damage`
			case 163: return `Heal ${info?attack.effect[0]:`?`} Health\nNext ${info?attack.effect[1]:`?`} Attack${pl(attack.effect[1])}\nDeal${attack.effect[1]==1?`s`:``} Double Damage`;
			case 164: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-2`
			case 166: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nPulls at 2 Range\nin All Directions\nRange 1-2`
			case 167: return `Gain ${info?attack.effect[0]:`?`}-${info?attack.effect[1]:`?`} Stacks of\n5 Random Buffs or Nerfs`
			case 168: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\n3 Tiles Wide\nRange 1-2`
			case 169: return `All Enemies\nGain ${info?attack.effect[0]:`?`} Regeneration`
			case 170: return `All Enemies\nGain ${info?attack.effect[0]:`?`} Buffer`
			case 171: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nApply ${info?attack.effect[1]:`?`} Bleed\n3 Tiles Wide\nRange 1-2`
			case 172: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Percent Health as Damage\nRange 1-3`
			case 174: return `Take Half Damage\nFor ${info?attack.effect[0]:`?`} Turns`
			case 175: return `Move up to 3 Tiles,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nto All Targets and Swap`
			case 176: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nin 12 Directions\nRange 1-2`
			case 177: return `Become Invisible for ${info?attack.effect[0]:`?`} Turns`
			case 178: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nIf Unblocked,\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-6`
			case 179: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nIf Unblocked,\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-6\nNo Movement`
			case 180: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPulls at Range 2\nand Above\nRange 1-6`
			case 181: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Splash Damage\nIf Unblocked,\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 2-2`
			case 182: return `Add ${info?attack.effect[0]:`?`} Block\nRetain Block\nFor 6 Turns`
			case 183: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd (3-Range)x${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-2`
			case 184: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n6 Times\nRange 1-6`
			case 185: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nRange 1-6`
			case 186: return `Respawn All Defeated\nAllies Nearby`
			case 187: return `Gain ${info?attack.effect[0]:`?`} Buffer\nGain ${info?attack.effect[1]:`?`} Strength`
			case 188: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`}xRange Damage\nRange 1-6\nNo Movement`
			case 189: return `Spawn ${info?attack.effect[0]:`?`} ${info?attack.effect[1]+(attack.effect[1]=='Glitch'&&attack.effect[0]!=1?`e`:``)+pl(attack.effect[0]):`?`} at Corners\nHas Chance to Spawn ${info?attack.effect[2]+pl(attack.effect[0]):`?`}`
			case 190: return `Add ${info?attack.effect[0]:`?`} Block\nGain ${info?attack.effect[1]:`?`} Armor\nGain ${info?attack.effect[2]:`?`} Strength`
			case 191: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 5 Times\nRange 1-6\nNo Movement`
			case 192: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile\nin All Directions\nRange 1-2`
			case 193: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTarget Cannot Gain\nBlock for ${info?attack.effect[1]:``} Turn${pl(attack.effect[1])}\nRange 1-6`
			case 194: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nIf Unblocked,\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-6`
			case 195: return `Move to End of Board,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nto All Targets and Swap\nUsable in 3 Directions`
			case 196: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-6`
			case 197: return `All Enemies\nGain ${info?attack.effect[0]:`?`} Armor`
			case 198: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nin All Directions\nTargets Lose ${info?attack.effect[1]:`?`} ${variants.mtg?`Random Mana`:`Energy`}\nRange 1-1`
			case 199: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTransform ${info?attack.effect[1]:`?`} Card${pl(attack.effect[1])}\nRange 1-6`
			case 200: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nHeal Health Equal to\nUnblocked Damage Dealt\nRange 1-6`
			case 201: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nSet Values of ${info?attack.effect[1]:`?`} Card${pl(attack.effect[1])} to 1\nRange 1-6`
			case 202: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nClear Target Statuses\nRange 1-6`
			case 203: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile in a Random Direction\nRange 1-2`
			case 204: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n5 Tiles Wide\nRange 1-1`
			case 205: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nin 3 Directions\nRange 1-6`
			case 206: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nSwap With Target\nRange 1-6`
			case 207: return `Gain ${info?attack.effect[0]:`?`} Strength\nGains Double When Below Half Health`
			case 208: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Splash Damage\nRange 1-6`
			case 209: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Splash Damage\nRange 1-1`
			case 210: return `Move ${info?attack.effect[0]:`?`} More Time${pl(attack.effect[0])} Per Turn`
			case 211: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPushes at Range 1\nPulls at Range 2\nRange 1-2`
			case 212: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile\nIf Successful, Repeats Once\nRange 1-1`
			case 213: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile Left\nin All Directions\nRange 1-1`
			case 214: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 1-2\nTargets 2 Adjacent Tiles`
			case 215: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Dissipating\nin All Directions\nRange 1-2`
			case 216: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage to Self\nHeal Health to Boss\nEqual to Damage Dealt`
			case 217: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nin All Directions\nSpawn ${info?attack.effect[1]:`?`} ${info?attack.effect[2]+(attack.effect[2]=='Glitch'&&attack.effect[1]!=1?`e`:``)+(attack.effect[1]>0?`s`:``):`?`}\nOn Hit\nRange 1-1`
			case 218: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nin All Diagonal Directions\nRange 1-6\nNo Movement`
			case 219: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nin All Directions\nRange 1-6\nNo Movement`
			case 220: return `Take Third Damage\nFor ${info?attack.effect[0]:`?`} Turns`
			case 221: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 1-3\nTargets 2 Adjacent Tiles\nTargets Adjacent Diagonals`
			case 222: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nin a 60 Degree Field\nRange 1-3`
			case 223: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nHits All Targets in Range\nPush 1 Tile Right\nRange 1-2`
			case 224: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nHits All Targets in Range\nPush 1 Tile Left\nRange 1-2`
			case 225: return `Kill Self\nReturn Next Turn,\nHealed to Full`
			case 228: return `Counter ${info?calculateIntent(attack.effect[0],user,0):`?`} All This Combat`
			//case 229: return `Apply ${info?calculateIntent(attack.effect[0],user,0):`?`} Take Per Turn`
			case 229: return `Target Takes ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage Per Turn`
			case 230: return `Add ${info?attack.effect[0]:`?`} Block\nto Builder`
			case 231: return `Builder Draws ${info?attack.effect[0]:`?`}\nCard${pl(attack.effect[0])}`
			case 232: return `Builder and Allied Constructs\nGain ${info?attack.effect[0]:`?`}\nTemporary Strength`
			case 233: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTo Targets in\nAll Directions`
			case 234: return `Builder Adds ${info?attack.effect[0]:`?`}\nRevolver${pl(attack.effect[0])} to Hand`
			case 237: return `Builder Gains ${info?attack.effect[0]:`?`}\nMetal`
			case 238: return `Builder Upgrades ${info?attack.effect[0]:`?`}\nCard${pl(attack.effect[0])}`
			case 239: return `Builder Transforms ${info?attack.effect[0]:`?`}\nCard${pl(attack.effect[0])}`
			case 240: return `Builder Duplicates ${info?attack.effect[0]:`?`}\nCard${pl(attack.effect[0])}`
			case 241: return `Builder Exhausts ${info?attack.effect[0]:`?`}\nCard${pl(attack.effect[0])}\nBuilder Draws ${info?attack.effect[1]:`?`}\nCard${pl(attack.effect[1])}`
			case 242: return `Apply ${info?attack.effect[0]:`?`} Burn\nRange 1-1`
			case 243: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage to Self`
			case 244: return `Randomly Edit the Map,\nAdding in Mines`
			case 246: return `Apply ${info?attack.effect[0]:`?`} Freeze\nRange 1-1`
			case 247: return `Apply ${info?attack.effect[0]:`?`} Burn, Freeze, or Shock\nRange 1-1`
			case 248: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`}-${info?calculateIntent(attack.effect[1],user,0):`?`} Damage\nRange 1-2`
			case 249: return `Apply ${info?attack.effect[0]:`?`} Weak\nto Everybody Else`
			case 250: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Vulnerable to Self\nRange 1-2`
			case 251: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nand Take ${info?attack.effect[1]:`?`} Damage\n3 Times\nRange 1-1`
			case 252: return `Apply ${info?attack.effect[0]:`?`} Dissipating\nPush 1 Tile\nRange 1-1`
			case 253: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Bruise\nRange 1-2`
			case 254: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nAll Enemies\nGain ${info?attack.effect[1]:`?`} Strength`
			case 255: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Weak\nin All Directions\nRange 1-2`
			case 256: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Vulnerable\nin All Directions\nRange 1-2`
			case 257: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block to All Enemies\nAll Enemies\nGain ${info?attack.effect[1]:`?`} Dexterity`
			case 258: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nAdd ${info?calculateIntent(attack.effect[1],user,1):`?`} Block\nRange 1-2`
			case 259: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\n1 Less Range Forward\nRange 1-2`
			case 260: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nMove ${info?attack.effect[1]:`?`} More Time${pl(attack.effect[1])} Per Turn\nRange 1-2`
			case 261: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nMove ${info?attack.effect[1]:`?`} More Time${pl(attack.effect[1])} Per Turn`
			case 262: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Shock\nRange 1-6`
			case 263: case 482:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Burn\nRange 1-6`
			case 264: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Shock\n3 Tiles Wide\nRange 1-1`
			case 265: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Burn\n3 Tiles Wide\nRange 1-1`
			case 266: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Ichor\nRange 1-6\nNo Movement`
			case 267: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nGain ${info?attack.effect[1]:`?`} Ichor`
			case 268: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nMove ${info?attack.effect[1]:`?`} More Time${pl(attack.effect[1])} Per Turn\nRange 1-6`
			case 269: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nGain ${info?attack.effect[1]:`?`} Strength\nMove ${info?attack.effect[2]:`?`} More Time${attack.effect[2]>0?`s`:``} Per Turn`
			case 270: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nDraw ${info?attack.effect[1]:`?`} Less\nCard${pl(attack.effect[1])} Next Turn\nRange 1-1`
			case 271: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTarget Loses ${info?attack.effect[1]:`?`} ${variants.mtg?`Random Mana`:`Energy`}\nRange 1-1`
			case 272: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 1-2\nNo Movement`
			case 273: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nRange 1-2\nNo Movement`
			case 274: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nDiscard ${info?attack.effect[1]:`?`} Card${pl(attack.effect[1])} Next Turn\nRange 1-1`
			/*case 275: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd a Miracle to\nYour Hand Next Turn\nRange 1-2`
			case 276: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd a Smite to\nYour Hand Next Turn\nRange 1-2`
			case 277: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd a Safety to\nYour Hand Next Turn\nRange 1-2`*/
			case 275: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd a Miracle to Your Hand\nRange 1-2`
			case 276: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd a Smite to Your Hand\nRange 1-2`
			case 277: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd a Safety to Your Hand\nRange 1-2`
			case 278: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nGain ${info?attack.effect[1]:`?`} Deprecating Armor\nRange 1-1`
			case 279: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nGain ${info?attack.effect[1]:`?`} Deprecating Armor\nRange 1-6`
			case 280: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nGain ${info?attack.effect[1]:`?`} Deprecating Armor\nRange 1-6`
			case 281: return `Heal ${info?calculateIntent(attack.effect[0],user,4):`?`} Health\nFor All Enemies\nThey Move ${info?attack.effect[1]:`?`} More Time${pl(attack.effect[1])} Per Turn`
			case 282: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nHeal ${info?calculateIntent(attack.effect[1],user,4):`?`} Health\nRange 1-1`
			case 284: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Random Debuff\nRange 1-6\nNo Movement`
			case 285: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nGain ${info?attack.effect[1]:`?`} Random Debuff\nRange 1-6\nNo Movement`
			case 286: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nin 4 Directions\nRange 1-6\nNo Movement`
			case 287: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nGain ${info?attack.effect[1]:`?`} Intangible\nRange 1-6`
			case 288: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nApply ${info?attack.effect[1]:`?`} Miss\nRange 1-2`
			case 289: return `Gain ${info?attack.effect[0]:`?`} Buffer`
			case 290: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nGain ${info?attack.effect[1]:`?`} Regeneration\nRange 1-6`
			case 291: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nin 4 Directions\nRange 1-1`
			case 292: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nin 4 Directions\nRange 1-1`
			case 293: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nCounter ${info?calculateIntent(attack.effect[1],user,0):`?`} Twice`
			case 294: return `Gain ${info?attack.effect[0]:`?`} Strength\nGain ${info?attack.effect[1]:`?`} Dexterity`
			case 295: return `Apply ${info?attack.effect[0]:`?`} Burn\nApply ${info?attack.effect[1]:`?`} Freeze\nApply ${info?attack.effect[2]:`?`} Shock\nApply ${info?attack.effect[3]:`?`} Poison\nRange 1-1`
			case 296: case 446:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAnywhere`
			case 297: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nApply ${info?attack.effect[1]:`?`} Burn\nRange 1-2`
			case 298: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nApply ${info?attack.effect[1]:`?`} Freeze\nRange 1-2`
			case 299: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nApply ${info?attack.effect[1]:`?`} Shock\nRange 1-2`
			case 300: return `Take Third Damage\nFor ${info?attack.effect[0]:`?`} Turns`
			case 301: return `Randomly Edit the Map,\nAdding in Delayed Death Tiles`
			case 302: return `Randomly Edit the Map,\nAdding in Glitch Tiles`
			case 303: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`}-${info?calculateIntent(attack.effect[1],user,14):`?`}*Range Damage\nRange 1-6\nNo Movement`
			case 304: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nGain 1 Combo\nRange 1-1`
			case 305: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nApply ${info?attack.effect[1]:`?`} Poison\nRange 1-1`
			case 306: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nFatigues Cost 1 More\nRange 1-6`
			case 307: return `All Enemies\nGain ${info?attack.effect[0]:`?`} Dodge`
			case 308: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nDeals Double Damage\nto Targets With Block\nRange 1-1`
			case 309: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 7 Times\nRange 1-1`
			case 310: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Random Debuff\nRange 1-2`
			case 311: return `Hold ${info?attack.effect[0]:`?`} Random Orb${pl(attack.effect[0])}`
			case 312: return `Inflict:\n${info?attack.effect[0]:`?`} Poison, ${info?attack.effect[1]:`?`} Shock, ${info?attack.effect[2]:`?`} Freeze, \n${info?attack.effect[3]:`?`} Burn, ${info?attack.effect[4]:`?`} Weak, ${info?attack.effect[5]:`?`} Vulnerable, \n${info?attack.effect[6]:`?`} Frail, ${info?attack.effect[7]:`?`} Anti-Control, ${info?attack.effect[8]:`?`} Jinx\nRange 1-3`
			case 313: return `Evoke All Orbs\non Target or Self\nRange 1-3`
			case 314: return `Build a Shotgun`
            case 315: return `Build a Repulse Turret`
			case 316: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTransform ${info?attack.effect[1]:`?`} Card${pl(attack.effect[1])}\nRange 1-6`
			case 317: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nEnter Wrath\nRange 1-2`
			case 318: return `Add ${info?attack.effect[0]:`?`} Block\nRetain Block\nFor 2 Turns\nEnter Sturdy`
			case 319: return `Move up to 3 Tiles,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nto All Targets and Swap\nEnter Haste`
			case 320: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nGain ${info?attack.effect[1]:`?`} Charge\nRange 1-6\nNo Movement`
			case 321: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nIf Unblocked,\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nGain ${info?attack.effect[3]:`?`} Charge\nRange 1-6\nNo Movement`
			case 322: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nMore than or Equal to 5 Charge:\nDeals Double`
			case 323: return `Apply ${info?attack.effect[0]:`?`} Burn\nAnywhere`
			case 324: return `Apply ${info?attack.effect[0]:`?`} Miss\nAnywhere`
			case 325: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n50%: Deals Double Damage\nRange 1-2`
			case 326: return `Replace ${info?attack.effect[0]:`?`} Card${pl(attack.effect[0])}\nWith${attack.effect[0]!=1?``:` a`} Strike${pl(attack.effect[0])}\nReplace ${info?attack.effect[1]:`?`} Card${pl(attack.effect[1])}\nWith${attack.effect[1]!=1?``:` a`} Defend${pl(attack.effect[1])}`
			case 327: return `Apply ${info?attack.effect[0]:`?`} Jinx\nRange 1-6`
			case 328: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nDiscard ${info?attack.effect[1]:`?`} Card${pl(attack.effect[1])}\nRange 1-6`
			case 329: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTarget Loses ${info?attack.effect[1]:`?`} ${variants.mtg?`Random Mana`:`Energy`}\nRange 1-2`
			case 330: return `Apply ${info?attack.effect[0]:`?`} Shock\n3 Tiles Wide\nRange 1-1`
			case 331: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Splash Damage\nTargets Lose ${info?attack.effect[1]:`?`} ${variants.mtg?`Random Mana`:`Energy`}\nRange 2-2`
			case 332: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 1-1\nIncreases by ${info?attack.effect[1]:`?`}`
			case 333: return `All Enemies\nGain ${info?attack.effect[0]:`?`} Strength\nAnd ${info?attack.effect[1]:`?`} Dexterity`
			case 334: return `All Enemies Deal Double Damage\nFor Their Next ${info?attack.effect[0]:`?`} Attack${pl(attack.effect[0])}`
			case 335: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nReplace Target Items\nWith Mundane Dust\nRange 1-6`
			case 336: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRewind ${info?attack.effect[1]:`?`} Card${pl(attack.effect[1])}\nRange 1-6\nNo Movement`
			case 337: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nDraw ${info?attack.effect[1]:`?`} Less Card${pl(attack.effect[1])} Next Turn\nRange 1-6\nNo Movement`
			case 339: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nAdd ${info?calculateIntent(attack.effect[1],user,1):`?`} Barrier\nRange 1-3`
			case 340: return `Gain ${info?attack.effect[0]:`?`} Dexterity\nRemove ${info?attack.effect[1]:`?`} Dexterity`
			case 341: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 9 Times\nGain ${info?attack.effect[1]:`?`} Intangible\nRange 1-1`
			case 342: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTarget Cannot Gain\nBlock for ${info?attack.effect[1]:``} Turn${pl(attack.effect[1])}\nRange 1-2`
			case 343: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Anti-Control\nRange 1-2`
			case 344: return `Move up to 4 Tiles Backward,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nto All Targets and Swap\nEnter Haste`
			case 345: return `Remove All Self Debuffs`
			case 346: return `Add ${info?attack.effect[0]:`?`} Block\nRetain Block\nFor 2 Turns\nGain ${info?attack.effect[1]:`?`} Strength`
			case 347: return `Move up to 4 Tiles,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nto All Targets and Swap\nEnter Haste`
			case 348: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nApply ${info?attack.effect[1]:`?`} Vulnerable\nApply ${info?attack.effect[2]:`?`} Frail\nRange 1-3`
			case 349: return `Gain ${info?attack.effect[0]:`?`} Intangible\nGain ${info?attack.effect[1]:`?`} Strength`
			case 350: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nPush 1 Tile Left\nin All Directions\nRange 1-1`
			case 351: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nPush 1 Tile Right\nin All Directions\nRange 1-1`
			case 352: return `Spawn a Random\nPlayer Character Form`
			case 353: case 479:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Weak\nRange 1-6`
			case 354: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nApply ${info?attack.effect[1]:`?`} Vulnerable\nRange 1-2`
			case 355: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nApply ${info?attack.effect[1]:`?`} Vulnerable\nRange 1-1`
			case 356: return `${user.sins.length<7?`Create a Random Sin`:`Create the Next Horseman`}`
			case 357: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 5 Times\n3 Tiles Wide\nRange 1-2`
			case 358: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-6`
			case 359: return `Add ${info?attack.effect[0]:`?`} Block\nRetain Block\nFor 3 Turns\nRemove All Self Debuffs`
			case 360: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 5 (10) Times\n3 Tiles Wide\nRange 1-2`
			case 361: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 (4) Times\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-6`
			case 364: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`}-${info?calculateIntent(attack.effect[1],user,14):`?`}*Range Damage\nIf Unblocked,\nAdd ${info?attack.effect[2]:'?'} ${info?attack.effect[3].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[2])}\nRange 1-6\nNo Movement`
			case 365: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block to All Enemies\nAll Enemies Gain ${info?attack.effect[1]:`?`} Armor`
			case 366: return `Next ${info?attack.effect[0]:`?`} Attack${pl(attack.effect[0])}\nFrom Builder\nDeal Double Damage`
			case 367: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nRange 1-3`
			case 368: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Vulnerable\n3 Tiles Wide\nRange 1-1`
			case 369: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Bleed\nRange 1-1`
			case 370: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nApply ${info?attack.effect[1]:`?`} Vulnerable\nRange 1-1`
			case 371: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nApply ${info?attack.effect[1]:`?`} Weak\nRange 1-1`
			case 372: return `Apply ${info?attack.effect[0]:`?`} Poison\nRange 1-1`
			case 373: return `Remove ${info?attack.effect[0]:`?`} Dexterity\nRange 1-1`
			case 374: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Shock\nRange 1-2`
			case 375: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Burn\nRange 1-2`
			case 376: return `Add ${info?attack.effect[0]:`?`} Block\nGain ${info?attack.effect[1]:`?`} Dexterity`
			case 377: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-1`
			case 378: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?calculateIntent(attack.effect[1],user,1):`?`} Block\nRange 1-1`
			case 379: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Weak\nApply ${info?attack.effect[2]:`?`} Vulnerable\n2 Tiles Forward,\n1 Tile to the Side,\nor 1 Tile Diagonally`
			case 380: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nRange 1-4`
			case 381: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\n3 Tiles Wide\nRange 1-2`
			case 382: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile Right\nRange 1-2`
			case 383: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile Left\nRange 1-2`
			case 384: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\n3 Directions Wide\nRange 1-6\nNo Movement`
			case 385: return `Apply ${info?attack.effect[0]:`?`} Burn, Freeze, or Shock\nRange 1-3`
			case 386: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Miss\nRange 1-2`
			case 387: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Shock\n3 Tiles Wide\nRange 1-2`
			case 388: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Burn\n3 Tiles Wide\nRange 1-2`
			case 389: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Shock\nRange 1-3`
			case 390: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Burn\nRange 1-3`
			case 391: return `Gain Block Equal\nto Double Health of\nShield Particles`
			case 392: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block to All Enemies\nAll Enemies Retain Block\nFor 1 Turn\nAll Enemies Gain ${info?attack.effect[1]:`?`} Armor`
			case 393: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nAnywhere`
			case 394: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nApply ${info?attack.effect[1]:`?`} Frail\nRange 1-2`
			case 395: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nGain ${info?attack.effect[1]:`?`} Strength\nRange 1-1`
			case 396: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nin All Directions\nAdd ${info?calculateIntent(attack.effect[1],user,1):`?`} Block\nRange 1-1`
			case 397: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Poison\nRange 1-3`
			case 398: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?calculateIntent(attack.effect[1],user,1):`?`} Block\nRange 1-6`
			case 399: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?calculateIntent(attack.effect[1],user,1):`?`} Block\nPush 1 Tile\nRange 1-1`
			case 400: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile\nIf Unblocked,\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-6\nNo Movement`
			case 401: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block to All Enemies\nAll Enemies Gain ${info?attack.effect[1]:`?`} Strength`
			case 402: case 480:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Vulnerable\nRange 1-6`
			case 403: return `Move up to 2 Tiles,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nto All Targets and Swap`
			case 404: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Weak\n3 Tiles Wide\nRange 1-2`
			case 405: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nGain ${info?attack.effect[1]:`?`} Armor\nRange 1-6`
			case 406: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\n3 Tiles Wide\nRange 1-6\nNo Movement`
			case 407: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 4 Times\nRange 1-6`
			case 408: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nCounter ${info?calculateIntent(attack.effect[1],user,0):`?`} Damage\nand Push 1 Tile\nin All Directions`
			case 409: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?calculateIntent(attack.effect[1],user,1):`?`} Block\n3 Tiles Wide\nRange 1-2`
			case 410: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\n50%: Adds Double`
			case 411: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nGain ${info?attack.effect[1]:`?`} Buffer`
			case 412: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Lock On\nRange 1-1`
			case 413: return `All Enemies\nGain ${info?attack.effect[0]:`?`} Dodge`
			case 414: return `Shuffle in ${info?attack.effect[0]:'?'} ${info?attack.effect[1].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[0])}`
			case 415: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nin All Directions\nRange 1-2`
			case 417: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nto the Left\nRange 1-1`
			case 418: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nto the Right\nRange 1-1`
			case 419: return `Apply ${info?attack.effect[0]:`?`} Bleed\nRange 1-6`
			case 420: return `Apply ${info?attack.effect[0]:`?`} Freeze\nRange 1-6`
			case 421: return `Gain ${info?attack.effect[0]:`?`} Chocolate Chip`
			case 422: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block 3 Times`
			case 423: return `Gain ${info?attack.effect[0]:`?`} Radiation`
			case 424: return `Target Loses ${info?attack.effect[0]:`?`} Health\nin 2 Turns`
			case 426: return `Deal ${info?calculateIntent(attack.effect[0],user,2):`?`} Damage\nWhere X = Armor\nRange 1-1`
			case 427: case 479:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Weak\nRange 1-6\nNo Movement`
			case 428: case 480:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Vulnerable\nRange 1-6\nNo Movement`
			case 429: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 2-2\nNo Movement`
			case 430: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Vulnerable\nRange 2-2\nNo Movement`
			case 431: return `Leave Battle\nSpawn ${info?attack.effect[0]:`?`} ${info?attack.effect[1]+(attack.effect[1]=='Glitch'&&attack.effect[0]!=1?`e`:``)+(pl(attack.effect[0])):`?`}`
			case 432: return `All Enemies\nGain ${info?attack.effect[0]:`?`} Temporary Strength`
			case 433: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nDraw ${info?attack.effect[1]:`?`} Less\nCard${pl(attack.effect[1])} Next Turn\nRange 1-2`
			case 434: return `Apply ${info?attack.effect[0]:`?`} Weak\nApply ${info?attack.effect[1]:`?`} Vulnerable\nApply ${info?attack.effect[2]:`?`} Frail\nRange 1-1`
			case 435: return `Apply ${info?attack.effect[0]:`?`} Weak\nApply ${info?attack.effect[1]:`?`} Vulnerable\nApply ${info?attack.effect[2]:`?`} Frail\nRange 1-2`
			case 436: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`}-${info?calculateIntent(attack.effect[1],user,14):`?`}*Range Damage 2 Times\nRange 1-6\nNo Movement`
			case 437: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nGain 1 Combo Per Hit\nRange 1-1`
			case 438: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nCounter Gun ${info?calculateIntent(attack.effect[1],user,0):`?`}`
			case 439: case 481:
				return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Frail\nRange 1-6\nNo Movement`
			case 440: return `Move up to 1 Tile,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nto All Targets and Swap`
			case 441: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nApply ${info?attack.effect[1]:`?`} Anti-Control\n3 Tiles Wide\nRange 1-2`
			case 442: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nAll Enemies\nApply ${info?attack.effect[1]:`?`} Anti-Control`
			case 443: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-6\nNo Movement`
			case 444: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 5 Times\n3 Tiles Wide\nRange 1-6\nNo Movement`
			case 445: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 1-1\nAdvance Only 1 Tile`
			case 447: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush to End\nRange 1-3`
			case 448: return `Apply ${info?attack.effect[0]:`?`} Weak\nApply ${info?attack.effect[1]:`?`} Vulnerable\nApply ${info?attack.effect[2]:`?`} Frail\nRange 1-6`
			case 449: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nRange 1-3`
			case 450: return `Create Target Zigzag\nfor ${info?attack.effect[0]:`?`} Damage`
			case 451: return `Apply ${info?attack.effect[0]:`?`} Weak\nin All Directions\nRange 1-1`
			case 452: return `Apply ${info?attack.effect[0]:`?`} Vulnerable\nin All Directions\nRange 1-1`
			case 453: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nAdd ${info?calculateIntent(attack.effect[1],user,1):`?`} Bounce\nRange 1-3`
			case 454: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nGain ${info?attack.effect[1]:`?`} Weak\nRange 1-6`
			case 455: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nGain ${info?attack.effect[1]:`?`} Vulnerable\nRange 1-6`
			case 456: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nGain ${info?attack.effect[1]:`?`} Pity`
			case 457: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Barrier`
			case 458: return `All Cards Cost\n${info?attack.effect[0]:`?`} More Next Turn`
			case 459: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTarget Loses ${info?attack.effect[1]:`?`} ${variants.mtg?`Random Mana`:`Energy`}\nRange 1-6`
			case 460: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nGain ${info?attack.effect[1]:`?`} Regeneration`
			case 461: return `Gain ${info?attack.effect[0]:`?`} Intangible\nGain ${info?attack.effect[1]:`?`} Control`
			case 462: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAnywhere\nTarget Cannot Move\nFor ${info?attack.effect[1]:`?`} Turn${pl(attack.effect[1])}`
			case 464: return `Add ${info?attack.effect[0]:`?`} Block\nto Allied Constructs`
			case 465: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?calculateIntent(attack.effect[1],user,1):`?`} Block\nRange 1-3`
			case 466: return `Gain ${info?attack.effect[0]:`?`} Vigor`
			case 467: return `Gain ${info?attack.effect[0]:`?`} Vigil`
			case 468: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Vulnerable\n3 Tiles Wide\nRange 1-2`
			case 469: case 494:
				return `???`
			case 470: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTargets Gain ${info?attack.effect[1]:`?`}\nLess Block\n3 Tiles Wide\nRange 1-1`
			case 471: return `Move to End of Board,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nto All Targets and Swap\nDeal Damage Again\nand Push 1 Tile\n in All Directions`
			case 472: return `Builder Compacts ${info?attack.effect[0]:`?`}\nCard${pl(attack.effect[0])}`
			case 473: return `Builder Makes ${info?attack.effect[0]:`?`} Card${pl(attack.effect[0])}\nCost 1 Less`
			case 474: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nDraw ${info?attack.effect[1]:`?`} Less\nCard${pl(attack.effect[1])} Next Turn`
			case 475: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nDraw ${info?attack.effect[1]:`?`} Less\nCard${pl(attack.effect[1])} Next Turn\nRange 1-6`
			case 476: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Weak\nApply ${info?attack.effect[2]:`?`} Frail\n2 Tiles Forward,\n1 Tile to the Side,\nor 1 Tile Diagonally`
			case 477: return `Apply ${info?attack.effect[0]:`?`} Vulnerable\nRange 1-6`
			case 478: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAnywhere\nTarget Loses ${info?attack.effect[1]:`?`} ${variants.mtg?`Random Mana`:`Energy`}`
			case 483: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Freeze\nRange 1-6\nNo Movement`
			case 484: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Shock\nRange 1-6\nNo Movement`
			case 485: return `Apply ${info?attack.effect[0]:`?`} Mortal\nPush 1 Tile\nRange 1-1`
			case 486: return `Apply ${info?attack.effect[0]:`?`} Mortal\nPush 1 Tile\nRange 1-6`
			case 487: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Mortal\nin All Directions\nRange 1-2`
			case 488: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nApply ${info?attack.effect[1]:`?`} Frail\nRange 1-2`
			case 489: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nDeals Double Damage\nFrom Directly Behind\nRange 1-1`
			case 490: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nAdd ${info?calculateIntent(attack.effect[1],user,1):`?`} Block\nRange 1-1`
			case 491: return `Gain ${info?attack.effect[0]:`?`} Armor`
			case 492: return `Gain ${info?attack.effect[0]:`?`} Vigor\nWhen You Play a Skill`
			case 493: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Frail\nRange 1-6`
			case 495: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nDeals Double Damage\nFrom Directly Behind\nRange 1-2`
			case 496: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nCounter ${info?calculateIntent(attack.effect[1],user,0):`?`} Gun`
			case 497: return `Create ${info?attack.effect[0]:`?`} Bolt${pl(attack.effect[0])}`
			case 498: return `Create ${info?attack.effect[0]:`?`} Bolt${pl(attack.effect[0])}\nAdd ${info?calculateIntent(attack.effect[1],user,1):`?`} Block to All Enemies`
			case 499: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 5 Times\nRange 1-6`
			case 500: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Frail\n3 Tiles Wide\nRange 1-2`
			case 501: return `Builder and Allied Constructs\nGain ${info?attack.effect[0]:`?`}\nTemporary Dexterity`
			case 502: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nGain ${info?attack.effect[1]:`?`} Armor\nRange 1-1`
			case 503: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nGain ${info?attack.effect[1]:`?`} Armor\nRange 1-6`
			case 504: return `Builder Adds ${info?attack.effect[0]:`?`}\nUpgraded Revolver${pl(attack.effect[0])} to Hand`
			case 505: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:'?'} ${info?attack.effect[2].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[1])}\nRange 1-3`
			case 506: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nExhaust ${info?attack.effect[1]:`?`} Card${pl(attack.effect[1])}\nRange 1-6`
			case 507: return `Build an Exploding Wall`
			case 508: return `Enter Wrath\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nRange 1-2`
			case 509: return `Enter Sturdy\nAdd ${info?attack.effect[0]:`?`} Block\nRetain Block\nFor 2 Turns`
			case 510: return `Enter Calm\nMove up to 3 Tiles,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nto All Targets and Swap`
			case 511: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nOverdrive 5:\nDeals Double Damage\nApply ${attack.effect[1]} Vulnerable`
			case 512: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nReplace Target Items\nWith Carbon\nRange 1-6`
			case 513: return `Gain ${info?attack.effect[0]:`?`} Dexterity\nApply ${info?attack.effect[1]:`?`} Frail`
			case 514: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nAll Enemies\nGain ${info?attack.effect[1]:`?`} Temporary Strength`
			case 515: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nAdd ${info?calculateIntent(attack.effect[1],user,1):`?`} Block\nRange 1-3`
			case 516: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nTarget Loses ${info?attack.effect[1]:`?`} ${variants.mtg?`Random Mana`:`Energy`}`
			case 517: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Weak\n2 Tiles Forward,\n1 Tile to the Side,\nor 1 Tile Diagonally`
			case 518: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nSpawn ${info?attack.effect[1]:`?`} ${info?attack.effect[2]+(attack.effect[2]=='Glitch'&&attack.effect[1]!=1?`e`:``)+pl(attack.effect[1]):`?`}\nRange 1-1`
			case 519: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 2 Times\nSpawn ${info?attack.effect[1]:`?`} ${info?attack.effect[2]+(attack.effect[2]=='Glitch'&&attack.effect[1]!=1?`e`:``)+pl(attack.effect[1]):`?`}\nRange 1-2`
			case 520: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Weak\nApply ${info?attack.effect[2]:`?`} Vulnerable\nin 4 Directions\nRange 1-1`
			case 521: return `Move up to 1 Tile,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nand Apply ${info?attack.effect[1]:`?`} Frail\nto All Targets and Swap`
			case 522: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Mortal\nRange 1-6\nNo Movement`
			case 523: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nGain ${info?attack.effect[1]:`?`} Mortal`
			case 524: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nTarget Takes ${info?attack.effect[1]:`?`} Damage\nPer Card Played\nRange 1-6\nNo Movement`
			case 525: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nUser Takes ${info?attack.effect[1]:`?`} Damage\nPer Card Played\nRange 1-6\nNo Movement`
			case 526: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Intangible\nRange 1-6\nNo Movement`
			case 527: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nGain ${info?attack.effect[1]:`?`} Intangible\nRange 1-6\nNo Movement`
			case 528: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nKill Self\nRange 1-1`
			case 530: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Anti-Control\nRange 1-6\nNo Movement`
			case 531: return `Move up to 3 Tiles,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nto All Targets and Swap\nTargets Lose ${info?attack.effect[1]:`?`} ${variants.mtg?`Random Mana`:`Energy`}`
			case 532: return `Move up to 3 Tiles,\nDeal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nto All Targets and Swap\nTargets Lose ${info?attack.effect[1]:`?`} ${variants.mtg?`Random Mana`:`Energy`} and\nDraw ${info?attack.effect[2]:`?`} Less\nCard${pl(attack.effect[2])} Next Turn`
			case 533: case 552:
				return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nCreate Target Zone\nfor ${info?attack.effect[1]:`?`} Damage`
			case 534: case 553:
				return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block\nGain ${info?attack.effect[1]:`?`} Buffer\nCreate Target Zone\nfor ${info?attack.effect[2]:`?`} Damage`
			case 535: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 8 Times\nRange 1-3\nNo Movement`
			case 536: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 10 Times\nRange 1-3\nNo Movement`
			case 537: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nApply ${info?attack.effect[1]:`?`} Weak\n3 Tiles Wide\nRange 1-2`
			case 538: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nApply ${info?attack.effect[1]:`?`} Weak\nApply ${info?attack.effect[2]:`?`} Vulnerable\n3 Tiles Wide\nRange 1-2`
			case 539: return `Add ${info?attack.effect[0]:'?'} ${info?attack.effect[1].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[0])}`
			case 540: return `Add ${info?attack.effect[0]:'?'} ${info?attack.effect[1].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[0])}\nApply ${info?attack.effect[2]:`?`} Mortal\nto All Players`
			case 541: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Frail\n3 Tiles Wide\nRange 1-6\nNo Movement`
			case 542: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:`?`} Titanite${pl(attack.effect[1])} to Your Hand\nRange 1-3`
			case 543: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:`?`} Miracle${pl(attack.effect[1])} to Your Hand\nRange 1-2`
			case 544: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:`?`} Smite${pl(attack.effect[1])} to Your Hand\nRange 1-2`
			case 545: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nAdd ${info?attack.effect[1]:`?`} Safet${attack.effect[1]!=1?`ies`:`y`} to Your Hand\nRange 1-2`
			case 547: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`}-${info?calculateIntent(attack.effect[1],user,14):`?`}*Range Damage\nAdd ${info?attack.effect[2]:'?'} ${info?attack.effect[3].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[2])}\nRange 1-6\nNo Movement`
			case 548: return `Apply ${info?attack.effect[0]:`?`} Poison\nPush 1 Tile\nRange 1-1`
			case 549: return `Heal ${info?calculateIntent(attack.effect[0],user,4):`?`} Health\nand Apply ${info?attack.effect[1]:`?`} Strength\nto All Enemies`
			case 550: return `Apply ${info?attack.effect[0]:`?`} Weak\nGain ${info?attack.effect[1]:`?`} Strength\nRange 1-1`
			case 551: return `Apply ${info?attack.effect[0]:`?`} Weak\nGain ${info?attack.effect[1]:`?`} Strength\nRange 1-2`

			//mark desc
			/*
			case 1: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nRange 1-1`
			case 2: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage 3 Times\nRange 1-1`
			case 3: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nPush 1 Tile\nRange 1-1`
			case 4: return `Add ${info?calculateIntent(attack.effect[0],user,1):`?`} Block`
			case 5: return `Add ${info?attack.effect[0]:'?'} ${info?attack.effect[1].replace(/(\r\n|\n|\r)/gm,' '):'?'}${pl(attack.effect[0])}`
			case 9: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\n3 Tiles Wide\nRange 1-1`
			case 15: return `Deal ${info?calculateIntent(attack.effect[0],user,0):`?`} Damage\nApply ${info?attack.effect[1]:`?`} Weak\nRange 1-2`
			*/

			default: return `INVALID`
		}
	}catch(error){
		return `error-${attack.type}-${attack.effect}-${error}`
	}
}
function tennify(value){
	if(round(value)==value){
		return value
	}else{
		let pre=round(value*10).toString()
		let mid=pre.substr(0,pre.length-1)+'.'+pre[pre.length-1]
		return float(mid[mid.length-1]=='0'&&mid.includes('.')?mid.substr(0,mid.indexOf('.')):mid)
	}
}
function pl(value){
	return value!=1?`s`:``
}
function vceil(value){
	return value%1<0.1?round(value):ceil(value)
}
function vectorAtan(point1,point2){
	return atan2(point2.x-point1.x,point2.y-point1.y)
}
function stringMatch(string1,string2){
	let total=0
	for(let a=0,la=min(string1.length,string2.length);a<la;a++){
		if(string1[a]==string2[a]){
			total++
		}
	}
	return total
}
function findList(entry,list){
	for(let a=0,la=list.length;a<la;a++){
		if(list[a]==entry){
			return a
		}
	}
	return -1
}
function findName(name,list){
	for(let a=0,la=list.length;a<la;a++){
		if(list[a].name==name){
			return a
		}
	}
	return -1
}
function findNameApprox(name,list){
	name=name.toLowerCase()
	for(let a=0,la=list.length;a<la;a++){
		if(list[a].name.toLowerCase()==name){
			return a
		}
	}
	let closest=0
	for(let a=0,la=list.length;a<la;a++){
		if(list[a].name.toLowerCase().length==name.length){
			closest=max(closest,stringMatch(list[a].name.toLowerCase(),name))
		}
	}
	if(closest>=name.length-1&&closest>=1){
		for(let a=0,la=list.length;a<la;a++){
			if(list[a].name.toLowerCase().length==name.length&&closest==stringMatch(list[a].name.toLowerCase(),name)){
				return a
			}
		}
	}
	for(let a=0,la=list.length;a<la;a++){
		if(list[a].name.toLowerCase().includes(name.toLowerCase())){
			return a
		}
	}
	for(let a=0,la=name.length;a<la;a++){
		for(let b=0,lb=list.length;b<lb;b++){
			if(list[b].name.toLowerCase().length>=name.length&&list[b].name.toLowerCase().substr(0,name.length-a)==name.substr(0,name.length-a)){
				return b
			}
		}
	}
	for(let a=0,la=name.length-1;a<la;a++){
		if(closest>=name.length-a-1){
			for(let b=0,lb=list.length;b<lb;b++){
				if(list[b].name.toLowerCase().length==name.length&&closest==stringMatch(list[b].name.toLowerCase(),name)){
					return b
				}
			}
		}
	}
	return -1
}
function findInternal(internal,list){
	for(let a=0,la=list.length;a<la;a++){
		if(list[a].internal==internal){
			return a
		}
	}
	return -1
}
function multiplyString(base,multiply){
	if(multiply==0){
		return ''
	}else{
		let string=''
		for(let a=0;a<multiply;a++){
			string+=base
		}
		return string
	}
}
function relicSellValue(rarity){
	switch(rarity){
		case -4: return -1
		case -3: return 60
		case -2: return 40
		case -1: return 20
		case 0: return 80
		case 1: return 120
		case 2: return 200
		case 3: return 100
		case 4: return 600
		case 5: return 0
	}
}
function copyCard(base){
	return new card(
		base.layer,base.battle,base.player,base.position.x,base.position.y,
		base.type,base.level,base.color,base.id,base.cost,
		base.additionalSpec,base.name,base.list,base.effect,base.attack,
		base.target,base.spec,base.cardClass,typeof base.limit=='object'?copyArray(base.limit):base.limit,base.falsed,
		base.retain2,base.colorful,base.edition,base.base.cost,base.drawn,
		base.fuel,base.edited.cost,base.edited.costComplete,base.nonCalc,base.costDownTrigger,
		base.costUpTrigger,base.baseCostDownTrigger,base.baseCostUpTrigger,base.debut,base.evolve,
		base.rewinding
	)
}
function copyCardNew(base){
	game.id++
	return new card(
		base.layer,base.battle,base.player,1200,500,
		base.type,base.level,base.color,game.id,base.cost,
		base.additionalSpec,base.name,base.list,base.effect,base.attack,
		base.target,base.spec,base.cardClass,typeof base.limit=='object'?copyArray(base.limit):base.limit,base.falsed,
		base.retain2,base.colorful,base.edition,base.base.cost,base.drawn,
		base.fuel,base.edited.cost,base.edited.costComplete,base.nonCalc,base.costDownTrigger,
		base.costUpTrigger,base.baseCostDownTrigger,base.baseCostUpTrigger,base.debut,base.evolve,
		base.rewinding
	)
}
function copyCardNewAbstract(base,type,args){
	game.id++
	let result=new card(
		base.layer,base.battle,base.player,1200,500,
		base.type,base.level,base.color,game.id,base.cost,
		base.additionalSpec,base.name,base.list,base.effect,base.attack,
		base.target,base.spec,base.cardClass,typeof base.limit=='object'?copyArray(base.limit):base.limit,base.falsed,
		base.retain2,base.colorful,base.edition,base.base.cost,base.drawn,
		base.fuel,base.edited.cost,base.edited.costComplete,base.nonCalc,base.costDownTrigger,
		base.costUpTrigger,base.baseCostDownTrigger,base.baseCostUpTrigger,base.debut,base.evolve,
		base.rewinding
	)
	switch(type){
		case 0:
			result.cost=copyArray(args[0])
			result.base.cost=copyArray(args[0])
		break
		case 1:
			result.setCost(2,[0])
		break
	}
	return result
}
function upgradeCard(base,nonlimiting=false){
	if(base.spec.includes(37)){
		return copyCard(base)
	}else{
		let result=new card(
			base.layer,base.battle,base.player,base.position.x,base.position.y,
			base.type,base.spec.includes(53)?base.level+1:min(types.card[base.type].levels.length-1,base.level+1),base.color,base.id,null,
			base.additionalSpec,base.name,base.list,base.spec.includes(53)?[base.effect[0]+base.effect[1],base.effect[1]]:undefined,undefined,
			undefined,undefined,undefined,undefined,base.falsed,
			base.retain2,base.colorful,base.edition,undefined,base.drawn,
			base.fuel,base.edited.cost,false,base.nonCalc,base.costDownTrigger,
			base.costUpTrigger,base.baseCostDownTrigger,base.baseCostUpTrigger,base.debut,base.evolve,
			base.rewinding
		)
		if(base.attack==1352||nonlimiting){
			result.limit=base.limit
		}
		return result
	}
}
function unupgradeCard(base,nonlimiting=false){
	if(base.spec.includes(37)){
		return copyCard(base)
	}else{
		let result=new card(
			base.layer,base.battle,base.player,base.position.x,base.position.y,
			base.type,max(0,base.level-1),base.color,base.id,null,
			base.additionalSpec,base.name,base.list,base.spec.includes(53)?[base.effect[0]-base.effect[1],base.effect[1]]:undefined,undefined,
			undefined,undefined,undefined,undefined,base.falsed,
			base.retain2,base.colorful,base.edition,undefined,base.drawn,
			base.fuel,base.edited.cost,false,base.nonCalc,base.costDownTrigger,
			base.costUpTrigger,base.baseCostDownTrigger,base.baseCostUpTrigger,base.debut,base.evolve,
			base.rewinding
		)
		if(base.attack==1352||nonlimiting){
			result.limit=base.limit
		}
		return result
	}
}
function getIndicesOf(searchString,string,caseSensitive){
    if(string.length==0){
        return []
    }
    let startIndex=0
	let index=0
	let indices=[]
    if(!caseSensitive){
        string=string.toLowerCase()
        searchString=searchString.toLowerCase()
    }
    while((index=searchString.indexOf(string,startIndex))>-1){
        indices.push(index)
        startIndex=index+string.length
    }
    return indices.length
}
function range(start,end){
    return [...Array(end-start).keys()].map(a=>a+start)
}
function quadroArray(base){
	return [base,base,base,base]
}
function elementArray(base,number){
	let result=[]
	for(let a=0,la=number;a<la;a++){
		result.push(base)
	}
	return result
}
function multiplyArray(base,number){
	let result=[]
	for(let a=0,la=number;a<la;a++){
		result.push(copyArray(base))
	}
	return result
}
function randin(array){
    return array[floor(random(0,array.length))]
}
function copyArray(base){
	/*let list=[]
	for(let a=0,la=base.length;a<la;a++){
		list.push(base[a])
	}
	return list*/
	return typeof base=='number'?base:base.slice()
}
function copyArrayCard(base){
	let list=[]
	for(let a=0,la=base.length;a<la;a++){
		list.push(copyCard(base[a]))
	}
	return list
}
function copyArrayStack(base){
	let list=[]
	for(let a=0,la=base.length;a<la;a++){
		list.push([])
		for(let b=0,lb=base[a].length;b<lb;b++){
			list[a].push(base[a][b])
		}
	}
	return list
}
function copyArrayLastPlayed(base){
	let list=[]
	for(let a=0,la=base.length;a<la;a++){
		list.push([])
		for(let b=0,lb=base[a].length;b<lb;b++){
			list[a].push(b==4?base[a][b].slice():base[a][b])
		}
	}
	return list
}
function copyArrayAttack(base){
	let list=[]
	for(let a=0,la=base.length;a<la;a++){
		let proxy={type:base[a].type,effect:[],baseEffect:[]}
		for(let b=0,lb=base[a].effect.length;b<lb;b++){
			proxy.effect.push(base[a].effect[b])
		}
		for(let b=0,lb=base[a].effect.length;b<lb;b++){
			proxy.baseEffect.push(base[a].effect[b])
		}
		list.push(proxy)
	}
	return list
}
function copyFalsed(base){
	return {trigger:base.trigger,name:base.name,attack:base.attack,effect:base.effect,spec:base.spec,rarity:base.rarity,list:base.list,class:base.class,reality:base.reality,colorDetail:base.colorDetail,target:base.target,cost:base.cost}
}
function boxMuller(){
	let u=0,v=0
	while(u==0){
		u=random(0,1)
	}
	while(v==0){
		v=random(0,1)
	}
	let r=sqrt(-2*log(u))
	return [
		r*cos(360*v),
		r*sin(360*v)
	]
}
function normalDistribution(){
	/*let u=random(0,1),v=random(0,1),s=0.449871,t=-0.386595,a=0.19600,b=0.25472,r1=0.27597,r2=0.27846
	v=1.7156*(v-0.5)
	let x=u-s,y=abs(v)-t
	let Q=x**2+y*(a*y-b*x)
	if(Q<0.27597){
		return v/u
	}else if(Q>0.27846||v^2>-4*u^2){
		return normalDistribution()
	}else{
		return v/u
	}*/
	return boxMuller()[0]
}
function chiSquaredDistribution(df){
	let sum=0
	for(let a=0,la=df;a<la;a++){
		sum+=boxMuller()[0]**2
	}
	return sum
}
function matrixDet3(matrix){
	return matrix[0][0]*(matrix[1][1]*matrix[2][2]-matrix[2][1]*matrix[1][2])-
		matrix[0][1]*(matrix[1][0]*matrix[2][2]-matrix[2][0]*matrix[1][2])+
		matrix[0][2]*(matrix[1][0]*matrix[2][1]-matrix[2][0]*matrix[1][1])
}
function matrixInv3(matrix){
	let det=matrixDet3(matrix)
	if(det==0){
		return [
			[0,0,0],
			[0,0,0],
			[0,0,0]
		]
	}else{
		return [
			[
				(matrix[1][1]*matrix[2][2]-matrix[2][1]*matrix[1][2])/det,
				-(matrix[0][1]*matrix[2][2]-matrix[2][1]*matrix[0][2])/det,
				(matrix[0][1]*matrix[1][2]-matrix[1][1]*matrix[0][2])/det
			],[
				-(matrix[1][0]*matrix[2][2]-matrix[2][0]*matrix[1][2])/det,
				(matrix[0][0]*matrix[2][2]-matrix[2][0]*matrix[0][2])/det,
				-(matrix[0][0]*matrix[1][2]-matrix[1][0]*matrix[0][2])/det
			],[
				(matrix[1][0]*matrix[2][1]-matrix[2][0]*matrix[1][1])/det,
				-(matrix[0][0]*matrix[2][1]-matrix[2][0]*matrix[0][1])/det,
				(matrix[0][0]*matrix[1][1]-matrix[1][0]*matrix[0][1])/det
			]
		]
	}
}
function matrixMult3313(matrix1,matrix2){
	let result=[]
	for(let a=0,la=3;a<la;a++){
		result.push(
			matrix1[a][0]*matrix2[0]+
			matrix1[a][1]*matrix2[1]+
			matrix1[a][2]*matrix2[2]
		)
	}
	return result
}
function circleMid(x1,y1,x2,y2,x3,y3){
	result=matrixMult3313(matrixInv3([
		[2*x1,2*y1,1],
		[2*x2,2*y2,1],
		[2*x3,2*y3,1],
	]),[-(x1**2+y1**2),-(x2**2+y2**2),-(x3**2+y3**2)])
	return [-result[0],-result[1],sqrt(result[0]**2+result[1]**2-result[2])]
}
function arcMid3(layer,keypoints,side){
	let mid=circleMid(...keypoints)
	if(side==0){
		layer.arc(mid[0],mid[1],mid[2]*2,mid[2]*2,
			-90+atan2(keypoints[0]-mid[0],-keypoints[1]+mid[1]),
			-90+atan2(keypoints[4]-mid[0],-keypoints[5]+mid[1])
		)
	}else{
		layer.arc(mid[0],mid[1],mid[2]*2,mid[2]*2,
			-90+atan2(keypoints[4]-mid[0],-keypoints[5]+mid[1]),
			-90+atan2(keypoints[0]-mid[0],-keypoints[1]+mid[1])
		)
	}
}
function specialCost(card){
	return card.spec.includes(5)||card.spec.includes(11)||card.spec.includes(21)||card.spec.includes(35)||card.spec.includes(40)||card.spec.includes(41)||card.spec.includes(55)||card.spec.includes(58)||card.spec.includes(59)||card.spec.includes(67)||card.spec.includes(92)
}
function legalTarget(type,lengthStart,lengthEnd,x,y){
	switch(type){
		case 0:
			if((x==y&&abs(x)>=lengthStart&&abs(x)<=lengthEnd||y==0&&abs(x)>=lengthStart&&abs(x)<=lengthEnd||x==0&&abs(y)>=lengthStart&&abs(y)<=lengthEnd)&&(x!=0||y!=0)){
				return true
			}
			return false
	}
}
function legalTargetDiagonal(type,lengthStart,lengthEnd,x,y){
	switch(type){
		case 0:
			if((x==-y&&abs(x)>=lengthStart&&abs(x)<=lengthEnd||x==y/2&&abs(x)>=lengthStart&&abs(x)<=lengthEnd||y==x/2&&abs(y)>=lengthStart&&abs(y)<=lengthEnd)&&(x!=0||y!=0)){
				return true
			}
			return false
	}
}
function distTarget(type,x,y){
	switch(type){
		case 0:
			if(x==y&&x!=0){
				return abs(x)
			}
			if(y==0&&x!=0){
				return abs(x)
			}
			if(x==0&&y!=0){
				return abs(y)
			}
			if(x==0&&y==0){
				return 0
			}
			return -1
	}
}
function distTargetDiagonal(type,x,y){
	switch(type){
		case 0:
			if(x==-y&&x!=0){
				return abs(x)
			}
			if(x==y/2&&x!=0){
				return abs(x)
			}
			if(y==x/2&&y!=0){
				return abs(y)
			}
			if(x==0&&y==0){
				return 0
			}
			return -1
	}
}
function targetDirection(type,x,y){
	switch(type){
		case 0:
			if(y==0&&x<0){
				return 0
			}
			if(x==y&&x<0){
				return 1
			}
			if(x==0&&y<0){
				return 2
			}
			if(y==0&&x>0){
				return 3
			}
			if(x==y&&x>0){
				return 4
			}
			if(x==0&&y>0){
				return 5
			}
			return -1
	}
}
function targetDirectionCombatant(type,combatant1,combatant2){
	return targetDirection(type,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)
}
function legalTargetCombatant(type,lengthStart,lengthEnd,combatant1,combatant2,tiles){
	switch(type){
		case 0:
			if(legalTarget(0,lengthStart,lengthEnd,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)){
				let length=distTarget(0,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)-1
				let valid=[]
				for(let a=0,la=length;a<la;a++){
					valid.push(false)
				}
				for(let a=0,la=tiles.length;a<la;a++){
					for(let b=0,lb=valid.length;b<lb;b++){
						if(tiles[a].occupied==0&&tiles[a].tilePosition.x==map((b+1)/(length+1),0,1,combatant1.tilePosition.x,combatant2.tilePosition.x)&&tiles[a].tilePosition.y==map((b+1)/(length+1),0,1,combatant1.tilePosition.y,combatant2.tilePosition.y)){
							valid[b]=true
						}
					}
				}
				for(let a=0,la=valid.length;a<la;a++){
					if(!valid[a]){
						return false
					}
				}
				return true
			}
		break
		case 1:
			if(legalTarget(0,lengthStart,lengthEnd,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)){
				let length=distTarget(0,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)-1
				for(a=0,la=tiles.length;a<la;a++){
					if(tiles[a].occupied==1&&legalTarget(0,0,length,tiles[a].tilePosition.x-combatant2.tilePosition.x,tiles[a].tilePosition.y-combatant2.tilePosition.y)&&targetDirection(0,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)==targetDirection(0,tiles[a].tilePosition.x-combatant2.tilePosition.x,tiles[a].tilePosition.y-combatant2.tilePosition.y)){
						return true
					}
				}
				return false
			}
		break
		case 2:
			return legalTarget(0,lengthStart,lengthEnd,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)
		case 3:
			if(legalTarget(0,lengthStart,lengthEnd,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)){
				let length=distTarget(0,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)-1
				for(a=0,la=tiles.length;a<la;a++){
					if(legalTarget(0,0,length,tiles[a].tilePosition.x-combatant2.tilePosition.x,tiles[a].tilePosition.y-combatant2.tilePosition.y)&&targetDirection(0,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)==targetDirection(0,tiles[a].tilePosition.x-combatant2.tilePosition.x,tiles[a].tilePosition.y-combatant2.tilePosition.y)){
						return false
					}
				}
				return true
			}
		break
		case 4:
			if(legalTarget(0,lengthStart,lengthEnd,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)){
				let length=distTarget(0,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)-1
				let valid=[]
				for(let a=0,la=length;a<la;a++){
					valid.push(false)
				}
				for(let a=0,la=tiles.length;a<la;a++){
					for(let b=0,lb=valid.length;b<lb;b++){
						if(tiles[a].occupied==0&&tiles[a].tilePosition.x==map((b+1)/(length+1),0,1,combatant1.tilePosition.x,combatant2.tilePosition.x)&&tiles[a].tilePosition.y==map((b+1)/(length+1),0,1,combatant1.tilePosition.y,combatant2.tilePosition.y)){
							valid[b]=true
						}
					}
				}
				for(let a=0,la=valid.length;a<la;a++){
					if(valid[a]){
						return false
					}
				}
				return true
			}
		break
	}
	return false
}
function legalTargetDiagonalCombatant(type,lengthStart,lengthEnd,combatant1,combatant2,tiles){
	switch(type){
		case 0:
			if(legalTargetDiagonal(0,lengthStart,lengthEnd,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)){
				let length=distTargetDiagonal(0,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)-1
				let valid=[]
				for(let a=0,la=length;a<la;a++){
					valid.push(false)
				}
				for(let a=0,la=tiles.length;a<la;a++){
					for(let b=0,lb=valid.length;b<lb;b++){
						if(tiles[a].occupied==0&&tiles[a].tilePosition.x==map((b+1)/(length+1),0,1,combatant1.tilePosition.x,combatant2.tilePosition.x)&&tiles[a].tilePosition.y==map((b+1)/(length+1),0,1,combatant1.tilePosition.y,combatant2.tilePosition.y)){
							valid[b]=true
						}
					}
				}
				for(let a=0,la=valid.length;a<la;a++){
					if(!valid[a]){
						return false
					}
				}
				return true
			}
		break
		case 1:
			if(legalTargetDiagonal(0,lengthStart,lengthEnd,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)){
				let length=distTargetDiagonal(0,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)-1
				for(a=0,la=tiles.length;a<la;a++){
					if(tiles[a].occupied==1&&legalTargetDiagonal(0,0,length,tiles[a].tilePosition.x-combatant2.tilePosition.x,tiles[a].tilePosition.y-combatant2.tilePosition.y)&&targetDirection(0,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)==targetDirection(0,tiles[a].tilePosition.x-combatant2.tilePosition.x,tiles[a].tilePosition.y-combatant2.tilePosition.y)){
						return true
					}
				}
				return false
			}
		break
		case 2:
			return legalTargetDiagonal(0,lengthStart,lengthEnd,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)
	}
	return false
}
function distTargetCombatant(type,combatant1,combatant2){
	return distTarget(type,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)
}
function distTargetDiagonalCombatant(type,combatant1,combatant2){
	return distTargetDiagonal(type,combatant1.tilePosition.x-combatant2.tilePosition.x,combatant1.tilePosition.y-combatant2.tilePosition.y)
}
function transformDirection(type,direction){
	switch(type){
		case 0:
			let actualDirection=(direction%360+540)%360-180
			if(abs(actualDirection+30)<=30){
				return [0,1]
			}else if(abs(actualDirection-30)<=30){
				return [1,1]
			}else if(abs(actualDirection+90)<=30){
				return [-1,0]
			}else if(abs(actualDirection-90)<=30){
				return [1,0]
			}else if(abs(actualDirection+150)<=30){
				return [-1,-1]
			}else if(abs(actualDirection-150)<=30){
				return [0,-1]
			}else{
				return [0,0]
			}
	}
}
function numeralizeDirection(type,direction){
	switch(type){
		case 0:
			let actualDirection=(direction%360+540)%360-180
			if(abs(actualDirection+60)<=15){
				return 11
			}else if(abs(actualDirection+30)<=15){
				return 10
			}else if(abs(actualDirection)<=15){
				return 9
			}else if(abs(actualDirection-30)<=15){
				return 8
			}else if(abs(actualDirection-60)<=15){
				return 7
			}else if(abs(actualDirection-90)<=15){
				return 6
			}else if(abs(actualDirection-120)<=15){
				return 5
			}else if(abs(actualDirection-150)<=15){
				return 4
			}else if(abs(actualDirection-180)<=15||abs(actualDirection+180)<=15){
				return 3
			}else if(abs(actualDirection+150)<=15){
				return 2
			}else if(abs(actualDirection+120)<=15){
				return 1
			}else if(abs(actualDirection+90)<=15){
				return 0
			}else{
				return -1
			}
	}
}
function directionCombatant(combatant1,combatant2){
	return atan2(combatant1.relativePosition.x-combatant2.relativePosition.x,combatant1.relativePosition.y-combatant2.relativePosition.y)
}
function sortNumbers(numbers){
	return numbers.length<=1?numbers:mergeNumbers(sortNumbers(numbers.slice(0,floor(numbers.length/2))),sortNumbers(numbers.slice(floor(numbers.length/2),numbers.length)))
}
function mergeNumbers(left,right){
	let result=[]
	while(left.length>0&&right.length>0){
		result.push((left[0]<=right[0]?left:right).shift())
	}
	return [...result,...left,...right]
}
function sortNumbersBad(numbers){
	return numbers.length<=1?numbers:[Math.min.apply(null,numbers),...sortNumbersBad([...numbers.slice(0,numbers.indexOf(Math.min.apply(null,numbers))),...numbers.slice(numbers.indexOf(Math.min.apply(null,numbers))+1,numbers.length)])]
}
function sortNumbersUnique(numbers){
	return sortNumbers(numbers).filter(function(object,index,array){return index==0||object!=array[index-1]})
}
function prime(value){
	if(value<=1){
		return false
	}
	for(let a=2,la=sqrt(value);a<la;a++){
		if(value%a==0){
			return false
		}
	}
	return true
}
function even(pos,total){
    return pos-total*0.5+0.5
}
function evens(num){
    let result=[]
    let left=1
    for(let a=0,la=num;a<la;a++){
        result.push(left*(random(0,1)**(la-a-1)))
        left-=last(result)
    }
    return result
}
function factor(num){
    let current=num
    let div=2
    let set=[]
    while(current>div){
        if(current%div==0){
            current/=div
            set.push(div)
        }else{
            div++
        }
    }
    set.push(current)
    return set.join(`, `)
}
function smoothAnim(anim,trigger,minPoint,maxPoint,speed){
	if(trigger&&anim<maxPoint){
		return min(round(anim*speed+1)/speed,maxPoint)
	}
	if(!trigger&&anim>minPoint){
		return max(round(anim*speed-1)/speed,minPoint)
	}
	return anim
}
function updateMouse(layer){
	inputs.mouse.x=mouseX
	inputs.mouse.y=mouseY
	inputs.rel.x=(inputs.mouse.x-width/2)/stage.scale+layer.width/2
	inputs.rel.y=(inputs.mouse.y-height/2)/stage.scale+layer.height/2
	inputs.prev.x=pmouseX
	inputs.prev.y=pmouseY
	inputs.prevRel.x=(inputs.prev.x-width/2)/stage.scale+layer.width/2
	inputs.prevRel.y=(inputs.prev.y-height/2)/stage.scale+layer.height/2
}
function antiOrb(orb){
	switch(orb){
		case 0: return 1
		case 1: return 0
		case 2: return 2
		case 3: return 14
		case 4: return 6
		case 5: return 15
		case 6: return 4
		case 7: return 8
		case 8: return 7
		case 9: return 10
		case 10: return 9
		case 11: return 18
		case 12: return 16
		case 13: return 13
		case 14: return 3
		case 15: return 5
		case 16: return 12
		case 17: return 19
		case 18: return 11
		case 19: return 17
	}
}
function uniqueArray(array){
	for(let a=0,la=array.length;a<la;a++){
		for(let b=a+1,lb=array.length;b<lb;b++){
			if(array[a]==array[b]){
				print(array[a])
			}
		}
	}
}
function randomEdition(){
	return randin([1,1,1,2,2,2,3,3,3,10,10,10,4,5,6,9])
}
//mark mech
function mtgPlayerColor(player){
	/*
	0-colorless
	1-white
	2-blue
	3-black
	4-green
	5-red
	6-rainbow
	*/
	switch(player){
		case 0: return [0]
		case 1: return [4]
		case 2: return [1]
		case 3: return [3]
		case 4: return [5]
		case 5: return [2]
		case 6: return [3,4]
		case 7: return [4,5]
		case 8: return [1,5]
		case 9: return [1,4]
		case 10: return [3,5]
		case 11: return [2,3]
		case 12: return [1,3]
		case 13: return [1,2]
		case 14: return [2,5]
		case 15: return [2,4]
		case 16: return [1,2,4]
		case 17: return [1,4,5]
		case 18: return [1,2,3]
		case 19: return [3,4,5]
		case 20: return [2,3,5]
		case 21: return [1,3,4]
		case 22: return [2,3,4]
		case 23: return [1,2,5]
		case 24: return [2,4,5]
		case 25: return [1,3,5]
		case 26: return [0,2,3]
		default: return [6]
	}
}
function mtgManaBase(player){
	let playerColor=mtgPlayerColor(player)
	let missing=[]
	for(let a=0,la=5;a<la;a++){
		if(!playerColor.includes(a+1)){
			missing.push(a+1)
		}
	}
	let result=[]
	if(playerColor.length==3){
		result=[
			[playerColor[0],playerColor[0],playerColor[1],playerColor[1],playerColor[2]],
			[playerColor[0],playerColor[0],playerColor[1],playerColor[2],playerColor[2]],
			[playerColor[0],playerColor[1],playerColor[1],playerColor[2],playerColor[2]],
			[playerColor[0],playerColor[0],playerColor[0],playerColor[1],playerColor[1]],
			[playerColor[0],playerColor[0],playerColor[1],playerColor[1],playerColor[1]],
			[playerColor[0],playerColor[0],playerColor[0],playerColor[2],playerColor[2]],
			[playerColor[0],playerColor[0],playerColor[2],playerColor[2],playerColor[2]],
			[playerColor[1],playerColor[1],playerColor[1],playerColor[2],playerColor[2]],
			[playerColor[1],playerColor[1],playerColor[2],playerColor[2],playerColor[2]]
		]
	}else if(playerColor.length==2){
		result=[
			[playerColor[0],playerColor[0],playerColor[0],playerColor[1],playerColor[1]],
			[playerColor[0],playerColor[0],playerColor[1],playerColor[1],playerColor[1]],
			[playerColor[0],playerColor[0],playerColor[1],playerColor[1],missing[0]],
			[playerColor[0],playerColor[0],playerColor[1],playerColor[1],missing[1]],
			[playerColor[0],playerColor[0],playerColor[1],playerColor[1],missing[2]]
		]
	}else{
		result=[
			[playerColor[0],playerColor[0],playerColor[0],missing[0],missing[0]],
			[playerColor[0],playerColor[0],playerColor[0],missing[1],missing[1]],
			[playerColor[0],playerColor[0],playerColor[0],missing[2],missing[2]],
			[playerColor[0],playerColor[0],playerColor[0],missing[3],missing[3]]
		]
	}
	if(variants.prism||variants.ultraprism||variants.junk){
		result.push([1,2,3,4,5])
	}
	return result
}
function mtgCombineColor(base1,base2){
	/*
	0-colorless
	1-white
	2-blue
	3-black
	4-green
	5-red
	6-rainbow

	7-white+blue
	8-white+black
	9-white+green
	10-white+red
	11-blue+black
	12-blue+green
	13-blue+red
	14-black+green
	15-black+red
	16-green+red
	*/
	switch(base1){
		case 1:
			switch(base2){
				case 1:
					return 1
				case 2:
					return 7
				case 3:
					return 8
				case 4:
					return 9
				case 5:
					return 10
				default:
					return 6
			}
		case 2:
			switch(base2){
				case 1:
					return 7
				case 2:
					return 2
				case 3:
					return 11
				case 4:
					return 12
				case 5:
					return 13
				default:
					return 6
			}
		case 3:
			switch(base2){
				case 1:
					return 8
				case 2:
					return 11
				case 3:
					return 3
				case 4:
					return 14
				case 5:
					return 15
				default:
					return 6
			}
		case 4:
			switch(base2){
				case 1:
					return 9
				case 2:
					return 12
				case 3:
					return 14
				case 4:
					return 4
				case 5:
					return 16
				default:
					return 6
			}
		case 5:
			switch(base2){
				case 1:
					return 10
				case 2:
					return 13
				case 3:
					return 15
				case 4:
					return 16
				case 5:
					return 5
				default:
					return 6
			}
		default: return 6
	}
}
function mtgSplitColor(base){
	switch(base){
        case 7:
            return [1,2]
        case 8:
            return [1,3]
        case 9:
            return [1,4]
        case 10:
            return [1,5]
        case 11:
            return [2,3]
        case 12:
            return [2,4]
        case 13:
            return [2,5]
        case 14:
            return [3,4]
        case 15:
            return [3,5]
        case 16:
            return [4,5]
		default:
			return [base]
	}
}
function mtgAutoCost(mana,cost,variant,args,bypass){
	let spend=[]
	let manaLeft=copyArray(mana)
	let costLeft=[]
	try{
		costLeft=copyArray(cost)
	}catch(error){
		console.log(`Cannot Parse Card Costing ${cost}`)
		noLoop()
	}
	for(let a=0,la=costLeft.length;a<la;a++){
		if(costLeft[a]==6){
			if(manaLeft[6]>0){
				manaLeft[6]--
				costLeft.splice(a,1)
				a--
				la--
				spend.push(6)
			}else if(!bypass){
				return -1
			}
		}
	}
	for(let a=0,la=costLeft.length;a<la;a++){
		if(costLeft[a]>=0&&costLeft[a]<=5){
			if(manaLeft[costLeft[a]]>0){
				manaLeft[costLeft[a]]--
				spend.push(costLeft[a])
				costLeft.splice(a,1)
				a--
				la--
			}else if(manaLeft[6]>0){
				manaLeft[6]--
				costLeft.splice(a,1)
				a--
				la--
				spend.push(6)
			}else if(!bypass){
				return -1
			}
		}
	}
	let effectiveManaLeft=copyArray(manaLeft)
	let totals=sortNumbersUnique(manaLeft)
	let priority=[]
	for(let a=0,la=totals.length;a<la;a++){
		for(let b=0,lb=totals.length;b<lb;b++){
			if(manaLeft[b]==totals[a]){
				priority.push(b)
			}
		}
	}
	switch(variant){
		case 1: case 3:
			for(let a=0,la=args[0].length;a<la;a++){
				for(let b=0,lb=args[0][a].cost.length;b<lb;b++){
					if(args[0][a].cost[b]>=0&&args[0][a].cost[b]<=6){
						effectiveManaLeft[args[0][a].cost[b]]--
					}
				}
			}
			for(let a=0,la=args[0].length;a<la;a++){
				for(let b=0,lb=args[0][a].cost.length;b<lb;b++){
					if(args[0][a].cost[b]>=7&&args[0][a].cost[b]<=16){
						let split=mtgSplitColor(args[0][a].cost[b])
						if(effectiveManaLeft[split[0]]>effectiveManaLeft[split[1]]){
							effectiveManaLeft[split[0]]--
						}else if(effectiveManaLeft[split[0]]<effectiveManaLeft[split[1]]){
							effectiveManaLeft[split[1]]--
						}else if(manaLeft[split[0]]>manaLeft[split[1]]&&manaLeft[split[0]]>0){
							effectiveManaLeft[split[0]]--
						}else if(manaLeft[split[0]]<manaLeft[split[1]]&&manaLeft[split[1]]>0){
							effectiveManaLeft[split[1]]--
						}else{
							effectiveManaLeft[split[0]]-=0.5
							effectiveManaLeft[split[1]]-=0.5
						}
					}
				}
			}
		break
	}
	let hybridTotal=[]
	for(let a=0,la=costLeft.length;a<la;a++){
		if(costLeft[a]>=7&&costLeft[a]<=16){
			hybridTotal.push(costLeft[a])
			costLeft.splice(a,1)
			a--
			la--
		}
	}
	if(hybridTotal.length>0){
		let parsingMana=copyArray(effectiveManaLeft)
		parsingMana[6]=0
		let hybridSpend=hybridRecurse(0,parsingMana,hybridTotal,[],priority,variant==2?1:variant)
		if(hybridSpend[0]==-1){
			hybridSpend=hybridRecurse(0,effectiveManaLeft,hybridTotal,[],priority,variant==2?1:variant)
			if(hybridSpend[0]==-1){
				hybridSpend=hybridRecurse(0,manaLeft,hybridTotal,[],priority,variant)
				if(hybridSpend[0]==-1){
					hybridSpend=[[],[hybridTotal]]
					if(!bypass){
						return -1
					}
				}
			}
		}
		for(let a=0,la=hybridSpend[0].length;a<la;a++){
			effectiveManaLeft[hybridSpend[0][a]]--
			manaLeft[hybridSpend[0][a]]--
			spend.push(hybridSpend[0][a])
		}
		for(let a=0,la=hybridSpend[1].length;a<la;a++){
			costLeft.push(hybridSpend[1][a])
		}
	}
	totals=sortNumbersUnique(manaLeft)
	priority=[]
	for(let a=0,la=totals.length;a<la;a++){
		for(let b=0,lb=manaLeft.length;b<lb;b++){
			if(manaLeft[b]==totals[a]){
				priority.push(b)
			}
		}
	}
	for(let a=0,la=costLeft.length;a<la;a++){
		if(costLeft[a]==-1){
			let spent=false
			let effectiveTotals=sortNumbers(effectiveManaLeft)
			for(let b=0,lb=effectiveTotals.length;b<lb;b++){
				for(let c=0,lc=priority.length;c<lc;c++){
					if(priority[lc-1-c]!=6&&manaLeft[priority[lc-1-c]]==effectiveTotals[lb-1-b]&&effectiveManaLeft[priority[lc-1-c]]>0&&manaLeft[priority[lc-1-c]]>0){
						manaLeft[priority[lc-1-c]]--
						effectiveManaLeft[priority[lc-1-c]]--
						costLeft.splice(a,1)
						a--
						la--
						spend.push(priority[lc-1-c])
						b=lb
						c=lc
						spent=true
					}
				}
			}
			if(!spent){
				effectiveTotals=sortNumbers(manaLeft)
				for(let b=0,lb=effectiveTotals.length;b<lb;b++){
					for(let c=0,lc=priority.length;c<lc;c++){
						if(priority[lc-1-c]!=6&&manaLeft[priority[lc-1-c]]==effectiveTotals[lb-1-b]&&manaLeft[priority[lc-1-c]]>0){
							manaLeft[priority[lc-1-c]]--
							costLeft.splice(a,1)
							a--
							la--
							spend.push(priority[lc-1-c])
							b=lb
							c=lc
							spent=true
						}
					}
				}
				if(!spent){
					if(manaLeft[6]>0){
						manaLeft[6]--
						costLeft.splice(a,1)
						a--
						la--
						spend.push(6)
					}else if(!bypass){
						return -1
					}
				}
			}
		}
	}
	for(let a=0,la=costLeft.length;a<la;a++){
		if(costLeft[a]==-3){
			if(variant==2){
				for(let b=0,lb=manaLeft.length;b<lb;b++){
					if(manaLeft[b]>0){
						for(let c=0,lc=manaLeft[b];c<lc;c++){
							spend.push(b)
						}
						manaLeft[b]=0
					}
				}
			}
			costLeft.splice(a,1)
			a--
			la--
		}
	}
	if(costLeft.length>0&&(variant==0||variant==3)){
		console.log(costLeft,'Failed MTG Spending Calculation')
		return -1
	}
	switch(variant){
		case 0: case 1: case 3:
			return spend
		case 2:
			return [spend,costLeft]
	}
}
function hybridRecurse(depth,mana,cost,spent,priority,variant){
	if(cost.length==0){
		return [spent,[]]
	}else{
		let possible=mtgSplitColor(cost[0])
		let higher=mana[possible[0]]==mana[possible[1]]?(priority.indexOf(possible[0])>priority.indexOf(possible[1])?0:1):(mana[possible[0]]>mana[possible[1]]?0:1)
		if(mana[possible[higher]]>0){
			let resultMana=copyArray(mana)
			resultMana[possible[higher]]--
			let attempt=hybridRecurse(depth+1,resultMana,cost.slice(1,cost.length),spent.concat(possible[higher]),priority,variant)
			if(attempt!=-1){
				return attempt
			}
		}
		if(mana[possible[1-higher]]>0){
			let resultMana=copyArray(mana)
			resultMana[possible[1-higher]]--
			let attempt=hybridRecurse(depth+1,resultMana,cost.slice(1,cost.length),spent.concat(possible[1-higher]),priority,variant)
			if(attempt!=-1){
				return attempt
			}
		}
		if(mana[6]>0){
			let resultMana=copyArray(mana)
			resultMana[6]--
			let attempt=hybridRecurse(depth+1,resultMana,cost.slice(1,cost.length),spent.concat(6),priority,variant)
			if(attempt!=-1){
				return attempt
			}
		}
		return [variant==2?spent:-1,cost]
	}
}
function total7(list){
	return list[0]+list[1]+list[2]+list[3]+list[4]+list[5]+list[6]
}
//mark mtg
function qa(name=''){
	let type=findNameApprox(name,types.card)
	if(type>=0){
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.add(type,0,current.standardColorize(type))
		return 'Added'
	}else{
		return 'Invalid'
	}
}
function qae(name,edition){
	let type=findNameApprox(name,types.card)
	if(type>=0){
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.add(type,0,current.standardColorize(type),edition)
		return 'Added'
	}else{
		return 'Invalid'
	}
}
function qad(name,quantity=1,level=0,color=0){
	let type=findNameApprox(name,types.card)
	if(type>=0){
		for(let a=0,la=quantity;a<la;a++){
			current.cardManagers[constrain(current.turn.main,0,current.players-1)].deck.add(type,level,color)
			current.cardManagers[constrain(current.turn.main,0,current.players-1)].deck.cards[current.cardManagers[constrain(current.turn.main,0,current.players-1)].deck.cards.length-1].colorful=true
		}
		return 'Added'
	}else{
		return 'Invalid'
	}
}
function quickAdd(name){
	let type=findNameApprox(name,types.card)
	if(type>=0){
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.add(type,0,0)
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards[current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards.length-1].colorful=true
		return 'Added'
	}else{
		return 'Invalid'
	}
}
function quickAddAlly(name){
	let type=findNameApprox(name,types.card)
	if(type>=0){
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.add(type,0,0)
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards[current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards.length-1].colorful=true
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards[current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards.length-1].spec.push(55)
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards[current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards.length-1].cost=99
		return 'Added'
	}else{
		return 'Invalid'
	}
}
function quickAddSec(name){
	let type=findNameApprox(name,types.card)
	if(type>=0){
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.add(type,0,types.card[type].list>=0&&types.card[type].list<=constants.playerNumber+5?types.card[type].list:0)
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards[current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards.length-1].cost=0
		return 'Added'
	}else{
		return 'Invalid'
	}
}
function quickAddEdition(name,edition){
	let type=findNameApprox(name,types.card)
	if(type>=0){
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.add(type,0,0,edition)
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards[current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards.length-1].colorful=true
		return 'Added'
	}else{
		return 'Invalid'
	}
}
function quickAddFull(name,group=0,level=0,color=0){
	let type=findNameApprox(name,types.card)
	if(type>=0){
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].getList(group).add(type,level,color)
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].getList(group).cards[current.cardManagers[constrain(current.turn.main,0,current.players-1)].getList(group).cards.length-1].colorful=true
		return 'Added'
	}else{
		return 'Invalid'
	}
}
function quickSummon(name){
	current.combatantManager.summonCombatant({x:0,y:0},findName(name,types.combatant),-30+floor(random(0,2))*60)
}
function quickSummonB(name){
	current.combatantManager.summonCombatant({x:0,y:0},findName(name,types.combatant),-30+floor(random(0,2))*60)
	current.counter.enemy--
}
function quickEvent(num=-1){
	if(num!=-1){
		constants.event=num
	}else if(constants.event==undefined){
		constants.event=0
	}else{
		constants.event++
	}
	event(types.event[current.eventManagers[0].listing.event[constants.event]].name)
}
function kill(index){
	if(index<current.combatantManager.combatants.length){
		current.combatantManager.combatants[index].life=0
		if(current.combatantManager.combatants[index].getStatus('Cannot Die')>0){
			current.combatantManager.combatants[index].status.main[findList('Cannot Die',current.combatantManager.combatants[index].status.name)]=0
		}
		return 'Dead'
	}else{
		return 'Invalid'
	}
}
function massacre(index){
	for(let a=index,la=current.combatantManager.combatants.length;a<la;a++){
		current.combatantManager.combatants[a].life=0
	}
	return 'Dead'
}
function player(index){
	return current.combatantManager.combatants[index]
}
function enemy(index){
	return current.combatantManager.combatants[index+current.players]
}
function manager(index){
	return current.cardManagers[index]
}
function money(value){
	for(let a=0,la=current.players;a<la;a++){
		current.addCurrency(value,a)
	}
}
function combo(value){
	current.combatantManager.combatants[0].combo+=value
}
function metal(value){
	current.combatantManager.combatants[0].metal+=value
}
function stance(value){
	current.combatantManager.combatants[0].enterStance(value)
}
function mantra(value){
	current.combatantManager.combatants[0].mantra+=value
}
function elemental(){
	current.combatantManager.combatants[0].gainVision(12)
}
function wish(value){
	current.combatantManager.combatants[0].wish+=value
}
function histogram(histogram){
	stage.scene='histogram'
	graphics.test=histogram
	if(isLooping()){
		types.card=[...types.card,...types.invalid]
	}else{
		draw()
	}
}
function followup(){
	//quickAddFull('Overflowing',1,0,0)
	quickAddFull('Lonely\nHeart',1,0,0)
}
function edition(edition){
	current.cardManagers[0].hand.cards[0].edition=edition
}
function fight(name){
	//current.setupBattle(types.encounter[findName(name,types.encounter)])
	current.setupBattle(types.encounter[findNameApprox(name,types.encounter)])
}
function quickNode(type){
	current.nodeManager.enterNode(type)
	transition.trigger=true
}
function quickDraw(){
	for(let a=0,la=4;a<la;a++){
		quickAddFull('Strike',1,0,0)
		quickAddFull('Defend',1,0,0)
		quickAddFull('Step',1,0,0)
		quickAddFull('Think',1,0,0)
	}
}
function quickDiscard(){
	for(let a=0,la=4;a<la;a++){
		quickAddFull('Strike',3,0,0)
		quickAddFull('Defend',3,0,0)
		quickAddFull('Step',3,0,0)
		quickAddFull('Think',3,0,0)
	}
}
function quickPop(){
	for(let a=0,la=100;a<la;a++){
		quickAddFull('Strike',0,0,0)
	}
}
function quickBuild(){
	metal(100)
	qa('Build\nTurret')
	qa('Build\nProjector')
	qa('Build\nStrengthener')
}
function event(name){
	stage.scene='event'
	graphics.staticBackground.clear()
	setupBackground(5,graphics.staticBackground)
    //current.eventManagers.forEach(eventManager=>eventManager.event=findName(name,types.event))
	current.eventManagers.forEach(eventManager=>eventManager.event=findNameApprox(name,types.event))
    current.eventManagers.forEach(eventManager=>eventManager.setup())
    current.combatantManager.resetCombatants()
}
function rEvent(){
	event(types.event[randin(current.eventManagers[0].listing.event)].name)
}
function status(name){
	//return findList(name,current.combatantManager.combatants[0].status.name)
	return findList(name,constants.status.name)
}
function st(name){
	player(0).statusEffect(name,1)
}
function upgrade(){
	current.cardManagers[current.turn.main].allEffect(2,4)
}
function quickRelic(type,player=0){
	current.relicManager.addRelic(type,player)
}
function quickItem(type,player=0){
	current.itemManager.addItem(type,player)
}
function qi(name){
	for(let a=0,la=current.players;a<la;a++){
		current.itemManager.addItem(findName(name,types.item),a)
	}
}
function cursed(){
	for(let a=0,la=current.combatantManager.combatants.length;a<la;a++){
		current.combatantManager.combatants[a].goal.anim.direction=0
	}
}
//mark run
function oracle(){
	current.overlayManager.overlays[35][0].active=true
    current.overlayManager.overlays[35][0].activate([0,-99])
	for(let a=0,la=current.overlayManager.overlays[35][0].cards.length;a<la;a++){
		let cardData=current.overlayManager.overlays[35][0].cards[a]
		cardData.display()
	}
	options.tooltip=false
}
function oracleCut(start,end){
	current.overlayManager.overlays[35][0].active=true
    current.overlayManager.overlays[35][0].activate([0,-99])
	current.overlayManager.overlays[35][0].cards=current.overlayManager.overlays[35][0].cards.filter(card=>card.attack>=start&&card.attack<end)
    current.overlayManager.overlays[35][0].activate([-99])
	for(let a=0,la=current.overlayManager.overlays[35][0].cards.length;a<la;a++){
		let cardData=current.overlayManager.overlays[35][0].cards[a]
		cardData.display()
	}
	options.tooltip=false
}
function oracleCost(min,max){
	current.overlayManager.overlays[35][0].active=true
    current.overlayManager.overlays[35][0].activate([0,-99])
	current.overlayManager.overlays[35][0].cards=current.overlayManager.overlays[35][0].cards.filter(card=>card.cost>=min&&card.cost<=max)
    current.overlayManager.overlays[35][0].activate([-99])
	for(let a=0,la=current.overlayManager.overlays[35][0].cards.length;a<la;a++){
		let cardData=current.overlayManager.overlays[35][0].cards[a]
		cardData.display()
	}
	options.tooltip=false
}
function oracleRarity(rarity){
	current.overlayManager.overlays[35][0].active=true
    current.overlayManager.overlays[35][0].activate([0,-99])
	current.overlayManager.overlays[35][0].cards=current.overlayManager.overlays[35][0].cards.filter(card=>card.rarity==rarity)
    current.overlayManager.overlays[35][0].activate([-99])
	for(let a=0,la=current.overlayManager.overlays[35][0].cards.length;a<la;a++){
		let cardData=current.overlayManager.overlays[35][0].cards[a]
		cardData.display()
	}
	options.tooltip=false
}
function oracleClass(cardClass){
	current.overlayManager.overlays[35][0].active=true
    current.overlayManager.overlays[35][0].activate([0,-99])
	current.overlayManager.overlays[35][0].cards=current.overlayManager.overlays[35][0].cards.filter(card=>card.class==cardClass)
    current.overlayManager.overlays[35][0].activate([-99])
	for(let a=0,la=current.overlayManager.overlays[35][0].cards.length;a<la;a++){
		let cardData=current.overlayManager.overlays[35][0].cards[a]
		cardData.display()
	}
	options.tooltip=false
}
function oracleOrder(list=-1){
	current.overlayManager.overlays[35][0].active=true
    current.overlayManager.overlays[35][0].activate([0,-99])
	let z=(card)=>{return typeof card.attack=='object'?max(card.attack[0],card.attack[1]):card.attack}
	if(list!=-1){
		current.overlayManager.overlays[35][0].cards=current.overlayManager.overlays[35][0].cards.filter(card=>list==current.collectionManager.overListing(types.card[card.type])[0])
	}
	current.overlayManager.overlays[35][0].cards=current.overlayManager.overlays[35][0].cards.sort((a,b)=>z(a)-z(b))
    current.overlayManager.overlays[35][0].activate([-99])
	for(let a=0,la=current.overlayManager.overlays[35][0].cards.length;a<la;a++){
		let cardData=current.overlayManager.overlays[35][0].cards[a]
		cardData.display()
	}
	options.attack=true
	options.tooltip=false
}
function rOracle(rarity=0){
	if(rarity!=0){
		current.overlayManager.overlays[142][0].args[1]=[rarity]
		if(rarity==-1){
			current.relicManager.everyListing()
			current.overlayManager.overlays[142][0].args[1]=[-3,-2,-1,0,1,2,3,4,5]
		}
	}
	current.overlayManager.overlays[142][0].active=true
    current.overlayManager.overlays[142][0].activate()
	options.tooltip=false
}
function generalizedSearch(test,type,subtract){
	current.overlayManager.overlays[35][0].active=true
    current.overlayManager.overlays[35][0].activate([0])
	for(let a=0,la=current.overlayManager.overlays[35][0].cards.length;a<la;a++){
		let cardData=current.overlayManager.overlays[35][0].cards[a]
		//cardData.desc=cardData.description(cardData.attack,cardData.effect,cardData.spec,cardData.target)
		cardData.desc=cardData.description(cardData.attack,cardData.effect,cardData.spec,cardData.target).replaceAll('\n',' ')
		if(cardData.desc.includes(test)&&(subtract==undefined||!cardData.desc.includes(subtract))){
			console.log(cardData.name.replace('\n',' '),'\n',cardData.desc)
		}
	}
	if(type==1){
		current.overlayManager.overlays[115][0].active=true
		current.overlayManager.overlays[115][0].activate([0])
		for(let a=0,la=current.overlayManager.overlays[115][0].cards.length;a<la;a++){
			let cardData=current.overlayManager.overlays[115][0].cards[a]
			//cardData.desc=cardData.description(cardData.attack,cardData.effect,cardData.spec,cardData.target)
			cardData.desc=cardData.description(cardData.attack,cardData.effect,cardData.spec,cardData.target).replaceAll('\n',' ')
			if(cardData.desc.includes(test)&&(subtract==undefined||!cardData.desc.includes(subtract))){
				console.log(cardData.name.replace('\n',' '),'\n',cardData.desc)
			}
		}
	}
}
function generalizedSearch2(test,type,subtract){
	let set=[]
	current.overlayManager.overlays[35][0].active=true
    //current.overlayManager.overlays[35][0].activate([0])
	current.overlayManager.overlays[35][0].activate([0,-99])
	for(let a=0,la=current.overlayManager.overlays[35][0].cards.length;a<la;a++){
		let cardData=current.overlayManager.overlays[35][0].cards[a]
		//cardData.desc=cardData.description(cardData.attack,cardData.effect,cardData.spec,cardData.target)
		cardData.desc=cardData.description(cardData.attack,cardData.effect,cardData.spec,cardData.target).replaceAll('\n',' ')
		if(
			(cardData.desc.includes(test)||typeof test=='object'&&test.some(t=>cardData.desc.includes(t)))&&
			(subtract==undefined||!(cardData.desc.includes(subtract)||typeof subtract=='object'&&subtract.some(t=>cardData.desc.includes(t))))
		){
			set.push(cardData.name)
		}
	}
	if(type==1){
		current.overlayManager.overlays[115][0].active=true
		//current.overlayManager.overlays[115][0].activate([0])
		current.overlayManager.overlays[115][0].activate([0,-99])
		for(let a=0,la=current.overlayManager.overlays[115][0].cards.length;a<la;a++){
			let cardData=current.overlayManager.overlays[115][0].cards[a]
			//cardData.desc=cardData.description(cardData.attack,cardData.effect,cardData.spec,cardData.target)
			cardData.desc=cardData.description(cardData.attack,cardData.effect,cardData.spec,cardData.target).replaceAll('\n',' ')
			if(
				(cardData.desc.includes(test)||typeof test=='object'&&test.some(t=>cardData.desc.includes(t)))&&
				(subtract==undefined||!(cardData.desc.includes(subtract)||typeof subtract=='object'&&subtract.some(t=>cardData.desc.includes(t))))
			){
				set.push(cardData.name)
			}
		}
		current.overlayManager.overlays[115][0].active=false
	}
	current.overlayManager.overlays[35][0].args[2]=4
	current.overlayManager.overlays[35][0].activate([0,set])
}
function movebuildle(){
	current.overlayManager.overlays.push([new overlay(current.overlayManager.layer,current.overlayManager.battle,0,27,[])])
	current.overlayManager.overlays[current.overlayManager.overlays.length-1][0].active=true
    current.overlayManager.overlays[current.overlayManager.overlays.length-1][0].activate([])
}
function viewColors(){
	current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards=[]
	current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.add(findName('Charm\nQuark',types.card),0,0)
	current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards[current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.cards.length-1].colorful=true
	current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.compact=0.45
	for(let a=0,la=constants.playerNumber+6;a<la;a++){
		current.cardManagers[constrain(current.turn.main,0,current.players-1)].hand.add(1,0,a,0)
	}
}
//mark view
function checkDupes(){
	let setName=['Cards','Relics','Events']
	let sets=[[],[],[]]
	/*for(let a=0,la=types.card.length;a<la;a++){
		for(let b=a+1,lb=types.card.length;b<lb;b++){
			if(types.card[a].name==types.card[b].name&&types.card[a].name.length>0&&a!=b){
				sets[0].push(types.card[a].name)
			}
		}
	}*/
	let names=types.card.map(card=>card.name).sort()
	for(let a=0,la=types.card.length-1;a<la;a++){
		if(names[a]==names[a+1]){
			sets[0].push(names[a])
		}
	}
	for(let a=0,la=types.relic.length;a<la;a++){
		for(let b=a+1,lb=types.relic.length;b<lb;b++){
			if(types.relic[a].name==types.relic[b].name&&types.relic[a].name.length>0&&a!=b&&types.relic[a].mtg==types.relic[b].mtg){
				sets[1].push(types.relic[a].name)
			}
		}
	}
	for(let a=0,la=types.event.length;a<la;a++){
		for(let b=a+1,lb=types.event.length;b<lb;b++){
			if(types.event[a].name==types.event[b].name){
				sets[2].push(types.event[a].name)
			}
		}
	}
	let total=sets.filter(set=>set.length>0).length
	sets.forEach((set,index)=>{
		if(set.length>0){
			if(total>=2){
				print(`${setName[index]}:`)
			}
			set.forEach(item=>print(item))
		}
	})
}
function checkDupeBaseLevels(){
	for(let a=0,la=types.card.length;a<la;a++){
		types.card[a].levels[0].spec=[]
	}
	for(let a=0,la=types.card.length;a<la;a++){
		//if(types.card[a].levels[0].attack!=0&&types.card[a].levels[0].attack!=1&&types.card[a].levels[0].attack!=2&&types.card[a].levels[0].attack!=3&&types.card[a].levels[0].attack!=41&&types.card[a].levels[0].attack!=1192){
		for(let b=a+1,lb=types.card.length;b<lb;b++){
			if(
				types.card[a].levels[0].attack==types.card[b].levels[0].attack&&a!=b&&JSON.stringify(types.card[a].levels[0])==JSON.stringify(types.card[b].levels[0])&&
				types.card[a].mtg.levels[0].attack==types.card[b].mtg.levels[0].attack&&a!=b&&JSON.stringify(types.card[a].mtg.levels[0])==JSON.stringify(types.card[b].mtg.levels[0])
			){
				console.log(`${types.card[a].name} = ${types.card[b].name}`)
			}
		}
		//}
	}
}
function checkDupeDoubleLevels(){
	for(let a=0,la=types.card.length;a<la;a++){
		types.card[a].levels[0].spec=[]
		types.card[a].levels[1].spec=[]
	}
	for(let a=0,la=types.card.length;a<la;a++){
		//if(types.card[a].levels[0].attack!=0&&types.card[a].levels[0].attack!=1&&types.card[a].levels[0].attack!=2&&types.card[a].levels[0].attack!=3&&types.card[a].levels[0].attack!=41&&types.card[a].levels[0].attack!=1192){
		for(let b=a+1,lb=types.card.length;b<lb;b++){
			if(
				types.card[a].levels[0].attack==types.card[b].levels[0].attack&&a!=b&&JSON.stringify(types.card[a].levels[0])==JSON.stringify(types.card[b].levels[0])&&JSON.stringify(types.card[a].levels[1])==JSON.stringify(types.card[b].levels[1])&&
				types.card[a].mtg.levels[0].attack==types.card[b].mtg.levels[0].attack&&a!=b&&JSON.stringify(types.card[a].mtg.levels[0])==JSON.stringify(types.card[b].mtg.levels[0])&&JSON.stringify(types.card[a].mtg.levels[1])==JSON.stringify(types.card[b].mtg.levels[1])
			){
				console.log(`${types.card[a].name} = ${types.card[b].name}`)
			}
		}
		//}
	}
}
function checkEvent(){
	for(let a=0,la=types.event.length;a<la;a++){
		for(let b=0,lb=types.event[a].pages.length;b<lb;b++){
			if(
				types.event[a].pages[b].option.length!=types.event[a].pages[b].optionDesc.length||
				types.event[a].pages[b].option.length!=types.event[a].pages[b].link.length
			){
				print(types.event[a].name,b)
			}
		}
	}
}
function checkExists(start=-1,end=-1){
	if(end<start){
		return
	}
	if(start==-1||end==-1){
		let bounds=[0,0]
		for(let a=0,la=types.card.length;a<la;a++){
			let incl=[]
			for(let b=0,lb=types.card[a].levels.length;b<lb;b++){
				if(types.card[a].levels[b].spec.includes(12)){
					incl.push(types.card[a].levels[b].attack[0])
					incl.push(types.card[a].levels[b].attack[1])
				}else{
					incl.push(types.card[a].levels[b].attack)
				}
			}
			for(let b=0,lb=types.card[a].mtg.levels.length;b<lb;b++){
				if(types.card[a].mtg.levels[b].spec.includes(12)){
					incl.push(types.card[a].mtg.levels[b].attack[0])
					incl.push(types.card[a].mtg.levels[b].attack[1])
				}else{
					incl.push(types.card[a].mtg.levels[b].attack)
				}
			}
			incl.forEach(a=>{
				bounds[0]=min(bounds[0],a)
				bounds[1]=max(bounds[1],a)
			})
		}
		if(start==-1){
			start=bounds[0]
		}
		if(end==-1){
			end=bounds[1]
		}
		print(`LOOKING: ${start} to ${end}`)
	}
	let invalid=[
		-120,//indecipherable
		-34,-43,1269,1312,4779,4780,4781,//hidden swap

		-16,-24,-63,-72,-79,-81,-82,-107,-121,-135,-141,
		735,745,756,771,
		1074,1095,1576,
		2338,2435,2777,2783,2843,2879,2884,2918,2967,2969,
		3017,3030,3086,3091,3093,3117,3122,3133,3243,3310,3377,3443,3448,3450,3499,3537,3545,3546,3777,3808,3994,3982,
		4043,4044,4051,4054,4055,4056,4057,4139,4184,4185,4274,4504,4505,4506,4551,4552,4553,4581,4582,4583,4584,4587,4588,4589,4619,
		5247,5327,5328,5329,5330,5368,5369,5370,5393,5433,5584,5647,5648,5724,5725,5860,5861,
		6063,6192,6360,6388,6521,6560,6618,6649,6806,6858,6975,
		7178,7236,7742,7743,8108,
		8013,8097,8098,8099,8100,8106,8313,8408,8430,8438,8556,8590,8667,8678,8747,8748,8749,8759,8760,8761,
		10241,
		//add "a" (rather than a number)

		-26,1120,1311,1470,1508,1521,1557,1735,1749,2398,
		2497,4756,4757,4758,12231,12234,//values
		5,16,134,135,201,236,237,244,245,250,
		447,465,466,467,468,487,974,986,987,1001,
		1017,1281,1386,2163,2186,2187,2664,2776,2837,3214,
		3333,3368,4063,4066,4067,4550,4554,4812,5014,6720,
		7411,7412,8549,8550,8599,8868,8960,//invalid push
		62,//invalid enlighten
		116,665,4180,4181,//invalid false surrender
		148,//invalid ally sap (calculates effect on ally rather than self)
		188,440,1239,1255,1841,2813,3201,3488,3579,//damage taken up/down
		274,//break off, using a deprecated subcard
		275,//invalid crescent
		289,313,925,2725,2726,
		352,//ally pack, using deprecated subcards
		423,//invalid unbalanced
		489,//invalid shockwave animation
		507,//invalid clawchain
		526,//invalid charge soruce
		531,532,//invalid severance
		564,//invalid cheap shot
		613,614,864,891,//skewed odds
		651,657,//invalid close in, keep distance
		671,//invalid charge source
		702,//use teleporter start, using a deprecated subcard
		770,//invalid credence
		772,773,4883,4898,//invalid amass
		779,//start off, using a deprecated subcard
		792,//invalid conjure blade
		830,//attack shard s3, using a deprecated subcard
		840,10199,//invalid charge spray
		853,//invalid energy recoil
		865,4800,//invalid luminous
		870,871,//invalid frenzy
		897,1007,1153,1424,1535,1773,1910,1926,
		916,//invalid overcharge
		927,4145,6957,8564,//scrap metal (deprecated subcard)
		1087,//credit card, using a deprecated subcard
		1098,//invalid ii - the priestess
		1122,2318,7187,12172,12173,12174,//nothings cards (deprecated subcard)
		1123,//invalid nothings
		1133,6862,//invalid baseball cards, using invalid subcard of worthless baseball card
		1187,//orlando touch, using deprecated attributes
		1192,1194,1195,8319,//invalid tutorial cards
		1250,//invalid magic switch
		1266,//invalid dice blaster
		1284,2583,3151,3152,//invalid lucky 7, edict, graphite, graphene
		1295,1397,1543,1813,//snip cards (deprecated subcard)
		1304,3676,//lock 3 and 4, using invalid subcards
		1307,//invalid boston bat
		1317,1364,1516,1634,//big miracle cards (deprecated subcards)
		1331,1332,//blood hearts
		1369,//invalid high vis jacket
		1461,//invalid overconfidence
		1623,//first fist, using a deprecated subcard
		1606,//diabetic, using a deprecated subcard
		1685,1737,//peak (deprecated subcard)
		1691,1692,1693,1694,//theme
		1701,//invalid sneeze
		1726,1925,3599,//broken shiv (deprecated subcard)
		1727,3034,4205,9264,//deluxe shiv (deprecated subcard)
		1739,2053,//invalid password
		1809,//invalid glue measure
		1812,//invalid tickly nose
		1846,//development time, using a deprecated subcard
		1914,//invalid tin snips
		1972,//invalid dice cannon
		1991,2017,//invalid overthrow, underthrow
		2022,//invalid freeze roll
		2023,//invalid burn roll
		2024,//invalid shock roll
		2121,//myopia, using a deprecated subcard
		2386,2387,//invalid rng
		2431,2753,3476,//invalid concealed step, extending strike, extending step
		2695,//invalid learn by example
		2703,//invalid evening
		2826,4579,//invalid total internal reflection
		2828,2829,2830,10218,//invalid three fairies
		2883,6389,7122,9239,9355,//old discus discover series
		3018,//invalid lily of the valley
		3080,//star, showering starlight proxy
		3135,//minor contributor, using a deprecated subcard
		3146,//invalid forward front
		3154,//invalid blueshift
		3250,//spare strike, using a deprecated subcard
		3287,//inductive knife, using a deprecated subcard
		3298,//invalid fall into poverty
		3338,//invalid columns of creation
		3357,//invalid black keys
		3551,//invalid artifice
		3589,3590,3591,3678,3755,3756,3757,3764,3765,3882,
		3615,4249,//invalid steamblast
		3622,//old singular duel animation
		3662,//invalid recycling
		3943,4190,//invalid mtg mergers
		3998,//invalid focus light
		4123,9978,//old astrology animations and calculations
		4298,//invalid shooting echo
		4560,4561,//invalid snip
		4569,4570,4571,4572,4573,4574,9269,//big miracles
		5020,5021,//trying tojunkyard cards
		5547,//invalid academia
		5752,//invalid light it up
		5781,//invalid omnipotence
		5868,//invalid halflife
		5907,//invalid toxic geyser
		5999,6000,//macro beam, using a deprecated subcard
		6032,//invalid seven hakus
		6100,6333,//slash of future (now primed pulse)
		6178,//old verdict
		6199,//invalid cleaver
		6319,6320,//wine and miracle, using a deprecated subcard
		6399,//invalid circle of silence
		6417,6477,6487,6542,6552,6553,6554,6556,6564,7084,
		6561,8942,8948,9232,9240,9241,9284,//old discus animations
		7085,12242,12243,12278,12279,12283,12284,12285,//draw to hand
		6899,12238,//invalid lunar veil
		7048,//invalid disparition
		7120,7121,//write disc, using a deprecated subcard
		7169,//invalid revive the saint
		7196,7197,7198,7199,7200,7201,7672,11937,12006,12100,
		12111,12113,12114,//x = evolve
		7240,7241,7242,7243,7407,10574,//invalid leaders
		7268,//invalid big time
		7627,//invalid unrefined
		7640,//invalid discus confluence
		7690,//invalid landmark
		7822,//invalid shield source
		7929,//invalid suit up
		8020,8034,8996,9228,9229,10322,//move 1 tile away
		8540,//invalid luminescent pillar
		8558,//invalid checkpoint charlie
		8695,//invalid set sail
		8916,8917,//old instant stance
		9058,9059,9060,9061,9062,9063,9064,9065,9066,9067,
		9068,9069,9070,9071,9072,9073,9074,9075,9076,9077,
		9078,9079,9080,9081,9082,9083,9084,9085,9086,9087,
		9088,9089,9090,9091,9134,9135,//wheel ghosts
		9661,//invalid silverswivel
		9928,9929,9930,9931,9938,9939,11278,11376,12561,12562,
		12572,//old coffee animations
		10048,10049,//invalid ramjet (became standard behavior)
		10960,10961,10962,10963,10964,10965,11793,11794,11795,//invalid spectrals
		11078,11079,//invalid evening
		12101,//invalid fresh off the burner
		12150,//invalid virtuous circle

		894,1324,1537,1909,2147,3346,3347,//values
		945,1208,1209,1212,1213,1214,1216,1217,1219,1220,
		1221,3762,3763,4726,//blackjack
		1215,1218,1222,1223,3761,//cyclic draw
		1292,//invalid techless
		1302,1722,//direct spec access
		1905,1906,1946,1947,1952,//stolen attack
		2535,//invalid wraith
		2957,//invalid deep freeze
		3564,4625,//invalid solidarity
		7141,//invalid dumpster dive

		83,84,85,86,3595,7962,9974,10352,11671,11679,
		11680,11681,11682,11975,12040,12041,12044,12049,
		12050,12098,12440,12463,12482,12582,12583,12584,
		12688,12689,12690,//items
	]
	let total=0
	/*let incl=[]
	for(let a=0,la=types.card.length;a<la;a++){
		for(let b=0,lb=types.card[a].levels.length;b<lb;b++){
			if(types.card[a].levels[b].spec.includes(12)){
				incl.push(types.card[a].levels[b].attack[0])
				incl.push(types.card[a].levels[b].attack[1])
			}else{
				incl.push(types.card[a].levels[b].attack)
			}
		}
		for(let b=0,lb=types.card[a].mtg.levels.length;b<lb;b++){
			if(types.card[a].mtg.levels[b].spec.includes(12)){
				incl.push(types.card[a].mtg.levels[b].attack[0])
				incl.push(types.card[a].mtg.levels[b].attack[1])
			}else{
				incl.push(types.card[a].mtg.levels[b].attack)
			}
		}
	}
	//incl.sort((a,b)=>a-b)
	let set=range(0,19).map(a=>[])
	for(let a=0,la=5;a<la;a++){
		incl.forEach(b=>set[b<0?ceil(b/(10**a))%10+9:floor(b/(10**a))%10+9].push(b))
		incl=[]
		set=set.map(bucket=>{bucket.forEach(b=>incl.push(b));return []})
	}
	//radix sort
	for(let a=0,la=incl.length-1;a<la;a++){
		if(incl[a]==incl[a+1]){
			incl.splice(a+1,1)
			a--
			la--
		}
	}*/
	//-170 - +11811
	//-172 - +11925
	/*for(let a=start,la=end;a<la;a++){
		if(!invalid.includes(a)){
			let left=0
			let right=incl.length
			let found=false
			while(right>left){
				let curr=incl[floor((left+right)/2)]
				if(curr==a){
					found=true
					break
				}else if(curr>a){
					right=floor((left+right)/2)
				}else{
					left=floor((left+right)/2)+1
				}
			}
			if(incl[floor((left+right)/2)]==a){
				found=true
			}
			if(!found){
				print(`${a} NOT FOUND`)
				total++
			}
		}*/
		/*if(!invalid.includes(a)&&!types.card.some(card=>
			card.levels[0].attack==a||card.levels[0].spec.includes(12)&&card.levels[0].attack.includes(a)||
			card.levels[1].attack==a||card.levels[1].spec.includes(12)&&card.levels[1].attack.includes(a)||
			card.levels[2].attack==a||card.levels[2].spec.includes(12)&&card.levels[2].attack.includes(a)||
			card.mtg.levels[0].attack==a||card.mtg.levels[0].spec.includes(12)&&card.mtg.levels[0].attack.includes(a)||
			card.mtg.levels[1].attack==a||card.mtg.levels[1].spec.includes(12)&&card.mtg.levels[1].attack.includes(a)||
			card.mtg.levels[2].attack==a||card.mtg.levels[2].spec.includes(12)&&card.mtg.levels[2].attack.includes(a)
		)){
			print(a)
			total++
		}*/
	//}
	let lookup=range(0,end-start).map(a=>0)
	for(let a=0,la=types.card.length;a<la;a++){
		for(let b=0,lb=types.card[a].levels.length;b<lb;b++){
			if(types.card[a].levels[b].spec.includes(12)){
				if(types.card[a].levels[b].attack[0]>=start&&types.card[a].levels[b].attack[0]<end){
					lookup[types.card[a].levels[b].attack[0]-start]++
				}
				if(types.card[a].levels[b].attack[1]>=start&&types.card[a].levels[b].attack[1]<end){
					lookup[types.card[a].levels[b].attack[1]-start]++
				}
			}else{
				if(types.card[a].levels[b].attack>=start&&types.card[a].levels[b].attack<end){
					lookup[types.card[a].levels[b].attack-start]++
				}
			}
		}
		for(let b=0,lb=types.card[a].mtg.levels.length;b<lb;b++){
			if(types.card[a].mtg.levels[b].spec.includes(12)){
				if(types.card[a].mtg.levels[b].attack[0]>=start&&types.card[a].mtg.levels[b].attack[0]<end){
					lookup[types.card[a].mtg.levels[b].attack[0]-start]++
				}
				if(types.card[a].mtg.levels[b].attack[1]>=start&&types.card[a].mtg.levels[b].attack[1]<end){
					lookup[types.card[a].mtg.levels[b].attack[1]-start]++
				}
			}else{
				if(types.card[a].mtg.levels[b].attack>=start&&types.card[a].mtg.levels[b].attack<end){
					lookup[types.card[a].mtg.levels[b].attack-start]++
				}
			}
		}
	}
	for(let a=0,la=lookup.length;a<la;a++){
		if(lookup[a]==0&&!invalid.includes(start+a)){
			print(`${start+a} NOT FOUND`)
			total++
		}else if(lookup[a]>0&&invalid.includes(start+a)){
			print(`${start+a} ACTUALLY VALID`)
			total++
		}
	}
	print(`Total: ${total}`)
	print(`Exception: ${invalid.length}`)
}
function checkMislabel(type,check){
	/*
	1 - Attacks deal no damage
	2 - Defenses add no block
	3 - Movements don't move
	4 - Powers fatigue or exhaust
	5 - Skills fatigue
	6 - Skills both retain and are ethereal
	7 - Skills deal damage or add block
	*/
	if(check==undefined){
		print('Usage: checkMislabel(type[0 for regular,1 for mtg],check)')
	}else{
		let set=[]
		let skillRegex=[/^\bdeal\s+\d+\s+damage\b/i,/^\badd\s+\d+\s+block\b/i]
		let drawToHandRegex=/^\bdraw\s+\d+[A-Za-z\s]+to hand\b/i
		current.overlayManager.overlays[35][0].active=true
		current.overlayManager.overlays[35][0].activate([0,-99])
		for(let a=0,la=current.overlayManager.overlays[35][0].cards.length;a<la;a++){
			let cardData=current.overlayManager.overlays[35][0].cards[a]
			cardData.desc=cardData.description(cardData.attack,cardData.effect,cardData.spec,cardData.target)
			if(
				cardData.class==1&&check==1&&!cardData.desc.includes('Damage')||
				cardData.class==2&&check==2&&!cardData.desc.includes('Block')&&!cardData.desc.includes('Barrier')&&!cardData.desc.includes('Bounce')||
				cardData.class==3&&check==3&&!cardData.desc.includes('Move')&&!cardData.desc.includes('Swap')&&!cardData.desc.includes('Advance')&&!cardData.desc.includes('Pass')||
				//cardData.class==4&&check==4&&(cardData.desc.includes('Fatigue')||cardData.desc.includes('Exhaust'))||
				cardData.class==4&&check==4&&(cardData.spec.includes(0)||cardData.spec.includes(1))||
				//cardData.class==11&&check==5&&cardData.desc.includes('Fatigue')&&!cardData.desc.includes('Remove')||
				cardData.class==11&&check==5&&cardData.spec.includes(0)||
				//cardData.class==11&&check==6&&cardData.spec.includes(2)&&cardData.spec.includes(4)||
				check==6&&cardData.spec.includes(2)&&cardData.spec.includes(4)||
				cardData.class==1&&check==7&&cardData.spec.includes(0)&&cardData.cost==0||
				check==8&&!cardData.spec.includes(64)&&cardData.desc.includes('Another')||
				check==9&&!cardData.spec.includes(12)&&(cardData.class.length>0||cardData.attack.length>0)||
				check==10&&drawToHandRegex.test(cardData.desc)||
				cardData.class==11&&check==11&&skillRegex.some(reg=>reg.test(cardData.desc))
			){
				set.push(cardData.name)
			}
		}
		if(type==1){
			current.overlayManager.overlays[115][0].active=true
			current.overlayManager.overlays[115][0].activate([0,-99])
			for(let a=0,la=current.overlayManager.overlays[115][0].cards.length;a<la;a++){
				let cardData=current.overlayManager.overlays[115][0].cards[a]
				cardData.desc=cardData.description(cardData.attack,cardData.effect,cardData.spec,cardData.target)
				if(
					cardData.class==1&&check==1&&!cardData.desc.includes('Damage')||
					cardData.class==2&&check==2&&!cardData.desc.includes('Block')&&!cardData.desc.includes('Barrier')&&!cardData.desc.includes('Bounce')||
					cardData.class==3&&check==3&&!cardData.desc.includes('Move')&&!cardData.desc.includes('Swap')&&!cardData.desc.includes('Advance')&&!cardData.desc.includes('Pass')||
					//cardData.class==4&&check==4&&(cardData.desc.includes('Fatigue')||cardData.desc.includes('Exhaust'))||
					cardData.class==4&&check==4&&(cardData.spec.includes(0)||cardData.spec.includes(1))||
					//cardData.class==11&&check==5&&cardData.desc.includes('Fatigue')&&!cardData.desc.includes('Remove')||
					cardData.class==11&&check==5&&cardData.spec.includes(0)||
					//cardData.class==11&&check==6&&cardData.spec.includes(2)&&cardData.spec.includes(4)||
					check==6&&cardData.spec.includes(2)&&cardData.spec.includes(4)||
					cardData.class==1&&check==7&&cardData.spec.includes(0)&&cardData.cost.length==0||
					check==8&&!cardData.spec.includes(64)&&cardData.desc.includes('Another')||
					check==9&&!cardData.spec.includes(12)&&(cardData.class.length>0||cardData.attack.length>0)||
					check==10&&drawToHandRegex.test(cardData.desc)||
					cardData.class==11&&check==11&&skillRegex.some(reg=>reg.test(cardData.desc))
				){
					set.push(cardData.name)
				}
			}
			current.overlayManager.overlays[115][0].active=false
		}
		current.overlayManager.overlays[35][0].args[2]=4
		current.overlayManager.overlays[35][0].activate([0,set])
	}
}
function checkMtg(){
	let set=[
		-2,
		0,1,2,3,4,5,
		constants.playerNumber+1,constants.playerNumber+2,constants.playerNumber+3,constants.playerNumber+4,constants.playerNumber+5
	]
	for(let a=0,la=types.card.length;a<la;a++){
		if(types.card[a].list>=0&&types.card[a].mtg.list>=0&&types.card[a].list!=types.card[a].mtg.list){
			console.log(types.card[a].name,`A`)
		}
		if(types.card[a].rarity>=0&&types.card[a].mtg.rarity>=0&&types.card[a].rarity!=types.card[a].mtg.rarity){
			console.log(types.card[a].name,`B`)
		}
		if(types.card[a].mtg.color.some(a=>!set.includes(a))){
			console.log(types.card[a].name,`C`)
		}
		if(types.card[a].mtg.color.some((b,index)=>types.card[a].mtg.color.some((c,index2)=>b==c&&index!=index2))){
			console.log(types.card[a].name,`Duplicate Color`)
		}
		if(types.card[a].name!='Bozo'&&types.card[a].name!=`Ascender's\nBozo`){
			for(let b=0,lb=types.card[a].mtg.levels.length;b<lb;b++){
				if(
					types.card[a].mtg.levels[b].cost==undefined||
					types.card[a].mtg.levels[b].cost.length==undefined
				){
					console.log(types.card[a].name,`D`)
				}else{
					if(
						!types.card[a].mtg.levels[b].spec.includes(11)&&
						!types.card[a].mtg.levels[b].spec.includes(21)&&
						!types.card[a].mtg.levels[b].spec.includes(59)&&
						!types.card[a].mtg.levels[b].spec.includes(67)
					){
						if(
							(
								types.card[a].mtg.levels[b].cost.includes(0)&&!types.card[a].mtg.color.includes(0)||
								types.card[a].mtg.levels[b].cost.includes(1)&&!types.card[a].mtg.color.includes(1)||
								types.card[a].mtg.levels[b].cost.includes(2)&&!types.card[a].mtg.color.includes(2)||
								types.card[a].mtg.levels[b].cost.includes(3)&&!types.card[a].mtg.color.includes(3)||
								types.card[a].mtg.levels[b].cost.includes(4)&&!types.card[a].mtg.color.includes(4)||
								types.card[a].mtg.levels[b].cost.includes(5)&&!types.card[a].mtg.color.includes(5)||
								types.card[a].mtg.levels[b].cost.includes(6)&&!types.card[a].mtg.color.includes(0)||
								types.card[a].mtg.levels[b].cost.includes(7)&&(!types.card[a].mtg.color.includes(1)||!types.card[a].mtg.color.includes(2))||
								types.card[a].mtg.levels[b].cost.includes(8)&&(!types.card[a].mtg.color.includes(1)||!types.card[a].mtg.color.includes(3))||
								types.card[a].mtg.levels[b].cost.includes(9)&&(!types.card[a].mtg.color.includes(1)||!types.card[a].mtg.color.includes(4))||
								types.card[a].mtg.levels[b].cost.includes(10)&&(!types.card[a].mtg.color.includes(1)||!types.card[a].mtg.color.includes(5))||
								types.card[a].mtg.levels[b].cost.includes(11)&&(!types.card[a].mtg.color.includes(2)||!types.card[a].mtg.color.includes(3))||
								types.card[a].mtg.levels[b].cost.includes(12)&&(!types.card[a].mtg.color.includes(2)||!types.card[a].mtg.color.includes(4))||
								types.card[a].mtg.levels[b].cost.includes(13)&&(!types.card[a].mtg.color.includes(2)||!types.card[a].mtg.color.includes(5))||
								types.card[a].mtg.levels[b].cost.includes(14)&&(!types.card[a].mtg.color.includes(3)||!types.card[a].mtg.color.includes(4))||
								types.card[a].mtg.levels[b].cost.includes(15)&&(!types.card[a].mtg.color.includes(3)||!types.card[a].mtg.color.includes(5))||
								types.card[a].mtg.levels[b].cost.includes(16)&&(!types.card[a].mtg.color.includes(4)||!types.card[a].mtg.color.includes(5))
							)&&!specialCost(types.card[a].mtg.levels[b])
						){
							console.log(types.card[a].name,`E`)
						}else if(types.card[a].mtg.levels[b].cost.length>0&&types.card[a].mtg.levels[b].cost.some(cost=>cost!=-1&&cost!=-3)&&(
							types.card[a].mtg.color.includes(0)&&!types.card[a].mtg.levels[b].cost.includes(0)&&!types.card[a].mtg.levels[b].cost.includes(6)||
							types.card[a].mtg.color.includes(1)&&!types.card[a].mtg.levels[b].cost.includes(1)&&!types.card[a].mtg.levels[b].cost.includes(7)&&!types.card[a].mtg.levels[b].cost.includes(8)&&!types.card[a].mtg.levels[b].cost.includes(9)&&!types.card[a].mtg.levels[b].cost.includes(10)||
							types.card[a].mtg.color.includes(2)&&!types.card[a].mtg.levels[b].cost.includes(2)&&!types.card[a].mtg.levels[b].cost.includes(7)&&!types.card[a].mtg.levels[b].cost.includes(11)&&!types.card[a].mtg.levels[b].cost.includes(12)&&!types.card[a].mtg.levels[b].cost.includes(13)||
							types.card[a].mtg.color.includes(3)&&!types.card[a].mtg.levels[b].cost.includes(3)&&!types.card[a].mtg.levels[b].cost.includes(8)&&!types.card[a].mtg.levels[b].cost.includes(11)&&!types.card[a].mtg.levels[b].cost.includes(14)&&!types.card[a].mtg.levels[b].cost.includes(15)||
							types.card[a].mtg.color.includes(4)&&!types.card[a].mtg.levels[b].cost.includes(4)&&!types.card[a].mtg.levels[b].cost.includes(9)&&!types.card[a].mtg.levels[b].cost.includes(12)&&!types.card[a].mtg.levels[b].cost.includes(14)&&!types.card[a].mtg.levels[b].cost.includes(16)||
							types.card[a].mtg.color.includes(5)&&!types.card[a].mtg.levels[b].cost.includes(5)&&!types.card[a].mtg.levels[b].cost.includes(10)&&!types.card[a].mtg.levels[b].cost.includes(13)&&!types.card[a].mtg.levels[b].cost.includes(15)&&!types.card[a].mtg.levels[b].cost.includes(16)
						)){
							console.log(types.card[a].name,`F`)
						}
					}
				}
			}
		}
	}
	/*for(let a=0,la=types.relic.length;a<la;a++){
		if(types.relic[a].mtg==1&&types.relic[a].rarity!=-1&&types.relic[a].rarity!=4&&!types.relic.some(relic=>relic.name==types.relic[a].name&&relic.mtg==2)){
			print(types.relic[a].name,'R-A')
		}
		if(types.relic[a].mtg==2&&types.relic[a].rarity!=-1&&types.relic[a].rarity!=4&&!types.relic.some(relic=>relic.name==types.relic[a].name&&relic.mtg==1)){
			print(types.relic[a].name,'R-B')
		}
	}*/
	//this complained about 2 relics that aren't really a problem
}
function checkMtgOld(){
	//this is no longer useful, having been subsumed by outMtgError
	//also outMtgError got renamed to checkMtg
	for(let a=0,la=types.card.length;a<la;a++){
		for(let b=0,lb=types.card[a].mtg.levels.length;b<lb;b++){
			if(
				(
					types.card[a].mtg.levels[b].cost.includes(0)&&!types.card[a].mtg.color.includes(0)||
					types.card[a].mtg.levels[b].cost.includes(1)&&!types.card[a].mtg.color.includes(1)||
					types.card[a].mtg.levels[b].cost.includes(2)&&!types.card[a].mtg.color.includes(2)||
					types.card[a].mtg.levels[b].cost.includes(3)&&!types.card[a].mtg.color.includes(3)||
					types.card[a].mtg.levels[b].cost.includes(4)&&!types.card[a].mtg.color.includes(4)||
					types.card[a].mtg.levels[b].cost.includes(5)&&!types.card[a].mtg.color.includes(5)||
					types.card[a].mtg.levels[b].cost.includes(6)&&!types.card[a].mtg.color.includes(0)||
					types.card[a].mtg.levels[b].cost.includes(7)&&(!types.card[a].mtg.color.includes(1)||!types.card[a].mtg.color.includes(2))||
					types.card[a].mtg.levels[b].cost.includes(8)&&(!types.card[a].mtg.color.includes(1)||!types.card[a].mtg.color.includes(3))||
					types.card[a].mtg.levels[b].cost.includes(9)&&(!types.card[a].mtg.color.includes(1)||!types.card[a].mtg.color.includes(4))||
					types.card[a].mtg.levels[b].cost.includes(10)&&(!types.card[a].mtg.color.includes(1)||!types.card[a].mtg.color.includes(5))||
					types.card[a].mtg.levels[b].cost.includes(11)&&(!types.card[a].mtg.color.includes(2)||!types.card[a].mtg.color.includes(3))||
					types.card[a].mtg.levels[b].cost.includes(12)&&(!types.card[a].mtg.color.includes(2)||!types.card[a].mtg.color.includes(4))||
					types.card[a].mtg.levels[b].cost.includes(13)&&(!types.card[a].mtg.color.includes(2)||!types.card[a].mtg.color.includes(5))||
					types.card[a].mtg.levels[b].cost.includes(14)&&(!types.card[a].mtg.color.includes(3)||!types.card[a].mtg.color.includes(4))||
					types.card[a].mtg.levels[b].cost.includes(15)&&(!types.card[a].mtg.color.includes(3)||!types.card[a].mtg.color.includes(5))||
					types.card[a].mtg.levels[b].cost.includes(16)&&(!types.card[a].mtg.color.includes(4)||!types.card[a].mtg.color.includes(5))
				)&&!specialCost(types.card[a].mtg.levels[b])
			){
				console.log(types.card[a].name)
			}
		}
	}
}
function checkNonStandard(){
	//this runs poorly and misses a lot of exceptions
	//make sure to manually go over using generalizedSearch2('Add a',0,'Add a Copy') afterward
	//ideally, this should be empty anyway
	if(current.cardManagers==undefined){
		current.player=[1]
		current.players=1
		current.initialManagers()
	}
	let manager=current.overlayManager==undefined?new overlayManager(current.layer,current,0):current.overlayManager
	manager.overlays[35][0].activate([0,-99])
	for(let a=0,la=manager.overlays[35][0].cards.length;a<la;a++){
		let cardData=manager.overlays[35][0].cards[a]
		cardData.desc=cardData.description(cardData.attack,cardData.effect,cardData.spec,cardData.target).replaceAll('\n',' ')
		cardData.desc2=cardData.desc.replace(/[0-9]/g,'').replaceAll('\nto Hand','').replaceAll(' Exhaust','').replaceAll(' Retain','')
	}
	for(let a=0,la=manager.overlays[35][0].cards.length;a<la;a++){
		let cardData=manager.overlays[35][0].cards[a]
		let curr=cardData.desc.replaceAll('Add an','Add 1').replaceAll('Add a','Add 1').replace(/[0-9]/g,'').replaceAll('\nto Hand','').replaceAll(' Exhaust','').replaceAll(' Retain','')
		let curr2=cardData.desc.replaceAll('Shuffle an','Shuffle 1').replaceAll('Shuffle a','Shuffle 1').replace(/[0-9]/g,'').replaceAll('\nto Hand','').replaceAll(' Exhaust','').replaceAll(' Retain','')
		/*if(cardData.desc.includes('Add a')&&manager.overlays[35][0].cards.some(
			card2=>{*./
				/*return card2.desc.replace(/[0-9]/g,'').replaceAll('\nto Hand','')==
					cardData.desc.replaceAll('Add a','Add 1').replace(/[0-9]/g,'').replaceAll('\nto Hand','')*/
				/*return card2.desc.replaceAll(' Exhaust','')==
					cardData.desc.replaceAll('Add a','Add 1').replaceAll(' Exhaust','')*/
				//return card2.desc==cardData.desc.replaceAll('Add an','Add 1').replaceAll('Add a','Add 1')
				//return card2.desc2==curr
			//}
		//)){
		if(cardData.desc.includes('Add a')&&manager.overlays[35][0].cards.some(card2=>cardData.name!=card2.name&&card2.desc2==curr)){
			print(`A: ${cardData.name} = ${manager.overlays[35][0].cards.filter(card2=>cardData.name!=card2.name&&card2.desc2==curr).map(card2=>card2.name).join(', ')}`)
		}else if(cardData.desc.includes('Shuffle a')&&manager.overlays[35][0].cards.some(card2=>cardData.name!=card2.name&&card2.desc2==curr2)){
			print(`B: ${cardData.name} = ${manager.overlays[35][0].cards.filter(card2=>cardData.name!=card2.name&&card2.desc2==curr2).map(card2=>card2.name).join(', ')}`)
		}
		/*else if(cardData.desc.includes('Add an')&&manager.overlays[35][0].cards.some(
			card2=>{
				return card2.desc==cardData.desc.replaceAll('Add an','Add 1')
			}
		)){
			print(cardData.name)
		}*/
	}
}
function checkPast(){
	if(types.past==undefined){
		print('No Past')
	}else{
		let incl=[]
		types.card.forEach(card=>{
			if(card.levels[0].attack.length!=2){
				incl.push(card.levels[0].attack)
				if(card.levels[0].mtg!=undefined&&card.levels[0].attack!=card.mtg.levels[0].attack){
					incl.push(card.mtg.levels[0].attack)
				}
			}
		})
		//incl.sort((a,b)=>a-b)
		let set=range(0,19).map(a=>[])
		for(let a=0,la=5;a<la;a++){
			incl.forEach(b=>set[b<0?ceil(b/(10**a))%10+9:floor(b/(10**a))%10+9].push(b))
			incl=[]
			set=set.map(bucket=>{bucket.forEach(b=>incl.push(b));return []})
		}
		//radix sort
		types.past.forEach(card=>{
			if(card.levels[0].attack.length!=2){
				let left=0
				let right=incl.length
				let found=false
				while(right>left){
					let curr=incl[floor((left+right)/2)]
					if(curr==card.levels[0].attack){
						found=true
						break
					}else if(curr>card.levels[0].attack){
						right=floor((left+right)/2)
					}else{
						left=floor((left+right)/2)+1
					}
				}
				if(incl[floor((left+right)/2)]==card.levels[0].attack){
					found=true
				}
				if(!found){
					print(`${card.levels[0].attack}: ${card.name}`)
				}
			}
		})
	}
}
function checkRepeats(){
	//this is no longer useful, as this is no longer a rule for card names (maintaining it is impractical)
	for(let a=0,la=types.card.length;a<la;a++){
		for(let b=0,lb=types.card.length;b<lb;b++){
			if(types.card[a].name==types.card[b].name.substr(0,types.card[a].name.length)&&types.card[a].name.length>0&&a!=b){
				console.log(types.card[a].name,types.card[b].name)
			}
		}
	}
}
function checkReuse(){
	let set=types.card.filter(card=>!card.levels[0].spec.includes(12))/*.sort((a,b)=>{
		if(a.levels[0].attack==b.levels[0].attack){
			return a.levels[0].effect[0]-b.levels[0].effect[0]
		}
		return a.levels[0].attack-b.levels[0].attack
	})*/
	let buc=range(0,19).map(a=>[])
	for(let a=0,la=5;a<la;a++){
		set.forEach(b=>buc[b<0?ceil(b.levels[0].attack/(10**a))%10+9:floor(b.levels[0].attack/(10**a))%10+9].push(b))
		set=[]
		buc=buc.map(bucket=>{bucket.forEach(b=>set.push(b));return []})
	}
	//radix sort
	for(let a=0,la=set.length-1;a<la;a++){
		if(
			set[a].levels[0].attack==set[a+1].levels[0].attack&&
			set[a].levels[0].effect[0]==set[a+1].levels[0].effect[0]&&
			set[a].levels[0].spec.every(spec=>set[a+1].levels[0].spec.includes(spec))&&
			set[a+1].levels[0].spec.every(spec=>set[a].levels[0].spec.includes(spec))
		){
			print(set[a].name,set[a+1].name)
		}
	}
}
function checkReuseOld(){
	/*for(let a=0,la=types.card.length;a<la;a++){
		for(let b=0,lb=types.card[a].levels.length;b<lb;b++){
			if(
				types.card[a].levels[b].attack!=0&&
				types.card[a].levels[b].attack!=1&&
				types.card[a].levels[b].attack!=2&&
				types.card[a].levels[b].attack!=3&&
				types.card[a].levels[b].attack!=8&&
				types.card[a].levels[b].attack!=10&&
				types.card[a].levels[b].attack!=41&&
				types.card[a].levels[b].attack!=42&&
				types.card[a].levels[b].attack!=54&&
				types.card[a].levels[b].attack!=113&&
				types.card[a].levels[b].attack!=484&&
				types.card[a].levels[b].attack!=485&&
				types.card[a].levels[b].attack!=1513&&
				types.card[a].levels[b].attack!=1514&&
				types.card[a].levels[b].attack!=6706
				//this block was removed from active use during CS 118 and is to be replaced
			){
				for(let c=a+1,lc=types.card.length;c<lc;c++){
					for(let d=0,ld=types.card[c].levels.length;d<ld;d++){
						//if(types.card[a].levels[b].attack==types.card[c].levels[d].attack&&a!=c){
						if(types.card[a].levels[b].attack==types.card[c].levels[d].attack){
							console.log(types.card[a].name,types.card[c].name,types.card[a].levels[b].attack)
							b=lb
							c=lc
							d=ld
						}
					}
				}
			}
		}
	}*/
	for(let a=0,la=types.card.length;a<la;a++){
		if(
			types.card[a].levels[0].attack!=0&&//basic
			types.card[a].levels[0].attack!=1&&//attack
			types.card[a].levels[0].attack!=2&&//defense
			types.card[a].levels[0].attack!=3&&//movement
			types.card[a].levels[0].attack!=8&&//think
			types.card[a].levels[0].attack!=10&&//heal
			types.card[a].levels[0].attack!=41&&//energy
			types.card[a].levels[0].attack!=5337&&//push

			types.card[a].levels[0].attack!=42&&//basic + draw a card
			types.card[a].levels[0].attack!=43&&

			types.card[a].levels[0].attack!=54&&//teleport (basic)
			types.card[a].levels[0].attack!=674&&

			types.card[a].levels[0].attack!=1513&&//basic junkyard
			types.card[a].levels[0].attack!=1514&&

			types.card[a].levels[0].attack!=6706//nothings

		){
			for(let b=a+1,lb=types.card.length;b<lb;b++){
				if(
					types.card[a].levels[0].attack==types.card[b].levels[0].attack&&
					types.card[a].levels[1].attack==types.card[b].levels[1].attack&&
					types.card[a].levels[2].attack==types.card[b].levels[2].attack
				){
					console.log(types.card[a].name,types.card[b].name,types.card[a].levels[0].attack)
					b=lb
				}
			}
		}
	}
}
function checkSpawns(){
	types.encounter.forEach(encounter=>{
		encounter.enemy.forEach(enemy=>{if(findName(enemy.name,types.combatant)==-1){print(enemy.name)}})
		encounter.assaultReinforce.forEach(enemy=>{if(findName(enemy.name,types.combatant)==-1){print(enemy.name)}})
	})
}
function checkTextWidth(){
	textSize(8)
	types.relic.forEach(relic=>{
		if(textWidth(relic.description)>160){
			print(`${relic.name} (${relic.id})`)
		}
	})
	types.item.forEach(item=>{
		if(textWidth(item.description)>160){
			print(`${item.name} (${item.id})`)
		}
	})
}
function checkUnusedEncounter(){
	types.combatant.forEach((comb,index)=>{
		if(!types.encounter.some(enc=>enc.name==comb.name)&&index>=findName(`Human`,types.combatant)&&index<=findName(`Ducksquad`,types.combatant)){
			print(comb.name)
		}
	})
}
function checkUnusedMod(){
	types.combatant.forEach((comb,index)=>{
		if(!types.mod.some(enc=>enc.name==comb.name)&&index>=findName(`Human`,types.combatant)&&index<=findName(`Managerial`,types.combatant)){
			print(comb.name)
		}
	})
}
function checkUnnecessary(oracle=false,start=-99999,end=99999){
	let lookup=range(0,end-start).map(a=>0)
	for(let a=0,la=types.card.length;a<la;a++){
		for(let b=0,lb=types.card[a].levels.length;b<lb;b++){
			if(!types.card[a].levels[b].spec.includes(12)){
				if(types.card[a].levels[b].attack>=start&&types.card[a].levels[b].attack<end){
					lookup[types.card[a].levels[b].attack-start]++
				}
			}
		}
		for(let b=0,lb=types.card[a].mtg.levels.length;b<lb;b++){
			if(!types.card[a].mtg.levels[b].spec.includes(12)){
				if(types.card[a].mtg.levels[b].attack>=start&&types.card[a].mtg.levels[b].attack<end){
					lookup[types.card[a].mtg.levels[b].attack-start]++
				}
			}
		}
	}
	//let ignore=[0]
	let ignore=[]
	let names=[]
	for(let a=0,la=types.card.length;a<la;a++){
		let overlap=0
		for(let b=0,lb=types.card[a].levels.length;b<lb;b++){
			if(types.card[a].mtg.levels[b].spec.includes(12)){
				if(
					!ignore.includes(types.card[a].levels[b].attack[0])&&
					types.card[a].levels[b].attack[0]>=start&&types.card[a].levels[b].attack[0]<end&&
					lookup[types.card[a].levels[b].attack[0]-start]>(
						types.card[a].levels.filter(level=>level.attack.includes(types.card[a].levels[b].attack)).length+
						types.card[a].mtg.levels.filter(level=>level.attack.includes(types.card[a].levels[b].attack)).length
					)&&
					!ignore.includes(types.card[a].levels[b].attack[1])&&
					types.card[a].levels[b].attack[1]>=start&&types.card[a].levels[b].attack[1]<end&&
					lookup[types.card[a].levels[b].attack[1]-start]>(
						types.card[a].levels.filter(level=>level.attack.includes(types.card[a].levels[b].attack)).length+
						types.card[a].mtg.levels.filter(level=>level.attack.includes(types.card[a].levels[b].attack)).length
					)
				){
					overlap++
				}
			}else{
				//if(!ignore.includes(types.card[a].levels[b].attack)&&types.card[a].levels[b].attack>=start&&types.card[a].levels[b].attack<end&&lookup[types.card[a].levels[b].attack-start]>6){
				if(
					!ignore.includes(types.card[a].levels[b].attack)&&
					types.card[a].levels[b].attack>=start&&types.card[a].levels[b].attack<end&&
					lookup[types.card[a].levels[b].attack-start]>(
						types.card[a].levels.filter(level=>level.attack==types.card[a].levels[b].attack).length+
						types.card[a].mtg.levels.filter(level=>level.attack==types.card[a].levels[b].attack).length
					)
				){
					overlap++
				}
			}
		}
		for(let b=0,lb=types.card[a].mtg.levels.length;b<lb;b++){
			if(types.card[a].mtg.levels[b].spec.includes(12)){
				if(
					!ignore.includes(types.card[a].mtg.levels[b].attack[0])&&
					types.card[a].mtg.levels[b].attack[0]>=start&&types.card[a].mtg.levels[b].attack[0]<end&&
					lookup[types.card[a].mtg.levels[b].attack[0]-start]>(
						types.card[a].levels.filter(level=>level.attack.includes(types.card[a].mtg.levels[b].attack)).length+
						types.card[a].mtg.levels.filter(level=>level.attack.includes(types.card[a].mtg.levels[b].attack)).length
					)&&
					!ignore.includes(types.card[a].mtg.levels[b].attack[1])&&
					types.card[a].mtg.levels[b].attack[1]>=start&&types.card[a].mtg.levels[b].attack[1]<end&&
					lookup[types.card[a].mtg.levels[b].attack[1]-start]>(
						types.card[a].levels.filter(level=>level.attack.includes(types.card[a].mtg.levels[b].attack)).length+
						types.card[a].mtg.levels.filter(level=>level.attack.includes(types.card[a].mtg.levels[b].attack)).length
					)
				){
					overlap++
				}
			}else{
				//if(!ignore.includes(types.card[a].mtg.levels[b].attack)&&types.card[a].mtg.levels[b].attack>=start&&types.card[a].mtg.levels[b].attack<end&&lookup[types.card[a].mtg.levels[b].attack-start]>6){
				if(
					!ignore.includes(types.card[a].mtg.levels[b].attack)&&
					types.card[a].mtg.levels[b].attack>=start&&types.card[a].mtg.levels[b].attack<end&&
					lookup[types.card[a].mtg.levels[b].attack-start]>(
						types.card[a].levels.filter(level=>level.attack==types.card[a].mtg.levels[b].attack).length+
						types.card[a].mtg.levels.filter(level=>level.attack==types.card[a].mtg.levels[b].attack).length
					)
				){
					overlap++
				}
			}
		}
		if(overlap>=6){
			names.push(types.card[a].name)
		}
	}
	if(oracle){
		current.overlayManager.overlays[35][0].active=true
		current.overlayManager.overlays[35][0].activate([0,-99])
		current.overlayManager.overlays[35][0].cards=current.overlayManager.overlays[35][0].cards.filter(card=>names.includes(card.name))
		current.overlayManager.overlays[35][0].activate([-99])
		for(let a=0,la=current.overlayManager.overlays[35][0].cards.length;a<la;a++){
			let cardData=current.overlayManager.overlays[35][0].cards[a]
			cardData.display()
		}
	}else{
		names.forEach(name=>print(name))
	}
}
function checkUnnecessaryDesc(){
	current.collectionManager.executeQuery()
	let desc=[]
	current.collectionManager.cards.back.forEach(card=>desc.push(card.getDesc()))
	desc=desc.sort()
	for(let a=0,la=desc.length-1;a<la;a++){
		if(desc[a]==desc[a+1]){
			print(desc[a])
		}
	}
}
function checkUnnecessarySpec(spec,start=-99999,end=99999){
	let lookup=range(0,end-start).map(a=>0)
	for(let a=0,la=types.card.length;a<la;a++){
		for(let b=0,lb=types.card[a].levels.length;b<lb;b++){
			if(types.card[a].levels[b].spec.includes(12)){
				if(types.card[a].levels[b].attack[0]>=start&&types.card[a].levels[b].attack[0]<end){
					lookup[types.card[a].levels[b].attack[0]-start]++
				}
				if(types.card[a].levels[b].attack[1]>=start&&types.card[a].levels[b].attack[1]<end){
					lookup[types.card[a].levels[b].attack[1]-start]++
				}
			}else{
				if(types.card[a].levels[b].attack>=start&&types.card[a].levels[b].attack<end){
					lookup[types.card[a].levels[b].attack-start]++
				}
			}
		}
		for(let b=0,lb=types.card[a].mtg.levels.length;b<lb;b++){
			if(types.card[a].mtg.levels[b].spec.includes(12)){
				if(types.card[a].mtg.levels[b].attack[0]>=start&&types.card[a].mtg.levels[b].attack[0]<end){
					lookup[types.card[a].mtg.levels[b].attack[0]-start]++
				}
				if(types.card[a].mtg.levels[b].attack[1]>=start&&types.card[a].mtg.levels[b].attack[1]<end){
					lookup[types.card[a].mtg.levels[b].attack[1]-start]++
				}
			}else{
				if(types.card[a].mtg.levels[b].attack>=start&&types.card[a].mtg.levels[b].attack<end){
					lookup[types.card[a].mtg.levels[b].attack-start]++
				}
			}
		}
	}
	for(let a=0,la=types.card.length;a<la;a++){
		if(types.card[a].rarity==-1){
			for(let b=0,lb=types.card[a].levels.length;b<lb;b++){
				if(types.card[a].levels[b].spec.includes(12)){
					if(types.card[a].levels[b].attack[0]>=start&&types.card[a].levels[b].attack[0]<end&&lookup[types.card[a].levels[b].attack[0]-start]>6&&types.card[a].levels[b].reality[0].includes(spec)){
						print(types.card[a].name)
					}
					if(types.card[a].levels[b].attack[1]>=start&&types.card[a].levels[b].attack[1]<end&&lookup[types.card[a].levels[b].attack[1]-start]>6&&types.card[a].levels[b].reality[1].includes(spec)){
						print(types.card[a].name)
					}
				}else{
					if(types.card[a].levels[b].attack>=start&&types.card[a].levels[b].attack<end&&lookup[types.card[a].levels[b].attack-start]>6&&types.card[a].levels[b].spec.includes(spec)){
						print(types.card[a].name)
					}
				}
			}
			for(let b=0,lb=types.card[a].mtg.levels.length;b<lb;b++){
				if(types.card[a].mtg.levels[b].spec.includes(12)){
					if(types.card[a].mtg.levels[b].attack[0]>=start&&types.card[a].mtg.levels[b].attack[0]<end&&lookup[types.card[a].mtg.levels[b].attack[0]-start]>6&&types.card[a].mtg.levels[b].reality[0].includes(spec)){
						print(types.card[a].name)
					}
					if(types.card[a].mtg.levels[b].attack[1]>=start&&types.card[a].mtg.levels[b].attack[1]<end&&lookup[types.card[a].mtg.levels[b].attack[1]-start]>6&&types.card[a].mtg.levels[b].reality[1].includes(spec)){
						print(types.card[a].name)
					}
				}else{
					if(types.card[a].mtg.levels[b].attack>=start&&types.card[a].mtg.levels[b].attack<end&&lookup[types.card[a].mtg.levels[b].attack-start]>6&&types.card[a].mtg.levels[b].spec.includes(spec)){
						print(types.card[a].name)
					}
				}
			}
		}
	}
}
function checkZero(){
	let exempt=[
		'Lenin','Brezhnev','Chernenko','Gorbachev','Hua\nGuofeng','Jiang\nZemin','Hu\nJintao','Flashback','Wish-Forged\nSword','Wish-Forged\nShield',
		'Grandfather\nClock','Escapement','Rainbow\nStar Blast','Chapter\n11','Expunger','Snip','Silverspin','Kosygin','Ryzhkov','Pavlov',
		'Surprising\nSunlight','Miraculous\nMoonlight','Suave\nStarlight','Silverswivel','Lending','Timestamp','Influence-Forged\nSword','Influence-Forged\nShield','Annoyed',
	]
	for(let a=0,la=types.card.length;a<la;a++){
		if(!exempt.includes(types.card[a].name)&&(
			types.card[a].levels.some(level=>level.effect.includes(0))||
			types.card[a].mtg.levels.some(level=>level.effect.includes(0))
		)){
			print(types.card[a].name)
		}
	}
}
//mark check
function outCosts(){
	let averages=[]
	let totals=[]
	let build=``
	for(let a=0,la=constants.playerNumber+1;a<la;a++){
		averages.push([0,0])
		totals.push([])
	}
	for(let a=0,la=types.card.length;a<la;a++){
		if(
			types.card[a].list>=0&&types.card[a].list<=constants.playerNumber&&types.card[a].rarity>=0&&
			!types.card[a].levels[0].spec.includes(5)&&
			!types.card[a].levels[0].spec.includes(11)&&
			!types.card[a].levels[0].spec.includes(21)&&
			!types.card[a].levels[0].spec.includes(35)&&
			!types.card[a].levels[0].spec.includes(58)&&
			!types.card[a].levels[0].spec.includes(59)&&
			!types.card[a].levels[0].spec.includes(67)
		){
			if(types.card[a].levels[0].cost>=0){
				averages[types.card[a].list][0]+=types.card[a].levels[0].cost
				averages[types.card[a].list][1]++
			}
			let complete=false
			for(let b=0,lb=totals[types.card[a].list].length;b<lb;b++){
				if(totals[types.card[a].list][b][0]==types.card[a].levels[0].cost){
					totals[types.card[a].list][b][1]++
					complete=true
				}
			}
			if(!complete){
				totals[types.card[a].list].push([types.card[a].levels[0].cost,1])
			}
		}
	}
	for(let a=0,la=constants.playerNumber+1;a<la;a++){
		build+=`${(a==0?`Colorless:`:`${types.combatant[a].name}:`)}\nAverage: ${round(averages[a][0]/averages[a][1]*1000)/1000}\n`
		let left=[]
		for(let b=0,lb=totals[a].length;b<lb;b++){
			left.push(totals[a][b][0])
		}
		for(let b=0,lb=left.length;b<lb;b++){
			left=sortNumbers(left)
			for(let c=0,lc=totals[a].length;c<lc;c++){
				if(totals[a][c][0]==left[0]){
					build+=`${totals[a][c][0]==-1?`X`:totals[a][c][0]} Cost: ${totals[a][c][1]}\n`
				}
			}
			left.splice(0,1)
		}
		build+=`\n`
	}
	console.log(build)
}
function outClassCosts(){
	let box=``
	let count=[]
	for(let a=0,la=constants.playerNumber+1;a<la;a++){
		count.push([[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]])
	}
	for(let a=0,la=types.card.length;a<la;a++){
		if(types.card[a].list>=0&&types.card[a].list<=constants.playerNumber&&types.card[a].rarity>=0){
			for(let b=0,lb=types.card[a].levels.length;b<lb;b++){
				if(!specialCost(types.card[a].levels[b])&&types.card[a].levels[b].cost>=0&&[0,1,2,3,4,11].includes(types.card[a].levels[b].class)){
					count[types.card[a].list][[0,1,2,3,4,11].indexOf(types.card[a].levels[b].class)][0]++
					count[types.card[a].list][[0,1,2,3,4,11].indexOf(types.card[a].levels[b].class)][1]+=types.card[a].levels[b].cost
					count[types.card[a].list][0][0]++
					count[types.card[a].list][0][1]+=types.card[a].levels[b].cost
				}
			}
		}
	}
	for(let a=0,la=count.length;a<la;a++){
		if(a!=0){
			box+=`\n\n`
		}
		box+=`		${a==0?`Colorless`:types.combatant[a].name}:`
		for(let b=0,lb=count[a].length;b<lb;b++){
			box+=`\n	${[`Total`,`Attack`,`Defense`,`Movement`,`Power`,`Skill`][b]}: ${round(count[a][b][1]/count[a][b][0]*1000)/1000}`
		}
	}
	console.log(box)
}
function outClass(){
	let totals=[]
	let build=``
	for(let a=0,la=constants.playerNumber+1;a<la;a++){
		totals.push([0,0,0,0,0,0,0,0,0,0,0,0])
	}
	for(let a=0,la=types.card.length;a<la;a++){
		if(types.card[a].list>=0&&types.card[a].list<=constants.playerNumber&&types.card[a].rarity>=0&&types.card[a].levels[0].class>=1&&types.card[a].levels[0].class<=11){
			totals[types.card[a].list][types.card[a].levels[0].class-1]++
		}
	}
	for(let a=0,la=constants.playerNumber+1;a<la;a++){
		build+=(a==0?`Colorless:`:`${types.combatant[a].name}:`)+`\nAttacks: ${totals[a][0]}\nDefenses: ${totals[a][1]}\nSkills: ${totals[a][10]}\nMovements: ${totals[a][2]}\nPowers: ${totals[a][3]}\n\n`
	}
	console.log(build)
}
function outEncounter(){
	let manager=current.cardManagers==undefined||current.cardManagers.length<=0?new nodeManager(current.layer,current):current.nodeManager
	let goal=[
		[24,16,8,12,4],
		[36,16,8,0,4],
		[36,16,8,0,4],
		[0,4,2,0,2],
	]
	console.log(`
Total: ${manager.listing.static.reduce((a,n)=>a+n.reduce((a,n)=>a+n.length,0),0)}/${goal.reduce((a,n)=>a+n.reduce((a,n)=>a+n,0),0)}
\nWorld 1:
Starters: ${manager.listing.static[0][4].length}/${goal[0][4]}
Easies: ${manager.listing.static[0][3].length}/${goal[0][3]}
Enemies: ${manager.listing.static[0][0].length}/${goal[0][0]}
Elites: ${manager.listing.static[0][1].length}/${goal[0][1]}
Bosses: ${manager.listing.static[0][2].length}/${goal[0][2]}
Total: ${manager.listing.static[0].reduce((a,n)=>a+n.length,0)}/${goal[0].reduce((a,n)=>a+n,0)}
\nWorld 2:
Starters: ${manager.listing.static[1][4].length}/${goal[1][4]}
Enemies: ${manager.listing.static[1][0].length}/${goal[1][0]}
Elites: ${manager.listing.static[1][1].length}/${goal[1][1]}
Bosses: ${manager.listing.static[1][2].length}/${goal[1][2]}
Total: ${manager.listing.static[1].reduce((a,n)=>a+n.length,0)}/${goal[1].reduce((a,n)=>a+n,0)}
\nWorld 3:
Starters: ${manager.listing.static[2][4].length}/${goal[2][4]}
Enemies: ${manager.listing.static[2][0].length}/${goal[2][0]}
Elites: ${manager.listing.static[2][1].length}/${goal[2][1]}
Bosses: ${manager.listing.static[2][2].length}/${goal[2][2]}
Total: ${manager.listing.static[2].reduce((a,n)=>a+n.length,0)}/${goal[2].reduce((a,n)=>a+n,0)}
\nWorld 4:
Elites: ${manager.listing.static[3][1].length}/${goal[3][1]}
Bosses: ${manager.listing.static[3][2].length}/${goal[3][2]}
Specials: 2/2
Total: ${manager.listing.static[3].reduce((a,n)=>a+n.length,0)}/${goal[3].reduce((a,n)=>a+n,0)}
	
Event: ${types.encounter.filter(enc=>enc.world==-2).length}
`)
	//this is scuffed, as -h rewriter and -h eternal judge are counted in total but not normally
	//meanwhile, admiral-manager and asshole are 2 fights that i counted under specials above as an exception but aren't part of total
	//Specials:${manager.listing.static[3][4].length}/${goal[3][4]}
	//types.encounter.filter(enc=>enc.world==-2).forEach(a=>print(a.name))
}
function outEncounterOld(){
	//this uses the old numbers and shouldn't be relied upon
	console.log(`
Total:${current.nodeManager.listing.static[0][0].length+current.nodeManager.listing.static[0][1].length+current.nodeManager.listing.static[0][2].length+current.nodeManager.listing.static[0][3].length+current.nodeManager.listing.static[1][0].length+current.nodeManager.listing.static[1][1].length+current.nodeManager.listing.static[1][2].length+current.nodeManager.listing.static[2][0].length+current.nodeManager.listing.static[2][1].length+current.nodeManager.listing.static[2][2].length+current.nodeManager.listing.static[3][1].length+current.nodeManager.listing.static[3][2].length}/172
\nWorld 1:
Easies:${current.nodeManager.listing.static[0][3].length}/12
(${current.nodeManager.listing.name[0][3].join(',')})
Enemies:${current.nodeManager.listing.static[0][0].length}/24
(${current.nodeManager.listing.name[0][0].join(',')})
Elites:${current.nodeManager.listing.static[0][1].length}/12
(${current.nodeManager.listing.name[0][1].join(',')})
Bosses:${current.nodeManager.listing.static[0][2].length}/10
(${current.nodeManager.listing.name[0][2].join(',')})
Total:${current.nodeManager.listing.static[0][0].length+current.nodeManager.listing.static[0][1].length+current.nodeManager.listing.static[0][2].length+current.nodeManager.listing.static[0][3].length}/58
\nWorld 2:
Enemies:${current.nodeManager.listing.static[1][0].length}/32
(${current.nodeManager.listing.name[1][0].join(',')})
Elites:${current.nodeManager.listing.static[1][1].length}/16
(${current.nodeManager.listing.name[1][1].join(',')})
Bosses:${current.nodeManager.listing.static[1][2].length}/8
(${current.nodeManager.listing.name[1][2].join(',')})
Total:${current.nodeManager.listing.static[1][0].length+current.nodeManager.listing.static[1][1].length+current.nodeManager.listing.static[1][2].length}/56
\nWorld 3:
Enemies:${current.nodeManager.listing.static[2][0].length}/32
(${current.nodeManager.listing.name[2][0].join(',')})
Elites:${current.nodeManager.listing.static[2][1].length}/12
(${current.nodeManager.listing.name[2][1].join(',')})
Bosses:${current.nodeManager.listing.static[2][2].length}/8
(${current.nodeManager.listing.name[2][2].join(',')})
Total:${current.nodeManager.listing.static[2][0].length+current.nodeManager.listing.static[2][1].length+current.nodeManager.listing.static[2][2].length}/52
\nWorld 4:
Elites:${current.nodeManager.listing.static[3][1].length}/4
(${current.nodeManager.listing.name[3][1].join(',')})
Bosses:${current.nodeManager.listing.static[3][2].length}/2
(${current.nodeManager.listing.name[3][2].join(',')})
Total:${current.nodeManager.listing.static[3][1].length+current.nodeManager.listing.static[3][2].length}/6
	`)
}
function outEvent(){
	let manager=current.eventManagers==undefined?new eventManager(current.layer,current,0):current.eventManagers[0]
	console.log(`Events: ${manager.listing.event.length}/${manager.listing.all.length}`)
}
function outItem(){
	let manager=current.relicManager==undefined?new itemManager(current.layer,current):current.itemManager
	console.log(`Common: ${manager.listing.item[0].length}
Uncommon: ${manager.listing.item[1].length}
Rare: ${manager.listing.item[2].length}

Event: ${types.item.filter(item=>item.rarity==-2&&item.mtg!=(variants.mtg?1:2)).length}`)
//Temp: ${manager.listing.item[3].length}
//Event: ${types.item.filter(item=>(item.rarity==-2||item.rarity==-3)&&item.mtg!=2).length}`)
}
function outItemCard(){
	let set=[
		'Carbon','Quartz','Ammonium',
		'Graphite','Glass','Hydrazine',
		'Prismatic','Graphene','Diamond',
		//'to Graphite','to Glass','to Hydrazine',
		//'to Prismatic','to Graphene','to Diamond',
		//'Carbon to Graphite','Quartz to Glass','Ammonium to Hydrazine'
	]
	let total=set.map(a=>0)
	let overTotal=0
	current.overlayManager.overlays[35][0].active=true
	current.overlayManager.overlays[35][0].activate([0,-99])
	for(let a=0,la=current.overlayManager.overlays[35][0].cards.length;a<la;a++){
		let cardData=current.overlayManager.overlays[35][0].cards[a]
		cardData.desc=cardData.description(cardData.attack,cardData.effect,cardData.spec,cardData.target)
		let lc=cardData.desc.toLowerCase()
		if(cardData.list==14){
			for(let b=0,lb=set.length;b<lb;b++){
				if(lc.includes(set[b].toLowerCase())){
					total[b]++
					overTotal++
				}
			}
		}
	}
	print(total.map((a,index)=>`${set[index]}: ${a}`).join('\n')+`\nGrand Total: ${overTotal}`)
}
function outListing(){
	current.collectionManager.executeQuery()
	let manager=current.cardManagers==undefined||current.cardManagers.length<=0?new cardManager(current.layer,current,0):current.cardManagers[0]
	let actual=manager.listing.allListableCard[3].length+
		current.collectionManager.totals.list[constants.playerNumber+6][0]+
		current.collectionManager.totals.list[constants.playerNumber+7][0]+
		current.collectionManager.totals.list[constants.playerNumber+8][0]+
		current.collectionManager.totals.list[constants.playerNumber+9][0]+
		current.collectionManager.totals.list[constants.playerNumber+11][0]+
		current.collectionManager.totals.list[constants.playerNumber+12][0]+
		current.collectionManager.totals.list[constants.playerNumber+13][0]
	//let char=manager.listing.allPlayerCard[3].length+manager.listing.card[0][3].length
	let char=manager.listing.allPlayerCard[3].length
	let box=``
	//let colorChanges=0
	let colorChanges=[]
	for(let a=0,la=constants.playerNumber;a<la;a++){
		//box+=`(${manager.listing.card[a+1][3].length-160}) ${types.combatant[a+1].name}: ${manager.listing.card[a+1][0].length>64?`%c`:``}${manager.listing.card[a+1][0].length}${manager.listing.card[a+1][0].length>64?`%c`:``}, ${manager.listing.card[a+1][1].length>64?`%c`:``}${manager.listing.card[a+1][1].length}${manager.listing.card[a+1][1].length>64?`%c`:``}, ${manager.listing.card[a+1][2].length>32?`%c`:``}${manager.listing.card[a+1][2].length}${manager.listing.card[a+1][2].length>32?`%c`:``}\n`
		box+=`(${manager.listing.card[a+1][3].length-160}) ${types.combatant[a+1].name}: ${manager.listing.card[a+1][0].length!=64?`%c`:``}${manager.listing.card[a+1][0].length}${manager.listing.card[a+1][0].length!=64?`%c`:``}, ${manager.listing.card[a+1][1].length!=64?`%c`:``}${manager.listing.card[a+1][1].length}${manager.listing.card[a+1][1].length!=64?`%c`:``}, ${manager.listing.card[a+1][2].length!=32?`%c`:``}${manager.listing.card[a+1][2].length}${manager.listing.card[a+1][2].length!=32?`%c`:``}\n`
		if(manager.listing.card[a+1][0].length>64){
			//colorChanges++
			colorChanges.push(0)
		}else if(manager.listing.card[a+1][0].length<64){
			colorChanges.push(1)
		}
		if(manager.listing.card[a+1][1].length>64){
			//colorChanges++
			colorChanges.push(0)
		}else if(manager.listing.card[a+1][1].length<64){
			colorChanges.push(1)
		}
		if(manager.listing.card[a+1][2].length>32){
			//colorChanges++
			colorChanges.push(0)
		}else if(manager.listing.card[a+1][2].length<32){
			colorChanges.push(1)
		}
	}
	let listed=[
		80,//64,//status
		80,//64,//curse
		40,//partnership
		32,//tarot
		24,//spectral
		32,//40,//subcard
		24,//20,//event
		160,//reserve
		160,//developer
		12,//basic
		28,//pack
		8,//12,//32,//misc
	]
	let unlisted=[
		5000,//disband
	]
	/*let unlisted=[
		40,//subcard
		3200,//disband
		constants.playerNumber*8,//junkyard
		32,//event
		160,//developer
		20,//basic
		32,//pack
		160,//misc
		72,//error
	]*/
	//let overTotal=types.card.filter(card=>!(card.rarity==-1&&card.list==-10)).length
	let overTotal=types.card.length
	let arbitrary=160*(constants.playerNumber+1)+listed.reduce((acc,num)=>acc+num,0)+unlisted.reduce((acc,num)=>acc+num,0)
	let goal=160*(constants.playerNumber+1)+listed.reduce((acc,num)=>acc+num,0)
	let charGoal=160*constants.playerNumber
	//let charGoal=160*(constants.playerNumber+1)
	console.log(`
(${overTotal-arbitrary}) Total Cards: ${overTotal}/${arbitrary}
(${actual-goal}) Listed Cards: ${actual}/${goal}
(${char-charGoal}) Character Cards: ${char}/${charGoal}

${box}
(${manager.listing.card[0][3].length-160}) Colorless: ${manager.listing.card[0][0].length}, ${manager.listing.card[0][1].length}, ${manager.listing.card[0][2].length}
(${current.collectionManager.totals.list[constants.playerNumber+8][0]-listed[7]}) Reserve: ${current.collectionManager.totals.list[constants.playerNumber+8][0]}
(${current.collectionManager.totals.list[constants.playerNumber+9][0]-listed[8]}) Developer: ${current.collectionManager.totals.list[constants.playerNumber+9][0]}
(${manager.listing.card[constants.playerNumber+1][3].length-listed[0]}) Status: ${manager.listing.card[constants.playerNumber+1][3].length}
(${manager.listing.card[constants.playerNumber+2][3].length-listed[1]}) Curse: ${manager.listing.card[constants.playerNumber+2][3].length}

(${manager.listing.card[constants.playerNumber+3][3].length-listed[2]}) Partnership: ${manager.listing.card[constants.playerNumber+3][0].length}, ${manager.listing.card[constants.playerNumber+3][1].length}, ${manager.listing.card[constants.playerNumber+3][2].length}
(${manager.listing.card[constants.playerNumber+4][3].length-listed[3]}) Tarot: ${manager.listing.card[constants.playerNumber+4][3].length}
(${manager.listing.card[constants.playerNumber+5][3].length-listed[4]}) Spectral: ${manager.listing.card[constants.playerNumber+5][3].length}
(${current.collectionManager.totals.list[constants.playerNumber+6][0]-listed[5]}) Subcard: ${current.collectionManager.totals.list[constants.playerNumber+6][0]}
(${current.collectionManager.totals.list[constants.playerNumber+7][0]-listed[6]}) Event: ${current.collectionManager.totals.list[constants.playerNumber+7][0]}
(${current.collectionManager.totals.list[constants.playerNumber+11][0]-listed[9]}) Basic: ${current.collectionManager.totals.list[constants.playerNumber+11][0]}
(${current.collectionManager.totals.list[constants.playerNumber+12][0]-listed[10]}) Pack: ${current.collectionManager.totals.list[constants.playerNumber+12][0]}
(${current.collectionManager.totals.list[constants.playerNumber+13][0]-listed[11]}) Misc: ${current.collectionManager.totals.list[constants.playerNumber+13][0]}

(${current.collectionManager.totals.list[constants.playerNumber+10][0]-unlisted[0]}) Disband: ${current.collectionManager.totals.list[constants.playerNumber+10][0]}`,
//Invalid: ${types.invalid.length}`,
//Invalid: ${types.card.filter(card=>card.rarity==-1&&card.list==-10).length}`,
...colorChanges.map(change=>[["color:red",""],["color:blue",""]][change]).flat())
//...colorChanges.map(change=>[["color:red",""],["color:lime",""]][change]).flat())
//...multiplyArray(["color:red",""],colorChanges).flat())
	/*console.log(`
(${types.card.length-arbitrary}) Total Cards: ${types.card.length}/${arbitrary}
(${actual-goal}) Listed Cards: ${actual}/${goal}

${box}
(${manager.listing.card[constants.playerNumber+1][3].length-listed[0]}) Status: ${manager.listing.card[constants.playerNumber+1][3].length}
(${manager.listing.card[constants.playerNumber+2][3].length-listed[1]}) Curse: ${manager.listing.card[constants.playerNumber+2][3].length}
(${manager.listing.card[constants.playerNumber+3][3].length-listed[2]}) Partnership: ${manager.listing.card[constants.playerNumber+3][0].length}, ${manager.listing.card[constants.playerNumber+3][1].length}, ${manager.listing.card[constants.playerNumber+3][2].length}
(${manager.listing.card[constants.playerNumber+4][3].length-listed[3]}) Tarot: ${manager.listing.card[constants.playerNumber+4][3].length}
(${manager.listing.card[constants.playerNumber+5][3].length-listed[4]}) Spectral: ${manager.listing.card[constants.playerNumber+5][3].length}

(${manager.listing.sub.length-unlisted[0]}) Subcard: ${manager.listing.sub.length}
(${manager.listing.disband.length-unlisted[1]}) Disband: ${manager.listing.disband.length}
(${manager.listing.junk[constants.playerNumber+1].length-unlisted[2]}) Junkyard: ${manager.listing.junk[constants.playerNumber+1].length}
(${current.collectionManager.totals.list[constants.playerNumber+8][0]-unlisted[3]}) Event: ${current.collectionManager.totals.list[constants.playerNumber+8][0]}
(${current.collectionManager.totals.list[constants.playerNumber+9][0]-unlisted[4]}) Developer: ${current.collectionManager.totals.list[constants.playerNumber+9][0]}
(${current.collectionManager.totals.list[constants.playerNumber+11][0]-unlisted[5]}) Basic: ${current.collectionManager.totals.list[constants.playerNumber+11][0]}
(${current.collectionManager.totals.list[constants.playerNumber+12][0]-unlisted[6]}) Pack: ${current.collectionManager.totals.list[constants.playerNumber+12][0]}
(${current.collectionManager.totals.list[constants.playerNumber+13][0]-unlisted[7]}) Misc: ${current.collectionManager.totals.list[constants.playerNumber+13][0]}
(${types.card.filter(card=>card.list==-10).length-unlisted[8]}) Error: ${types.card.filter(card=>card.list==-10).length}`)*/
}
function outListingOld(){
	let arbitrary=8500
	let manager=current.cardManagers==undefined||current.cardManagers.length<=0?new cardManager(current.layer,current,0):current.cardManagers[0]
	let actual=manager.listing.allListableCard[3].length
	let box=`		Colorless:
Common:${manager.listing.card[0][0].length}/64				${manager.listing.card[0][0].length-64}
Uncommon:${manager.listing.card[0][1].length}/64				${manager.listing.card[0][1].length-64}
Rare:${manager.listing.card[0][2].length}/32					${manager.listing.card[0][2].length-32}
	Total:${manager.listing.card[0][3].length}/160\n`
	for(let a=0,la=constants.playerNumber;a<la;a++){
		box+=`		${types.combatant[a+1].name}:
Common:${manager.listing.card[a+1][0].length}/64				${manager.listing.card[a+1][0].length-64}
Uncommon:${manager.listing.card[a+1][1].length}/64				${manager.listing.card[a+1][1].length-64}
Rare:${manager.listing.card[a+1][2].length}/32					${manager.listing.card[a+1][2].length-32}
	Total:${manager.listing.card[a+1][3].length}/160\n`
	}
	console.log(`
Total Cards: ${types.card.length}/${arbitrary}		${types.card.length-arbitrary}
${box}		Status:
	Total:${manager.listing.card[constants.playerNumber+1][3].length}/80				${manager.listing.card[constants.playerNumber+1][3].length-80}
		Curse:
	Total:${manager.listing.card[constants.playerNumber+2][3].length}/80				${manager.listing.card[constants.playerNumber+2][3].length-80}
		Partnership:
Common:${manager.listing.card[constants.playerNumber+3][0].length}/16				${manager.listing.card[constants.playerNumber+3][0].length-16}
Uncommon:${manager.listing.card[constants.playerNumber+3][1].length}/16				${manager.listing.card[constants.playerNumber+3][1].length-16}
Rare:${manager.listing.card[constants.playerNumber+3][2].length}/8					${manager.listing.card[constants.playerNumber+3][2].length-8}
	Total:${manager.listing.card[constants.playerNumber+3][3].length}/40
		Tarot:
	Total:${manager.listing.card[constants.playerNumber+4][3].length}/32				${manager.listing.card[constants.playerNumber+4][3].length-32}
		Spectral:
	Total:${manager.listing.card[constants.playerNumber+5][3].length}/24				${manager.listing.card[constants.playerNumber+5][3].length-24}
		Subcard:
	Total:${manager.listing.sub.length}/48				${manager.listing.sub.length-48}
		Disband:
	Total:${manager.listing.disband.length}/2700			${manager.listing.disband.length-2700}
		Junkyard:
	Total:${manager.listing.junk[constants.playerNumber+1].length}/${constants.playerNumber*8}			${manager.listing.junk[constants.playerNumber+1].length-constants.playerNumber*8}
		Error:
	Total:${types.card.filter(card=>card.list==-10).length}/64				${types.card.filter(card=>card.list==-10).length-64}
			`)
}
function outMtg(){
	let count=[]
	for(let a=0,la=constants.playerNumber+2;a<la;a++){
		count.push([])
		for(let b=0,lb=4;b<lb;b++){
			count[a].push([])
			for(let c=0,lc=17;c<lc;c++){
				count[a][b].push(0)
			}
		}
	}
	for(let a=0,la=types.card.length;a<la;a++){
		if(types.card[a].mtg!=undefined){
			if(types.card[a].mtg.rarity>=0&&types.card[a].mtg.list>=-1&&types.card[a].mtg.list<=constants.playerNumber){
				let list=types.card[a].mtg.list==-1?0:types.card[a].mtg.list==0?1:types.card[a].mtg.list+1
				let color=types.card[a].mtg.color.length==1?types.card[a].mtg.color[0]:mtgCombineColor(types.card[a].mtg.color[0],types.card[a].mtg.color[1])
				try{
					count[list][types.card[a].mtg.rarity][color]++
					count[list][3][color]++
				}catch(error){
					console.log(types.card[a].name)
				}
			}
		}
	}
	let subMtg=(base)=>{
		return `[
	${base[0]},
	${base[1]},${base[2]},${base[3]},${base[4]},${base[5]},
	${base[7]},${base[8]},${base[9]},${base[10]},${base[11]},
	${base[12]},${base[13]},${base[14]},${base[15]},${base[16]},
		]`
		/*return ''+
		`Colorless: ${base[0]}, White: ${base[1]}, Blue: ${base[2]}, Black: ${base[3]}, `+
		`Green: ${base[4]}, Red: ${base[5]}, White-Blue: ${base[7]}, White-Black: ${base[8]}, `+
		`White-Green: ${base[9]}, White-Red: ${base[10]}, Blue-Black: ${base[11]}, Blue-Green: ${base[12]}, `+
		`Blue-Red: 
		${base[13]}, Black-Green: ${base[14]}, Black-Red: ${base[15]}, Green-Red: ${base[16]}`*/
	}
	let box=``
	for(let a=0,la=constants.playerNumber+2;a<la;a++){
		box+=`\n		${a==0?`Neutral`:a==1?`Colorless`:types.combatant[a-1].name}:
	Common: ${subMtg(count[a][0])}
	Uncommon: ${subMtg(count[a][1])}
	Rare: ${subMtg(count[a][2])}
	Total: ${subMtg(count[a][3])}\n`
	}
	console.log(box)
}
function outMtgRelic(){
	for(let a=0,la=types.relic.length;a<la;a++){
		let set=[]
		//different rarities between regular and mtg versions
		if(types.relic[a].mtg==1&&types.relic[a].rarity!=-1&&types.relic[a].rarity!=4&&types.relic.some(relic=>relic.name==types.relic[a].name&&relic.mtg==2&&relic.rarity!=types.relic[a].rarity)){
			set.push('A')
		}
		if(types.relic[a].mtg==2&&types.relic[a].rarity!=-1&&types.relic[a].rarity!=4&&types.relic.some(relic=>relic.name==types.relic[a].name&&relic.mtg==1&&relic.rarity!=types.relic[a].rarity)){
			set.push('B')
		}
		//no corresponding version
		if(types.relic[a].mtg==1&&types.relic[a].rarity!=-1&&types.relic[a].rarity!=4&&!types.relic.some(relic=>relic.name==types.relic[a].name&&relic.mtg==2&&relic.rarity==types.relic[a].rarity)){
			set.push('C')
		}
		if(types.relic[a].mtg==2&&types.relic[a].rarity!=-1&&types.relic[a].rarity!=4&&!types.relic.some(relic=>relic.name==types.relic[a].name&&relic.mtg==1&&relic.rarity==types.relic[a].rarity)){
			set.push('D')
		}
		if(set.length>0){
			print(types.relic[a].name,`[${set.join('')}]`)
		}
	}
}
function outMtgSplit(){
	let mtgd=0
	let count=[]
	for(let a=0,la=constants.playerNumber+1;a<la;a++){
		count.push([])
		for(let b=0,lb=2;b<lb;b++){
			count[a].push([0,0,0,0])
		}
	}
	for(let a=0,la=types.card.length;a<la;a++){
		if(types.card[a].mtg!=undefined){
			mtgd++
			if(types.card[a].rarity>=0&&types.card[a].list>=0&&types.card[a].mtg.rarity>=0&&types.card[a].mtg.list>=-1&&types.card[a].mtg.list<=constants.playerNumber){
				let list=types.card[a].list
				let sublist=types.card[a].list==types.card[a].mtg.list?0:1
				try{
					count[list][sublist][types.card[a].mtg.rarity]++
					count[list][sublist][3]++
				}catch(error){
					console.log(types.card[a].name,'Failed!')
				}
			}
		}
	}
	let box=``
	for(let a=0,la=constants.playerNumber+1;a<la;a++){
		box+=`\n		${a==0?`Colorless`:types.combatant[a].name}:
	Character:
Common: ${count[a][0][0]}
Uncommon: ${count[a][0][1]}
Rare: ${count[a][0][2]}
Total: ${count[a][0][3]}\n
	Neutral:
Common: ${count[a][1][0]}
Uncommon: ${count[a][1][1]}
Rare: ${count[a][1][2]}
Total: ${count[a][1][3]}\n`
	}
	console.log(box)
	console.log(`${mtgd}/${types.card.length} (${round(mtgd/types.card.length*1000/10)}%) Converted`)
}
function outRelic(){
	let manager=current.relicManager==undefined?new relicManager(current.layer,current):current.relicManager
	console.log(`Common: ${manager.listing.relic[0].length}/${manager.listing.all[0].length}
Uncommon: ${manager.listing.relic[1].length}/${manager.listing.all[1].length}
Rare: ${manager.listing.relic[2].length}/${manager.listing.all[2].length}
Shop: ${manager.listing.relic[3].length}/${manager.listing.all[3].length}
Boss: ${manager.listing.relic[4].length}/${manager.listing.all[4].length}
Total: ${manager.listing.relic.reduce((a,c)=>a+c.length,0)}/${manager.listing.all.reduce((a,c)=>a+c.length,0)}

Event: ${types.relic.filter(relic=>(relic.rarity==-2||relic.rarity==-3)&&relic.mtg!=(variants.mtg?1:2)).length}`)
//Event: ${types.relic.filter(relic=>relic.rarity==-2&&relic.mtg!=2).length}`)
}
function outSpec(level=0){
	let totals=[]
	let build=``
	for(let a=0,la=constants.playerNumber+1;a<la;a++){
		totals.push([0,0,0,0])
	}
	for(let a=0,la=types.card.length;a<la;a++){
		if(types.card[a].list>=0&&types.card[a].list<=constants.playerNumber&&types.card[a].rarity>=0){
			if(types.card[a].levels[level].spec.includes(12)){
				if(types.card[a].levels[level].reality[0].includes(1)){
					totals[types.card[a].list][0]++
				}
				if(types.card[a].levels[level].reality[0].includes(2)){
					totals[types.card[a].list][1]++
				}
				if(types.card[a].levels[level].reality[0].includes(3)){
					totals[types.card[a].list][2]++
				}
				if(types.card[a].levels[level].reality[0].includes(4)){
					totals[types.card[a].list][3]++
				}
			}else{
				if(types.card[a].levels[level].spec.includes(1)){
					totals[types.card[a].list][0]++
				}
				if(types.card[a].levels[level].spec.includes(2)){
					totals[types.card[a].list][1]++
				}
				if(types.card[a].levels[level].spec.includes(3)){
					totals[types.card[a].list][2]++
				}
				if(types.card[a].levels[level].spec.includes(4)){
					totals[types.card[a].list][3]++
				}
			}
		}
	}
	for(let a=0,la=constants.playerNumber+1;a<la;a++){
		build+=(a==0?`Colorless:`:`${types.combatant[a].name}:`)+`\nExhaust: ${totals[a][0]}\nRetain: ${totals[a][1]}\nInnate: ${totals[a][2]}\nEthereal: ${totals[a][3]}\n\n`
	}
	console.log(build)
}
function outSpecList(spec,bypass){
	let totals=[[],[],[],0]
	for(let a=0,la=types.card.length;a<la;a++){
		if(types.card[a].list!=-8&&types.card[a].list!=-10||bypass){
			for(let b=0,lb=types.card[a].levels.length;b<lb;b++){
				if(types.card[a].levels[b].spec.includes(spec)){
					totals[3]++
					totals[b].push(types.card[a].name)
				}
			}
			for(let b=0,lb=types.card[a].mtg.levels.length;b<lb;b++){
				if(types.card[a].mtg.levels[b].spec.includes(spec)){
					totals[3]++
					totals[b].push(types.card[a].name)
				}
			}
		}
	}
	if(totals[0].length==0&&totals[1].length==0){
		print(totals[2])
	}else{
		print(totals)
	}
}
function outText(type){
	let str='';
	/*function outRelicText(start,end){
		print(range(start,end).map(a=>`${types.relic[a].name} (${types.relic[a].rarity==-1?`Unlisted`:[`Common`,`Uncommon`,`Rare`,`Shop`,`Boss`][types.relic[a].rarity]}): ${types.relic[a].description.replaceAll(`\n`,` `)}`).join(`\n`))
	}*/
	/*function outDescription(){
		print(types.combatant.reduce((acc,combatant)=>`${acc}${combatant.description.replaceAll(`\n`,` `)}\n`,``))
	}*/
	switch(type){
		case 0://card name+desc
			current.overlayManager.overlays[35][0].active=true
    		current.overlayManager.overlays[35][0].activate([0,-99])
			current.overlayManager.overlays[35][0].cards.forEach(card=>str+=`${card.name.replaceAll('\n',' ')}: ${card.outDescription().replaceAll('\n',' ')}\n`)
		break
		case 1://card name+desc
			current.overlayManager.overlays[35][0].active=true
    		current.overlayManager.overlays[35][0].activate([0,-99])
			current.overlayManager.overlays[35][0].cards.forEach(card=>str+=`${card.outDescription().replaceAll('\n',' ')}\n`)
		break
		case 2://relic+item+mod name+desc
			types.relic.forEach(relic=>str+=`${relic.name}: ${relic.description.replaceAll('\n',' ')}\n`)
			types.item.forEach(item=>str+=`${item.name}: ${item.description.replaceAll('\n',' ')}\n`)
			types.mod.forEach(mod=>str+=`${mod.name}: ${mod.desc.replaceAll('\n',' ')}\n`)
		break
		case 3://relic+item+mod name+desc
			types.relic.forEach(relic=>str+=`${relic.description.replaceAll('\n',' ')}\n`)
			types.item.forEach(item=>str+=`${item.description.replaceAll('\n',' ')}\n`)
			types.mod.forEach(mod=>str+=`${mod.desc.replaceAll('\n',' ')}\n`)
		break
		case 4://tutorial text
			range(0,34).forEach(num=>{
				current.tutorialManager.setupTutorial(num)
				current.tutorialManager.pages.forEach(page=>str+=`${page}\n`)
			})
		break
		case 5://event text
			types.event.forEach(event=>event.pages.forEach(page=>str+=`${page.desc}\n${page.option.join(' ')}\n${page.optionDesc.join(' ')}\n`))
		break
		case 6://loading+dict+ascend/diff text
			types.dictionary.forEach(dict=>str+=`${dict.desc.replaceAll('\n',' ')}\n`)
			types.loading.forEach(loading=>str+=`${loading}\n`)
			types.ascend.forEach(ascend=>str+=`${ascend.name}: ${ascend.desc}\n`)
			types.diff.forEach(diff=>str+=`${diff.name}: ${diff.desc}\n`)
		break
		case 7://combatant name+desc, attack name+desc
			types.combatant.forEach(combatant=>str+=`${combatant.name}: ${combatant.description} (${combatant.attack.map(attack=>intentDescription(attack,player(0),true)).join(' ')})\n`)
		break
	}
	print(str)
}
function outUniqueCards(){
	let incl=[]
	for(let a=0,la=types.card.length;a<la;a++){
		/*if(!list.includes(types.card[a].levels[0].attack)){
			list.push(types.card[a].levels[0].attack)
		}*/
		if(types.card[a].levels[0].spec.includes(12)){
			types.card[a].levels[0].attack.forEach(a=>incl.push(a))
		}else{
			incl.push(types.card[a].levels[0].attack)
		}
	}
	let set=range(0,19).map(a=>[])
	for(let a=0,la=5;a<la;a++){
		incl.forEach(b=>set[b<0?ceil(b/(10**a))%10+9:floor(b/(10**a))%10+9].push(b))
		incl=[]
		set=set.map(bucket=>{bucket.forEach(b=>incl.push(b));return []})
	}
	//radix sort
	for(let a=0,la=incl.length-1;a<la;a++){
		if(incl[a]==incl[a+1]){
			incl.splice(a+1,1)
			a--
			la--
		}
	}
	console.log(incl.length)
}
function outUniqueEffects(){
	let incl=[]
	for(let a=0,la=types.card.length;a<la;a++){
		for(let b=0,lb=types.card[a].levels.length;b<lb;b++){
			//if(!list.includes(types.card[a].levels[b].attack)){
			if(types.card[a].levels[b].spec.includes(12)){
				types.card[a].levels[b].attack.forEach(a=>incl.push(a))
			}else{
				incl.push(types.card[a].levels[b].attack)
			}
			//}
		}
		for(let b=0,lb=types.card[a].mtg.levels.length;b<lb;b++){
			//if(!list.includes(types.card[a].mtg.levels[b].attack)){
			if(types.card[a].mtg.levels[b].spec.includes(12)){
				types.card[a].mtg.levels[b].attack.forEach(a=>incl.push(a))
			}else{
				incl.push(types.card[a].mtg.levels[b].attack)
			}
			//}
		}
	}
	let set=range(0,19).map(a=>[])
	for(let a=0,la=5;a<la;a++){
		incl.forEach(b=>set[b<0?ceil(b/(10**a))%10+9:floor(b/(10**a))%10+9].push(b))
		incl=[]
		set=set.map(bucket=>{bucket.forEach(b=>incl.push(b));return []})
	}
	//radix sort
	for(let a=0,la=incl.length-1;a<la;a++){
		if(incl[a]==incl[a+1]){
			incl.splice(a+1,1)
			a--
			la--
		}
	}
	console.log(incl.length)
}
//mark out

function saveCharIcon(start=0,end=constants.playerNumber){
	graphics.minor=[]
	for(let a=0,la=end-start;a<la;a++){
		graphics.minor.push(createGraphics(100,100))
		setupLayer(graphics.minor[graphics.minor.length-1])
		displayPlayerSymbol(graphics.minor[graphics.minor.length-1],50,50,start+a,0,2,1)
		save(graphics.minor[graphics.minor.length-1])
	}
}
function saveItemIcon(start,end){
	graphics.minor=[]
	for(let a=0,la=end-start;a<la;a++){
		graphics.minor.push(createGraphics(50,50))
		setupLayer(graphics.minor[graphics.minor.length-1])
		let temp=new item(graphics.minor[graphics.minor.length-1],current,0,25,25,0,0,start+a,1)
		temp.fade=1
		temp.display()
		save(graphics.minor[graphics.minor.length-1])
	}
}
//amrk save
function testAttack(type,target,startpoint,endpoint){
	let lim=0
	game.attackTest=true
	switch(type){
		case 0: case 1: case 2: case 3:
			current.combatantManager.combatants[type==1?target[1]:target].setMaxHP(9999999999999)
			current.combatantManager.combatants[type==1?target[1]:target].statusEffect('Cannot Die',1)
			current.combatantManager.combatants[0].setMaxHP(9999999999999)
			current.combatantManager.combatants[0].statusEffect('Cannot Die',1)
			if(variants.mtg){
				for(let a=startpoint,la=endpoint==-1?types.card.length:endpoint;a<la;a++){
					for(let b=0,lb=types.card[a].mtg.levels.length;b<lb;b++){
						if((
								type==0&&types.card[a].mtg.levels[b].target[0]==2||
								type==1&&types.card[a].mtg.levels[b].target[0]==1||
								type==2&&types.card[a].mtg.levels[b].target[0]==5||
								type==3&&types.card[a].mtg.levels[b].target[0]==0
							)&&types.card[a].mtg.levels[b].attack!=types.card[a].levels[b].attack
							&&types.card[a].mtg.levels[b].attack>=lim
						){
							current.attackManager.type=types.card[a].mtg.levels[b].attack
							current.attackManager.player=0
							current.attackManager.effect=types.card[a].mtg.levels[b].effect
							current.attackManager.attackClass=types.card[a].mtg.levels[b].class
							current.attackManager.user=0
							current.attackManager.level=b
							current.attackManager.color=current.standardColorize(a)
							current.attackManager.energy=3
							current.attackManager.target[0]=type==1?target[0]:target
							current.attackManager.targetDistance=1
							current.attackManager.targetClass=2
							current.attackManager.combo=0
							current.attackManager.amplify=true
							current.attackManager.relPos=[0,0]
							current.attackManager.limit=types.card[a].mtg.levels[b].limit
							current.attackManager.id=-1
							current.attackManager.edition=0
							current.attackManager.drawn=0
							current.attackManager.fuel=0
							current.attackManager.debut=false
							current.attackManager.evolve=0
							current.attackManager.rewinding=false
							current.attackManager.cost=types.card[a].mtg.levels[b].cost
							current.attackManager.execute()
						}
					}
				}
			}else{
				for(let a=startpoint,la=endpoint==-1?types.card.length:endpoint;a<la;a++){
					for(let b=0,lb=types.card[a].levels.length;b<lb;b++){
						try{
							if((
									type==0&&types.card[a].levels[b].target[0]==2||
									type==1&&types.card[a].levels[b].target[0]==1||
									type==2&&types.card[a].levels[b].target[0]==5||
									type==3&&types.card[a].levels[b].target[0]==0
								)&&types.card[a].levels[b].attack>=lim
							){
								current.attackManager.type=types.card[a].levels[b].attack
								current.attackManager.player=0
								current.attackManager.effect=types.card[a].levels[b].effect
								current.attackManager.attackClass=types.card[a].levels[b].class
								current.attackManager.user=0
								current.attackManager.level=b
								current.attackManager.color=current.standardColorize(a)
								current.attackManager.energy=3
								current.attackManager.target[0]=type==1?target[0]:target
								current.attackManager.targetDistance=1
								current.attackManager.targetClass=2
								current.attackManager.combo=0
								current.attackManager.amplify=true
								current.attackManager.relPos=[0,0]
								current.attackManager.limit=types.card[a].levels[b].limit
								current.attackManager.id=-1
								current.attackManager.edition=0
								current.attackManager.drawn=0
								current.attackManager.fuel=0
								current.attackManager.debut=false
								current.attackManager.evolve=0
								current.attackManager.rewinding=false
								current.attackManager.cost=types.card[a].levels[b].cost
								current.attackManager.execute()
							}
						}catch(e){
							print(types.card[a].name,b)
						}
					}
				}
			}
		break
	}
	/*
	attackTest(3,0,0);player(1).setMaxHP(999999);game.animRate=4
	current.overlayManager.closeAll();manager(0).hand.clear();current.attackManager.attacks[0]
	*/
}
class deque{
    constructor(size){
        this.size=size
        this.data=[]
        for(let a=0,la=size;a<la;a++){
            this.data[a]=0
        }
        this.front=0
        this.length=0
    }
    pushBack(num){
        if(this.length>=this.size){
            return
        }
        this.data[(this.front+this.length)%this.size]=num
        this.length++
    }
    pushFront(num){
        if(this.length>=this.size){
            return
        }
        this.front=(this.front+this.size-1)%this.size
        this.data[this.front]=num
        this.length++
    }
    popBack(){
        if(this.length==0){
            return
        }
        this.length--
        return this.data[(this.front+this.length-1)]
    }
    popFront(){
        if(this.length==0){
            return
        }
        this.front=(this.front+1)%this.size
        this.length--
        return this.data[(this.front+this.size-1)%this.size]
    }
	get(index){
		return this.data[(this.front+index)%this.size]
	}
    getBack(){
        return this.data[(this.front+this.length-1)%this.size]
    }
    getFront(){
        return this.data[this.front]
    }
}
//mark test
/*chambers=[`B`,``,``,``,``,``]
function russianRoulette(){
    res=randin(chambers)up
    if(res==`B`){
        chambers=[`B`,``,``,``,``,``]
		return `Dead`
    }else{
        chambers.splice(chambers.indexOf(res),1)
		return `Alive`
    }
}
function firstDisband(){
	minimal=types.card.length
	types.card.forEach(card=>{
		if(card.list==-8&&card.levels[0].attack<minimal&&!card.levels[0].spec.includes(87)&&card.levels[0].attack>=0&&!types.card.some(card2=>card2.list!=-8&&card2.levels[0].attack==card.levels[0].attack)){
			minimal=card.levels[0].attack
		}
	})
	print(minimal)
}
function outCardNames(){
	saveStrings(types.card.map(card=>card.name.replaceAll('\n',' ')),'cards')}
}*/