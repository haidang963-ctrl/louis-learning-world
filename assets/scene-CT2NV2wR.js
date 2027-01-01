import{M as T,O as Dt,B as vt,F as lt,S as ce,U as me,V as he,W as et,H as tt,N as ie,C as At,a as B,b as L,c as He,D as wt,R as Xe,d as _t,A as Oe,Z as Fe,e as ct,f as ht,g as Nt,h as zt,i as Ut,j as It,k as ut,l as kt,m as Lt,n as Ot,o as Ft,p as Bt,L as Vt,q as Gt,r as jt,s as Mt,t as Ht,u as Wt,v as it,G,w as Be,x as I,y as F,z as Zt,E as se,T as Ye,P as st,I as xt,J as Ie,K as ot,Q as ke,X as nt,Y as Xt,_ as Yt,$ as Qt,a0 as We,a1 as qt,a2 as Kt,a3 as $t,a4 as St,a5 as Jt,a6 as ei,a7 as ti,a8 as ii,a9 as si,aa as oi,ab as ni,ac as ai,ad as dt,ae as ri,af as li,ag as ci,ah as hi,ai as ui}from"./index-DFlDqyVi.js";const Ze={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ye{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const di=new Dt(-1,1,1,-1,0,1);class fi extends vt{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}}const pi=new fi;class at{constructor(e){this._mesh=new T(pi,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,di)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class mi extends ye{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ce?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=me.clone(e.uniforms),this.material=new ce({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new at(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ft extends ye{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){const o=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let n,r;this.inverse?(n=0,r=1):(n=1,r=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),i.buffers.stencil.setFunc(o.ALWAYS,n,4294967295),i.buffers.stencil.setClear(r),i.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(o.EQUAL,1,4294967295),i.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),i.buffers.stencil.setLocked(!0)}}class gi extends ye{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class vi{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const s=e.getSize(new he);this._width=s.width,this._height=s.height,t=new et(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mi(Ze),this.copyPass.material.blending=ie,this.clock=new At}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let s=!1;for(let o=0,i=this.passes.length;o<i;o++){const n=this.passes[o];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),n.needsSwap){if(s){const r=this.renderer.getContext(),d=this.renderer.state.buffers.stencil;d.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),d.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}ft!==void 0&&(n instanceof ft?s=!0:n instanceof gi&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const s=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(s,o),this.renderTarget2.setSize(s,o);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(s,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class wi extends ye{constructor(e,t,s=null,o=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=o,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new B}render(e,t,s){const o=e.autoClear;e.autoClear=!1;let i,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=o}}const Ve={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new he},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new He},cameraProjectionMatrixInverse:{value:new He},cameraWorldMatrix:{value:new He},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new L(-1,-1,-1)},sceneBoxMax:{value:new L(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ge={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},$e={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Mi(a=5){const e=Math.floor(a)%2===0?Math.floor(a)+1:Math.floor(a),t=xi(e),s=t.length,o=new Uint8Array(s*4);for(let n=0;n<s;++n){const r=t[n],d=2*Math.PI*r/s,c=new L(Math.cos(d),Math.sin(d),0).normalize();o[n*4]=(c.x*.5+.5)*255,o[n*4+1]=(c.y*.5+.5)*255,o[n*4+2]=127,o[n*4+3]=255}const i=new wt(o,e,e);return i.wrapS=Xe,i.wrapT=Xe,i.needsUpdate=!0,i}function xi(a){const e=Math.floor(a)%2===0?Math.floor(a)+1:Math.floor(a),t=e*e,s=Array(t).fill(0);let o=Math.floor(e/2),i=e-1;for(let n=1;n<=t;){if(o===-1&&i===e?(i=e-2,o=0):(i===e&&(i=0),o<0&&(o=e-1)),s[o*e+i]!==0){i-=2,o++;continue}else s[o*e+i]=n++;i++,o--}return s}const je={defines:{SAMPLES:16,SAMPLE_VECTORS:yt(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new he},cameraProjectionMatrixInverse:{value:new He},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function yt(a,e,t){const s=Si(a,e,t);let o="vec3[SAMPLES](";for(let i=0;i<a;i++){const n=s[i];o+=`vec3(${n.x}, ${n.y}, ${n.z})${i<a-1?",":")"}`}return o}function Si(a,e,t){const s=[];for(let o=0;o<a;o++){const i=2*Math.PI*e*o/a,n=Math.pow(o/(a-1),t);s.push(new L(Math.cos(i),Math.sin(i),n))}return s}class yi{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,s){return e[0]*t+e[1]*s}dot3(e,t,s,o){return e[0]*t+e[1]*s+e[2]*o}dot4(e,t,s,o,i){return e[0]*t+e[1]*s+e[2]*o+e[3]*i}noise(e,t){let s,o,i;const n=.5*(Math.sqrt(3)-1),r=(e+t)*n,d=Math.floor(e+r),c=Math.floor(t+r),l=(3-Math.sqrt(3))/6,f=(d+c)*l,p=d-f,u=c-f,h=e-p,m=t-u;let S,P;h>m?(S=1,P=0):(S=0,P=1);const N=h-S+l,_=m-P+l,v=h-1+2*l,M=m-1+2*l,z=d&255,g=c&255,b=this.perm[z+this.perm[g]]%12,R=this.perm[z+S+this.perm[g+P]]%12,C=this.perm[z+1+this.perm[g+1]]%12;let D=.5-h*h-m*m;D<0?s=0:(D*=D,s=D*D*this.dot(this.grad3[b],h,m));let y=.5-N*N-_*_;y<0?o=0:(y*=y,o=y*y*this.dot(this.grad3[R],N,_));let j=.5-v*v-M*M;return j<0?i=0:(j*=j,i=j*j*this.dot(this.grad3[C],v,M)),70*(s+o+i)}noise3d(e,t,s){let o,i,n,r;const c=(e+t+s)*.3333333333333333,l=Math.floor(e+c),f=Math.floor(t+c),p=Math.floor(s+c),u=1/6,h=(l+f+p)*u,m=l-h,S=f-h,P=p-h,N=e-m,_=t-S,v=s-P;let M,z,g,b,R,C;N>=_?_>=v?(M=1,z=0,g=0,b=1,R=1,C=0):N>=v?(M=1,z=0,g=0,b=1,R=0,C=1):(M=0,z=0,g=1,b=1,R=0,C=1):_<v?(M=0,z=0,g=1,b=0,R=1,C=1):N<v?(M=0,z=1,g=0,b=0,R=1,C=1):(M=0,z=1,g=0,b=1,R=1,C=0);const D=N-M+u,y=_-z+u,j=v-g+u,oe=N-b+2*u,q=_-R+2*u,K=v-C+2*u,ee=N-1+3*u,de=_-1+3*u,O=v-1+3*u,$=l&255,U=f&255,te=p&255,fe=this.perm[$+this.perm[U+this.perm[te]]]%12,ne=this.perm[$+M+this.perm[U+z+this.perm[te+g]]]%12,ae=this.perm[$+b+this.perm[U+R+this.perm[te+C]]]%12,pe=this.perm[$+1+this.perm[U+1+this.perm[te+1]]]%12;let H=.6-N*N-_*_-v*v;H<0?o=0:(H*=H,o=H*H*this.dot3(this.grad3[fe],N,_,v));let Z=.6-D*D-y*y-j*j;Z<0?i=0:(Z*=Z,i=Z*Z*this.dot3(this.grad3[ne],D,y,j));let Y=.6-oe*oe-q*q-K*K;Y<0?n=0:(Y*=Y,n=Y*Y*this.dot3(this.grad3[ae],oe,q,K));let Q=.6-ee*ee-de*de-O*O;return Q<0?r=0:(Q*=Q,r=Q*Q*this.dot3(this.grad3[pe],ee,de,O)),32*(o+i+n+r)}noise4d(e,t,s,o){const i=this.grad4,n=this.simplex,r=this.perm,d=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let l,f,p,u,h;const m=(e+t+s+o)*d,S=Math.floor(e+m),P=Math.floor(t+m),N=Math.floor(s+m),_=Math.floor(o+m),v=(S+P+N+_)*c,M=S-v,z=P-v,g=N-v,b=_-v,R=e-M,C=t-z,D=s-g,y=o-b,j=R>C?32:0,oe=R>D?16:0,q=C>D?8:0,K=R>y?4:0,ee=C>y?2:0,de=D>y?1:0,O=j+oe+q+K+ee+de,$=n[O][0]>=3?1:0,U=n[O][1]>=3?1:0,te=n[O][2]>=3?1:0,fe=n[O][3]>=3?1:0,ne=n[O][0]>=2?1:0,ae=n[O][1]>=2?1:0,pe=n[O][2]>=2?1:0,H=n[O][3]>=2?1:0,Z=n[O][0]>=1?1:0,Y=n[O][1]>=1?1:0,Q=n[O][2]>=1?1:0,Le=n[O][3]>=1?1:0,Pe=R-$+c,Te=C-U+c,ve=D-te+c,we=y-fe+c,Me=R-ne+2*c,w=C-ae+2*c,x=D-pe+2*c,A=y-H+2*c,E=R-Z+3*c,k=C-Y+3*c,V=D-Q+3*c,X=y-Le+3*c,xe=R-1+4*c,re=C-1+4*c,le=D-1+4*c,Ke=y-1+4*c,be=S&255,Ce=P&255,Ee=N&255,Re=_&255,Tt=r[be+r[Ce+r[Ee+r[Re]]]]%32,bt=r[be+$+r[Ce+U+r[Ee+te+r[Re+fe]]]]%32,Ct=r[be+ne+r[Ce+ae+r[Ee+pe+r[Re+H]]]]%32,Et=r[be+Z+r[Ce+Y+r[Ee+Q+r[Re+Le]]]]%32,Rt=r[be+1+r[Ce+1+r[Ee+1+r[Re+1]]]]%32;let De=.6-R*R-C*C-D*D-y*y;De<0?l=0:(De*=De,l=De*De*this.dot4(i[Tt],R,C,D,y));let Ae=.6-Pe*Pe-Te*Te-ve*ve-we*we;Ae<0?f=0:(Ae*=Ae,f=Ae*Ae*this.dot4(i[bt],Pe,Te,ve,we));let _e=.6-Me*Me-w*w-x*x-A*A;_e<0?p=0:(_e*=_e,p=_e*_e*this.dot4(i[Ct],Me,w,x,A));let Ne=.6-E*E-k*k-V*V-X*X;Ne<0?u=0:(Ne*=Ne,u=Ne*Ne*this.dot4(i[Et],E,k,V,X));let ze=.6-xe*xe-re*re-le*le-Ke*Ke;return ze<0?h=0:(ze*=ze,h=ze*ze*this.dot4(i[Rt],xe,re,le,Ke)),27*(l+f+p+u+h)}}class J extends ye{constructor(e,t,s,o,i,n,r){super(),this.width=s!==void 0?s:512,this.height=o!==void 0?o:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Mi(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new et(this.width,this.height,{type:tt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ce({defines:Object.assign({},Ve.defines),uniforms:me.clone(Ve.uniforms),vertexShader:Ve.vertexShader,fragmentShader:Ve.fragmentShader,blending:ie,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new _t,this.normalMaterial.blending=ie,this.pdMaterial=new ce({defines:Object.assign({},je.defines),uniforms:me.clone(je.uniforms),vertexShader:je.vertexShader,fragmentShader:je.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ce({defines:Object.assign({},Ge.defines),uniforms:me.clone(Ge.uniforms),vertexShader:Ge.vertexShader,fragmentShader:Ge.fragmentShader,blending:ie}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ce({uniforms:me.clone(Ze.uniforms),vertexShader:Ze.vertexShader,fragmentShader:Ze.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ht,blendDst:Fe,blendEquation:Oe,blendSrcAlpha:ct,blendDstAlpha:Fe,blendEquationAlpha:Oe}),this.blendMaterial=new ce({uniforms:me.clone($e.uniforms),vertexShader:$e.vertexShader,fragmentShader:$e.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Nt,blendSrc:ht,blendDst:Fe,blendEquation:Oe,blendSrcAlpha:ct,blendDstAlpha:Fe,blendEquationAlpha:Oe}),this.fsQuad=new at(null),this.originalClearColor=new B,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),n!==void 0&&this.updateGtaoMaterial(n),r!==void 0&&this.updatePdMaterial(r)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new zt,this.depthTexture.format=Ut,this.depthTexture.type=It,this.normalRenderTarget=new et(this.width,this.height,{minFilter:ut,magFilter:ut,type:tt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const s=this.normalTexture?1:0,o=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=s,this.gtaoMaterial.defines.DEPTH_SWIZZLING=o,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=s,this.pdMaterial.defines.DEPTH_SWIZZLING=o,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=yt(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,s){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case J.OUTPUT.Off:break;case J.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=s.texture,this.copyMaterial.blending=ie,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case J.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=ie,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case J.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=ie,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case J.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case J.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=ie,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case J.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=s.texture,this.copyMaterial.blending=ie,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,s,o,i){e.getClearColor(this.originalClearColor);const n=e.getClearAlpha(),r=e.autoClear;e.setRenderTarget(s),e.autoClear=!1,o!=null&&(e.setClearColor(o),e.setClearAlpha(i||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=r,e.setClearColor(this.originalClearColor),e.setClearAlpha(n)}renderOverride(e,t,s,o,i){e.getClearColor(this.originalClearColor);const n=e.getClearAlpha(),r=e.autoClear;e.setRenderTarget(s),e.autoClear=!1,o=t.clearColor||o,i=t.clearAlpha||i,o!=null&&(e.setClearColor(o),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=r,e.setClearColor(this.originalClearColor),e.setClearAlpha(n)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(s){t.set(s,s.visible),(s.isPoints||s.isLine)&&(s.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(s){const o=t.get(s);s.visible=o}),t.clear()}generateNoise(e=64){const t=new yi,s=e*e*4,o=new Uint8Array(s);for(let n=0;n<e;n++)for(let r=0;r<e;r++){const d=n,c=r;o[(n*e+r)*4]=(t.noise(d,c)*.5+.5)*255,o[(n*e+r)*4+1]=(t.noise(d+e,c)*.5+.5)*255,o[(n*e+r)*4+2]=(t.noise(d,c+e)*.5+.5)*255,o[(n*e+r)*4+3]=(t.noise(d+e,c+e)*.5+.5)*255}const i=new wt(o,e,e,kt,Lt);return i.wrapS=Xe,i.wrapT=Xe,i.needsUpdate=!0,i}}J.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Pi={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ti extends ye{constructor(){super();const e=Pi;this.uniforms=me.clone(e.uniforms),this.material=new Ot({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new at(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ft.getTransfer(this._outputColorSpace)===Bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Mt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ht?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wt&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Se(a,e=!1){const t=a[0].index!==null,s=new Set(Object.keys(a[0].attributes)),o=new Set(Object.keys(a[0].morphAttributes)),i={},n={},r=a[0].morphTargetsRelative,d=new vt;let c=0;for(let l=0;l<a.length;++l){const f=a[l];let p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in f.attributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;i[u]===void 0&&(i[u]=[]),i[u].push(f.attributes[u]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(r!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in f.morphAttributes){if(!o.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;n[u]===void 0&&(n[u]=[]),n[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;d.addGroup(c,u,l),c+=u}}if(t){let l=0;const f=[];for(let p=0;p<a.length;++p){const u=a[p].index;for(let h=0;h<u.count;++h)f.push(u.getX(h)+l);l+=a[p].attributes.position.count}d.setIndex(f)}for(const l in i){const f=pt(i[l]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;d.setAttribute(l,f)}for(const l in n){const f=n[l][0].length;if(f===0)break;d.morphAttributes=d.morphAttributes||{},d.morphAttributes[l]=[];for(let p=0;p<f;++p){const u=[];for(let m=0;m<n[l].length;++m)u.push(n[l][m][p]);const h=pt(u);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;d.morphAttributes[l].push(h)}}return d}function pt(a){let e,t,s,o=-1,i=0;for(let c=0;c<a.length;++c){const l=a[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=l.normalized),s!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=l.gpuType),o!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=l.count*t}const n=new e(i),r=new it(n,t,s);let d=0;for(let c=0;c<a.length;++c){const l=a[c];if(l.isInterleavedBufferAttribute){const f=d/t;for(let p=0,u=l.count;p<u;p++)for(let h=0;h<t;h++){const m=l.getComponent(p,h);r.setComponent(p+f,h,m)}}else n.set(l.array,d);d+=l.count*t}return o!==void 0&&(r.gpuType=o),r}function bi(a=2){const e=new nt(1,a),t=e.attributes.position;for(let s=0;s<t.count;s++){const o=new L().fromBufferAttribute(t,s),i=1+.12*Math.sin(o.x*9)*Math.sin(o.y*8)*Math.sin(o.z*7);o.multiplyScalar(i),t.setXYZ(s,o.x,o.y,o.z)}return e.computeVertexNormals(),e}function Ue(a,e,t,s,o,i,n){const r=[],d=new ot,c=Math.PI*(3-Math.sqrt(5));for(let p=0;p<s*3&&r.length<s;p++){const u=1-p/(s*3-1)*2,h=Math.sqrt(1-u*u),m=c*p,S=new L(Math.cos(m)*h,u,Math.sin(m)*h);if(!n(S)||p%3!==0&&Math.random()<.6)continue;d.position.set(S.x*a,S.y*e,S.z*t);const P=o*(.75+Math.random()*.5);d.scale.setScalar(P),d.rotation.set(Math.random()*6,Math.random()*6,0),d.updateMatrix(),r.push(d.matrix.clone())}const l=new ke(bi(),i,r.length);r.forEach((p,u)=>l.setMatrixAt(u,p)),l.castShadow=!0,l.receiveShadow=!0;const f=new B;for(let p=0;p<r.length;p++)f.setHex(15984335).multiplyScalar(.92+Math.random()*.12),l.setColorAt(p,f);return l}class Ci{constructor(){this.root=new G,this.j={},this.state="an-co",this.t=Math.random()*5,this.blinkAt=1.5,this.eyes=[],this.stateT=0,this.lookTarget=new L,this.target=null;const e=new Be({color:16777215,roughness:.92,sheen:1,sheenRoughness:.6,sheenColor:new B(16774884)}),t=new Be({color:16511202,roughness:.6,sheen:.4,sheenColor:new B(16777215)}),s=new I({color:16099750,roughness:.55}),o=new I({color:7232082,roughness:.5}),i=new Be({color:2759186,roughness:.15,clearcoat:1}),n=new Be({color:7028514,roughness:.2,clearcoat:1}),r=new I({color:16777215,roughness:.3}),d=this.root,c=new G;c.position.y=.62,d.add(c),this.j.body=c;const l=new T(new F(1,24,18),e);l.scale.set(.34,.3,.46),l.castShadow=!0,c.add(l),c.add(Ue(.37,.33,.49,170,.085,e,()=>!0));const f=Ue(.06,.07,.06,14,.04,e,()=>!0);f.position.set(0,.08,-.5),c.add(f),this.j.tail=f;const p=[["FL",-.17,.27],["FR",.17,.27],["BL",-.17,-.27],["BR",.17,-.27]];for(const[v,M,z]of p){const g=new G;g.position.set(M,-.12,z),c.add(g),this.j["thigh"+v]=g,g.add(Ue(.08,.13,.08,22,.05,e,()=>!0)).position.y=-.1;const b=new G;b.position.y=-.22,g.add(b),this.j["shin"+v]=b;const R=new T(new Zt(.045,.18,6,12),t);R.position.y=-.1,R.castShadow=!0,b.add(R);const C=new T(new se(.05,.056,.06,14),o);C.position.y=-.24,C.castShadow=!0,b.add(C)}const u=new G;u.position.set(0,.12,.36),c.add(u),this.j.neck=u,u.add(Ue(.13,.15,.13,30,.06,e,()=>!0)).position.set(0,.06,.04);const h=new G;h.position.set(0,.2,.12),u.add(h),this.j.head=h;const m=new T(new F(1,32,24),t);m.scale.set(.19,.2,.2),m.castShadow=!0,h.add(m);const S=new T(new F(1,28,20),t);S.scale.set(.12,.1,.11),S.position.set(0,-.07,.14),h.add(S);const P=Ue(.215,.215,.22,70,.06,e,v=>v.y>.25&&v.z<.75||v.z<-.35);h.add(P);for(const v of[-1,1]){const M=new T(new F(.045,16,12),new I({color:16230056,transparent:!0,opacity:.55,roughness:.6}));M.scale.set(1,.7,.4),M.position.set(.12*v,-.06,.15),M.lookAt(M.position.clone().multiplyScalar(3)),h.add(M)}for(const v of[-1,1]){const M=new G;M.position.set(.075*v,.025,.165),M.rotation.y=.32*v,h.add(M),this.eyes.push(M);const z=new T(new F(.05,20,16),r);z.scale.set(1,1.1,.55),M.add(z);const g=new T(new F(.036,20,16),n);g.scale.set(1,1.1,.5),g.position.z=.022,M.add(g);const b=new T(new F(.022,16,12),i);b.scale.set(1,1.1,.5),b.position.z=.034,M.add(b);const R=new T(new F(.009,8,8),r);R.position.set(.012*v,.016,.044),M.add(R);const C=new T(new F(.004,8,8),r);C.position.set(-.012*v,-.012,.044),M.add(C);const D=new T(new F(.053,20,10,0,Math.PI*2,0,Math.PI/2),t);D.scale.set(1,1.15,.6),D.rotation.x=-1.3,D.name="lid",M.add(D);const y=new T(new Ye(.05,.004,4,16,Math.PI*.7),i);y.position.set(0,.012,.02),y.rotation.z=Math.PI*.15,y.scale.set(1,1.1,1),M.add(y)}const N=new T(new F(.022,14,10),s);N.scale.set(1.4,.8,.8),N.position.set(0,-.035,.245),h.add(N),this.mouth=new T(new Ye(.025,.006,6,16,Math.PI),new I({color:9062984})),this.mouth.rotation.z=Math.PI,this.mouth.position.set(0,-.1,.235),h.add(this.mouth);for(const v of[-1,1]){const M=new G;M.position.set(.17*v,.06,-.01),h.add(M),this.j["ear"+(v<0?"L":"R")]=M;const z=new T(new F(1,18,12),t);z.scale.set(.1,.03,.05),z.position.x=.08*v,z.castShadow=!0,M.add(z);const g=new T(new F(1,18,12),s);g.scale.set(.08,.012,.035),g.position.set(.085*v,.018,.005),M.add(g),M.rotation.z=-.25*v}const _=[];for(let v=0;v<9;v++){const M=new st(.012,.16,1,2);M.translate(0,.08,0),M.rotateZ((v-4)*.22+(Math.random()-.5)*.2),M.rotateY((Math.random()-.5)*1.2),_.push(M)}this.tuft=new T(Se(_),new I({color:6010180,side:xt,roughness:.8})),this.tuft.rotation.x=Math.PI/2-.3,this.tuft.position.set(0,-.11,.24),this.tuft.visible=!1,h.add(this.tuft),d.traverse(v=>{v.isMesh&&(v.castShadow=!0)})}set(e){var t;this.state=e,this.stateT=0,e==="keu"&&((t=this.onBleat)==null||t.call(this))}lookAt(e){this.lookTarget.copy(e),this.set("nhin")}update(e,t){this.t+=e,this.stateT+=e;const s=this.t,o=this.j,i=1-Math.pow(.002,e),n={neck:[0,0,0],head:[0,0,0],earL:[0,0,.25],earR:[0,0,-.25],thighFL:[0,0,0],thighFR:[0,0,0],thighBL:[0,0,0],thighBR:[0,0,0],shinFL:[0,0,0],shinFR:[0,0,0],shinBL:[0,0,0],shinBR:[0,0,0],tail:[0,Math.sin(s*6)*.3,0]};let r=0;switch(this.tuft.visible=!1,this.state){case"an-co":{this.stateT%6<3.2?(n.neck=[.95,0,0],n.head=[.35,Math.sin(s*1.3)*.15,0],r=Math.sin(s*14)*.5+.5):(n.neck=[.05,0,0],n.head=[-.08,Math.sin(s*.7)*.25,Math.sin(s*.5)*.08],r=Math.sin(s*9)*.5+.5,this.tuft.visible=!0),this.stateT>18&&this.set(Math.random()<.5?"dung":"an-co");break}case"di":{const c=Math.sin(s*8);if(n.thighFL=[c*.45,0,0],n.thighBR=[c*.45,0,0],n.thighFR=[-c*.45,0,0],n.thighBL=[-c*.45,0,0],n.shinFL=[Math.max(0,-c)*-.5,0,0],n.shinFR=[Math.max(0,c)*-.5,0,0],n.head=[.05,0,0],o.body.position.y=.62+Math.abs(c)*.02,this.target){const l=new L().subVectors(this.target,this.root.position);l.y=0;const f=l.length();if(f<.15)this.target=null,this.set("an-co");else{let u=Math.atan2(l.x,l.z)-this.root.rotation.y;u=Math.atan2(Math.sin(u),Math.cos(u)),this.root.rotation.y+=u*Math.min(1,e*4);const h=Math.min(f,e*.7);this.root.position.x+=Math.sin(this.root.rotation.y)*h,this.root.position.z+=Math.cos(this.root.rotation.y)*h}}else this.set("dung");break}case"keu":n.neck=[-.25,0,0],n.head=[-.35,0,Math.sin(s*20)*.05],n.earL=[0,0,.7],n.earR=[0,0,-.7],r=1,this.stateT>1.4&&this.set("nhin");break;case"nhin":{const c=this.root.worldToLocal(this.lookTarget.clone()),l=Ie.clamp(Math.atan2(c.x,c.z),-.9,.9);n.neck=[-.05,l*.4,0],n.head=[-.1,l*.6,Math.sin(s*1.5)*.12],n.earL=[0,0,.4],n.earR=[0,0,-.4],this.stateT>3.5&&this.set("an-co");break}default:n.head=[0,Math.sin(s*.6)*.3,Math.sin(s*.8)*.06],this.stateT>5&&this.set("an-co")}this.state!=="di"&&(o.body.position.y+=(.62-o.body.position.y)*i);for(const[c,l]of Object.entries(n)){const f=o[c];f&&(f.rotation.x+=(l[0]-f.rotation.x)*i,f.rotation.y+=(l[1]-f.rotation.y)*i,f.rotation.z+=(l[2]-f.rotation.z)*i)}o.body.scale.y=1+Math.sin(s*2.2)*.012,this.mouth.scale.set(1,.6+r*.8,1),this.mouth.position.y=-.1-r*.008,this.tuft.rotation.z=Math.sin(s*9)*.15,this.blinkAt-=e;const d=this.blinkAt<0&&this.blinkAt>-.13;this.blinkAt<-.13&&(this.blinkAt=2+Math.random()*3),this.eyes.forEach(c=>{const l=c.getObjectByName("lid");l.rotation.x=d?.25:-1.3+(this.state==="an-co"?.3:0)}),this.root.position.y=t(this.root.position.x,this.root.position.z)}}function W(a,e){const t=Math.sin(a*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Ei(a,e){const t=Math.floor(a),s=Math.floor(e),o=a-t,i=e-s,n=o*o*(3-2*o),r=i*i*(3-2*i),d=W(t,s),c=W(t+1,s),l=W(t,s+1),f=W(t+1,s+1);return d+(c-d)*n+(l-d)*r+(d-c-l+f)*n*r}function ue(a,e,t=4){let s=0,o=.5,i=1;for(let n=0;n<t;n++)s+=o*Ei(a*i,e*i),i*=2,o*=.5;return s}function Ri(a){return-3.2+Math.sin(a*.16)*3+a*.12}function qe(a,e){return Math.abs(a-Ri(e))}function ge(a,e){const t=Math.hypot(a,e*.9),s=Ie.smoothstep(t,7,22),o=(ue(a*.035+10,e*.035+3)-.35)*14+Math.max(0,-e-18)*.12;return(ue(a*.15,e*.15)-.5)*.5*(1-s*.5)+o*s+(-e>0?-e*.02:0)}function Di(a){const t=a>=2?260:170,s=new st(220,220,t,t);s.rotateX(-Math.PI/2),s.translate(0,0,-220/2+20);const o=s.attributes.position,i=new Float32Array(o.count*3),n=new B(6272324),r=new B(9228111),d=new B(4168252),c=new B(13212258),l=new B(10975818),f=new B;for(let u=0;u<o.count;u++){const h=o.getX(u),m=o.getZ(u),S=ge(h,m);o.setY(u,S);const P=ue(h*.08,m*.08);f.copy(n).lerp(r,Ie.clamp(P*1.4-.2+S*.03,0,1)).lerp(d,Ie.clamp(ue(h*.3+5,m*.3)-.55,0,.6));const N=qe(h,m),_=.75+Math.max(0,-m)*.004;if(m<9&&m>-70){const v=1-Ie.smoothstep(N,_*.6,_*1.25);v>0&&f.lerp(c.clone().lerp(l,ue(h,m)),v)}i.set([f.r,f.g,f.b],u*3)}s.setAttribute("color",new it(i,3)),s.computeVertexNormals();const p=new T(s,new I({vertexColors:!0,roughness:.95}));return p.receiveShadow=!0,p.name="ground",p}function Ai(){const a=new F(400,32,16),e=new ce({side:Xt,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:new L(-.5,.45,-.75).normalize()}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec3 vP; uniform vec3 sunDir; void main(){ float h = clamp(vP.y, 0.0, 1.0);
      vec3 zen = vec3(0.30,0.60,0.93), hor = vec3(0.86,0.93,0.98), warm = vec3(1.0,0.93,0.78);
      vec3 c = mix(hor, zen, pow(h, 0.55)); float s = max(dot(vP, sunDir), 0.0); c = mix(c, warm, pow(s, 6.0)*0.55) + vec3(1.0,0.95,0.8)*pow(s, 180.0);
      gl_FragColor = vec4(c, 1.0); }`}),t=new T(a,e);return t.renderOrder=-1,t}function Je(){const a=document.createElement("canvas");a.width=256,a.height=128;const e=a.getContext("2d");for(let o=0;o<26;o++){const i=40+Math.random()*176,n=64+(Math.random()-.5)*34-Math.abs(i-128)*.1,r=18+Math.random()*26,d=e.createRadialGradient(i,n,2,i,n,r);d.addColorStop(0,"rgba(255,255,255,0.95)"),d.addColorStop(.6,"rgba(255,255,255,0.6)"),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.beginPath(),e.arc(i,n,r,0,Math.PI*2),e.fill()}const t=e.createLinearGradient(0,40,0,110);t.addColorStop(0,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(120,140,170,0.25)"),e.globalCompositeOperation="source-atop",e.fillStyle=t,e.fillRect(0,0,256,128);const s=new $t(a);return s.colorSpace=St,s}function _i(){const a=new G,e=[Je(),Je(),Je()];for(let t=0;t<9;t++){const s=new Yt(new Qt({map:e[t%3],transparent:!0,depthWrite:!1,fog:!1})),o=-1.2+t*.3+(Math.random()-.5)*.2,i=160+Math.random()*60;s.position.set(Math.sin(o)*i,30+Math.random()*28,-Math.cos(o)*i);const n=50+Math.random()*40;s.scale.set(n,n/2,1),a.add(s)}return a}const Pt={value:0};function Ni(){return Pt}function zi(){const a=new st(.06,1,1,4);a.translate(0,.5,0);const e=a.attributes.position;for(let t=0;t<e.count;t++){const s=e.getY(t);e.setX(t,e.getX(t)*(1-s*.85)),e.setZ(t,s*s*.25)}return a.computeVertexNormals(),a}function Ui(a){const e=new I({color:a,roughness:.85,side:xt});return e.onBeforeCompile=t=>{t.uniforms.uTime=Pt,t.vertexShader=`uniform float uTime;
varying float vH;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vH = position.y;
      #ifdef USE_INSTANCING
        vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
      #else
        vec3 ip = vec3(0.0);
      #endif
      float w = sin(uTime*1.7 + ip.x*0.35 + ip.z*0.25) * 0.5 + sin(uTime*3.1 + ip.x*1.3) * 0.18;
      transformed.x += w * 0.16 * position.y * position.y; transformed.z += w * 0.06 * position.y;`),t.fragmentShader=`varying float vH;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= mix(0.45, 1.15, clamp(vH, 0.0, 1.0));`)},e}function mt(a,e,t){const s=t??(a>=2?26e3:a===1?14e3:6e3),o=new ke(zi(),Ui(16777215),s),i=new ot,n=new B,r=[6076488,7324753,5154879,8572759,6798661];let d=0;for(;d<s;){const c=Math.random()*Math.PI*2,l=Math.pow(Math.random(),.75)*e.r,f=e.cx+Math.cos(c)*l,p=e.cz+Math.sin(c)*l*1.1;if(qe(f,p)<.65)continue;const u=.25+Math.random()*.45*(1+ue(f*.4,p*.4));i.position.set(f,ge(f,p)-.02,p),i.rotation.set((Math.random()-.5)*.3,Math.random()*Math.PI,(Math.random()-.5)*.3),i.scale.set(.8+Math.random()*.8,u,1),i.updateMatrix(),o.setMatrixAt(d,i.matrix),n.setHex(r[Math.random()*r.length|0]).multiplyScalar(.9+Math.random()*.2),o.setColorAt(d,n),d++}return o.receiveShadow=!0,o.castShadow=!1,o.frustumCulled=!1,o}function Ii(a,e){const t=a>=2?700:a===1?420:200,s=new G;s.name="flowers";const o=new F(1,8,6);o.scale(.022,.006,.055),o.translate(0,0,.05);const i=Se(Array.from({length:10},(c,l)=>o.clone().rotateY(l/10*Math.PI*2))),n=new F(.03,10,8);n.scale(1,.55,1);const r=new se(.004,.006,1,4);r.translate(0,-.5,0);const d=[{c:16777215,cc:16761370,w:.55},{c:16765498,cc:15899146,w:.3},{c:16752328,cc:16769126,w:.15}];for(const c of d){const l=Math.round(t*c.w),f=new ke(i,new I({color:c.c,roughness:.6}),l),p=new ke(n,new I({color:c.cc,roughness:.5}),l),u=new ke(r,new I({color:5020218}),l),h=new ot;let m=0;for(;m<l;){const S=Math.random()*Math.PI*2,P=Math.pow(Math.random(),.6)*e.r,N=e.cx+Math.cos(S)*P,_=e.cz+Math.sin(S)*P;if(qe(N,_)<.8||ue(N*.5+20,_*.5)<.42)continue;const v=.22+Math.random()*.3,M=ge(N,_)+v,z=(c.w>.5?1.2:.9)*(.7+Math.random()*.6);h.position.set(N,M,_),h.rotation.set(-.3+Math.random()*.6,Math.random()*6.28,-.2+Math.random()*.4),h.scale.setScalar(z),h.updateMatrix(),f.setMatrixAt(m,h.matrix),p.setMatrixAt(m,h.matrix),h.rotation.set(0,0,0),h.scale.set(1,v,1),h.updateMatrix(),u.setMatrixAt(m,h.matrix),m++}for(const S of[f,p,u])S.castShadow=!1,S.receiveShadow=!0,s.add(S)}return s}function rt(a,e){const t=new nt(a,2),s=t.attributes.position;for(let o=0;o<s.count;o++){const i=new L().fromBufferAttribute(s,o),n=ue(i.x*2+e,i.y*2+i.z*2);i.multiplyScalar(1+(n-.5)*.35),s.setXYZ(o,i.x,i.y,i.z)}return t.computeVertexNormals(),t}function Qe(a,e,t,s,o=.08){const i=a.attributes.position,n=new Float32Array(i.count*3),r=new B;for(let d=0;d<i.count;d++){const c=(i.getY(d)-t)/(s-t);r.copy(e).multiplyScalar(.55+Math.max(0,Math.min(1,c))*.65+(Math.random()-.5)*o),n.set([r.r,r.g,r.b],d*3)}return a.setAttribute("color",new it(n,3)),a}function gt(a=1,e=1){const t=h=>W(a*13.1+h,a*7.3-h),s=new se(.32,.55,3.2,14,6);s.translate(0,1.6,0);{const h=s.attributes.position;for(let m=0;m<h.count;m++){const S=h.getY(m);h.setX(m,h.getX(m)+Math.sin(S*.8+a)*.18),h.setZ(m,h.getZ(m)+Math.cos(S*.6)*.1)}s.computeVertexNormals()}const o=[s],i=[];for(let h=0;h<5;h++){const m=h/5*Math.PI*2+t(h),S=1.6+t(h+9)*1.2,P=new se(.08,.2,S,8);P.translate(0,S/2,0),P.rotateZ(.9+t(h+3)*.4),P.rotateY(m),P.translate(0,2.5+t(h+5)*.6,0),o.push(P),i.push(new L(Math.cos(m)*S*.8,2.6+S*.6,-Math.sin(m)*S*.8))}const n=Se(o.map(h=>h.toNonIndexed&&h.index?h.toNonIndexed():h));Qe(n,new B(8016438),0,4,.15);const r=[],d=[new L(0,4.6,0),...i];let c=0;for(const h of d)for(let m=0;m<7;m++){const S=.9+t(c++)*.8,P=rt(S,c);P.translate(h.x+(t(c+50)-.5)*2.2,h.y+(t(c+80)-.3)*1.4,h.z+(t(c+90)-.5)*2.2),r.push(P.toNonIndexed())}const l=Qe(Se(r),new B(5812294),2.5,7.2,.18),f=new G,p=new T(n,new I({vertexColors:!0,roughness:.95}));p.castShadow=!0,p.receiveShadow=!0,f.add(p);const u=new T(l,new I({vertexColors:!0,roughness:.82}));return u.castShadow=!0,u.receiveShadow=!0,f.add(u),f.scale.setScalar(e),f.userData.tips=i,f}function ki(a=1,e=1){const t=[];for(let i=0;i<6;i++){const n=rt(.45+W(a,i)*.3,a*10+i);n.translate((W(i,a)-.5)*1.3,.35+W(a+i,3)*.3,(W(a,i+7)-.5)*.8),t.push(n.toNonIndexed())}const s=Qe(Se(t),new B(5218111),0,1.2,.2),o=new T(s,new I({vertexColors:!0,roughness:.85}));return o.castShadow=!0,o.receiveShadow=!0,o.scale.setScalar(e),o}function Li(a=1,e=1){const t=new G,s=new T(new se(.2,.35,2.4,6),new I({color:7162418}));s.position.y=1.2,t.add(s);const o=[];for(let i=0;i<4;i++){const n=new nt(1.1+W(a,i)*.5,1);n.translate((W(i,a)-.5)*1.8,3+W(a,i+3)*.9,(W(a+2,i)-.5)*1.4),o.push(n.toNonIndexed())}return t.add(new T(Qe(Se(o),new B(5941063),2,4.8,.15),new I({vertexColors:!0,roughness:.9}))),t.scale.setScalar(e),t}function Oi(){const a=new G,e=new I({color:13121583,roughness:.8}),t=new I({color:16183783,roughness:.8}),s=new I({color:7223859,roughness:.7}),o=new I({color:13225942,roughness:.4,metalness:.5}),i=new T(new We(6,4,5),e);i.position.y=2,a.add(i);const n=new T(new se(3.9,3.9,5.2,4,1,!1,Math.PI/4),s);n.rotation.z=Math.PI/2,n.scale.set(.42,1,.82),n.position.y=4.6,a.add(n);const r=new qt([new he(-3,0),new he(3,0),new he(0,2.3)].map(u=>u)),d=new T(new Kt(r),e);d.position.set(0,4,2.51),a.add(d);for(const[u,h,m,S]of[[2.2,2.6,0,1.3],[.12,2.6,-1.1,1.3],[.12,2.6,1.1,1.3],[2.2,.12,0,2.6]]){const P=new T(new We(u,h,.08),t);P.position.set(m,S,2.53),a.add(P)}const c=new T(new We(.12,3.3,.06),t);c.position.set(0,1.3,2.56),c.rotation.z=.7,a.add(c);const l=c.clone();l.rotation.z=-.7,a.add(l);const f=new T(new se(1.2,1.2,7,20),o);f.position.set(4.5,3.5,-.5),a.add(f);const p=new T(new F(1.22,20,10,0,Math.PI*2,0,Math.PI/2),o);p.position.set(4.5,7,-.5),a.add(p);for(let u=0;u<7;u++){const h=new T(new Ye(1.21,.03,4,24),new I({color:10134445}));h.rotation.x=Math.PI/2,h.position.set(4.5,.6+u,-.5),a.add(h)}return a.traverse(u=>{u.castShadow=!0,u.receiveShadow=!0}),a}function Fi(a){const e=new G,t=new I({color:12159838,roughness:.85}),s=new se(.07,.08,1.1,6);for(let o=0;o<a.length-1;o++){const i=a[o],n=a[o+1],r=i.distanceTo(n),d=Math.ceil(r/1.6);for(let c=0;c<=d;c++){const l=i.clone().lerp(n,c/d),f=new T(s,t);f.position.set(l.x,ge(l.x,l.z)+.5,l.z),f.castShadow=!0,e.add(f)}for(const c of[.45,.85]){const l=new T(new We(.06,.08,r),t),f=i.clone().lerp(n,.5);l.position.set(f.x,ge(f.x,f.z)+c,f.z),l.lookAt(n.x,l.position.y,n.z),l.castShadow=!0,e.add(l)}}return e}function Bi(a=8,e={r:10,cx:0,cz:0}){const t=new G,s=new I({color:11051930,roughness:.9});for(let o=0;o<a;o++){const i=.15+Math.random()*.35,n=rt(i,o*3),r=new T(n,s),d=Math.random()*6.28,c=2+Math.random()*e.r,l=e.cx+Math.cos(d)*c,f=e.cz+Math.sin(d)*c;qe(l,f)<1||(r.position.set(l,ge(l,f)+i*.3,f),r.scale.y=.6,r.castShadow=!0,r.receiveShadow=!0,t.add(r))}return t}function Gi(){const a=navigator.deviceMemory??4,e=navigator.hardwareConcurrency??4;return/iPhone|iPad|Android/i.test(navigator.userAgent)?a>=6?1:0:e>=8&&a>=8?2:1}function ji(a,e,t){let s=e;const o=new Jt({canvas:a,antialias:s>0,powerPreference:"high-performance",preserveDrawingBuffer:!1});o.setPixelRatio(Math.min(devicePixelRatio,s===2?2:s===1?1.5:1)),o.outputColorSpace=St,o.toneMapping=Mt,o.toneMappingExposure=1.05,o.shadowMap.enabled=!0,o.shadowMap.type=ei;const i=new ti;i.fog=new ii(13625074,30,150);const n=new si(o);i.environment=n.fromScene(new oi,.04).texture,i.environmentIntensity=.45;const r=new ni(38,1,.1,600);i.add(new ai(13625599,6265404,1.1));const d=new dt(16771010,3);d.position.set(-14,18,-10),d.castShadow=!0,d.shadow.bias=-5e-4,d.shadow.normalBias=.03;const c=d.shadow.camera;c.left=-12,c.right=12,c.top=12,c.bottom=-12,c.far=80,i.add(d),i.add(d.target);const l=new dt(16774374,.7);l.position.set(6,5,10),i.add(l),i.add(Ai());const f=_i();i.add(f);const p=Di(s);i.add(p);const u=ge,h=mt(s,{r:13,cx:0,cz:-2});i.add(h);const m=mt(s,{r:30,cx:0,cz:-22},s===2?16e3:s===1?8e3:3e3);m.scale.set(1.6,1.4,1.6),m.position.set(0,0,0),i.add(m),i.add(Ii(s,{r:12,cx:0,cz:-1})),i.add(Bi(6,{r:9,cx:0,cz:-4}));const S=gt(3,1.25);S.position.set(7.5,u(7.5,-6),-6),S.rotation.y=.4,i.add(S),S.name="cay";const P=new G;{const w=new T(new se(.015,.015,3.4,6),new I({color:13149814}));w.position.y=-1.7,P.add(w);const x=new T(new Ye(.42,.15,14,32),new I({color:2829102,roughness:.75}));x.position.y=-3.5,x.castShadow=!0,P.add(x)}P.position.set(5.4,u(5.4,-5.2)+4.6,-5.2),i.add(P),P.name="xich-du";const N=gt(7,.9);N.position.set(-11,u(-11,-14),-14),i.add(N);for(const[w,x,A,E]of[[-7,-3,1.2,1],[-9,-7,1.5,2],[9.5,-2,1.1,3],[-5.5,2.5,.9,4],[3.5,-11,1.1,5],[-14,-10,1.6,6]]){const k=ki(E,A);k.position.set(w,u(w,x),x),i.add(k)}const _=w=>Math.abs(Math.sin(w*91.7)*1e3)%1;for(let w=0;w<26;w++){const x=-70+_(w)*140,A=-35-_(w+40)*70;if(Math.abs(x-14)<8&&A>-50&&A<-30)continue;const E=Li(w,1+_(w+9)*1.4);E.position.set(x,u(x,A)-.3,A),i.add(E)}const v=Oi(),M=16,z=-40;v.position.set(M,u(M,z),z),v.rotation.y=-.5,v.scale.setScalar(.9),i.add(v),v.name="nha",i.add(Fi([new L(2,0,-26),new L(9,0,-30),new L(16,0,-32),new L(24,0,-34)]));const g=new ri(li.louis);g.root.scale.setScalar(1.15),g.root.position.set(-2.4,0,1.2),g.root.rotation.y=.5,i.add(g.root);const b=new Ci;b.root.position.set(.6,0,-.6),b.root.rotation.y=-.35,b.root.scale.setScalar(1.25),b.onBleat=()=>t.bleat(),i.add(b.root),g.root.position.y=u(-2.4,1.2);let R=null,C=0;const D=new T(new ci(.18,.26,32),new hi({color:16777215,transparent:!0,opacity:0,depthWrite:!1}));D.rotation.x=-Math.PI/2,i.add(D);let y=null;function j(){var E;if(y==null||y.dispose(),y=null,s<2)return;const w=a.clientWidth||800,x=a.clientHeight||600;y=new vi(o),y.addPass(new wi(i,r));const A=new J(i,r,w,x);A.blendIntensity=.7,(E=A.updateGtaoMaterial)==null||E.call(A,{radius:.6,distanceExponent:1.5,thickness:1,scale:1}),y.addPass(A),y.addPass(new Ti),y.setSize(w,x)}function oe(){var w;d.shadow.mapSize.set(s===2?2048:s===1?1536:1024,s===2?2048:s===1?1536:1024),(w=d.shadow.map)==null||w.dispose(),d.shadow.map=null,d.shadow.radius=s===0?2:5,o.setPixelRatio(Math.min(devicePixelRatio,s===2?2:s===1?1.5:1)),m.visible=s>0,j(),q()}function q(){const w=a.clientWidth||800,x=a.clientHeight||600;o.setSize(w,x,!1),y==null||y.setSize(w,x),r.aspect=w/x;const A=w/x<.9;r.fov=A?50:38,r.updateProjectionMatrix()}const K=new L(-.6,2.3,8.2),ee=new L(.2,1.1,-3);function de(w){const x=g.root.position.clone().lerp(b.root.position,.5),A=r.aspect<.9,E=new L(x.x*.6+K.x,K.y+(A?.6:0)+x.y,x.z*.5+K.z+(A?3:0));r.position.lerp(E,1-Math.pow(.05,w));const k=new L(x.x*.7+ee.x,ee.y+x.y,x.z*.4+ee.z);r.lookAt(k),d.target.position.copy(x),d.position.copy(x).add(new L(-14,18,-10))}const O=new ui,$=new he;let U;const te=w=>{for(;w;){if(w===g.root)return"louis";if(w===b.root)return"cuu";if(w.name==="cay"||w.name==="xich-du"||w.name==="nha")return w.name;w=w.parent}return null};function fe(w){const x=a.getBoundingClientRect();$.set((w.clientX-x.left)/x.width*2-1,-((w.clientY-x.top)/x.height)*2+1),O.setFromCamera($,r);const A=O.intersectObjects([g.root,b.root,S,P,v],!0),E=A.length?te(A[0].object):null;if(E==="louis"){g.setPose("chao"),g.setExpr("cuoi"),C=2.2,R=null,t.pop(),U==null||U("louis");return}if(E==="cuu"){b.lookAt(g.root.position.clone().setY(1)),b.set("keu"),g.setPose("chi"),g.setExpr("ngac-nhien"),C=2,U==null||U("cuu");return}if(E==="xich-du"){ne=1.2,t.pop(),U==null||U("xich-du");return}if(E){g.setPose("chi"),C=2,U==null||U(E);return}const k=O.intersectObject(p)[0];if(k){const V=k.point;Math.hypot(V.x,V.z+1)<9&&(R=V.clone(),D.position.set(V.x,u(V.x,V.z)+.03,V.z),D.material.opacity=.9,U==null||U("di"))}}a.addEventListener("pointerdown",fe);let ne=0,ae=0,pe=performance.now(),H=0,Z=0,Y=60,Q;const Le=new Promise(w=>Q=w);let Pe=0;const Te=Ni();function ve(w){ae=requestAnimationFrame(ve);const x=Math.min(.05,(w-pe)/1e3);pe=w;const A=w/1e3;if(Te.value=A,H+=x,Z++,H>1&&(Y=Math.round(Z/H),H=0,Z=0),f.children.forEach((E,k)=>{E.position.x+=x*(.4+k*.05),E.position.x>220&&(E.position.x=-220)}),R){const E=new L().subVectors(R,g.root.position);E.y=0;const k=E.length();if(k<.12)R=null,g.setPose("dung");else{g.setPose(k>2.5?"chay":"di");let X=Math.atan2(E.x,E.z)-g.root.rotation.y;X=Math.atan2(Math.sin(X),Math.cos(X)),g.root.rotation.y+=X*Math.min(1,x*6);const xe=Math.min(k,x*(k>2.5?2.6:1.3));g.root.position.x+=E.x/k*xe,g.root.position.z+=E.z/k*xe;const re=b.root.position,le=new L(g.root.position.x-re.x,0,g.root.position.z-re.z);le.length()<.9&&(le.setLength(.9),g.root.position.x=re.x+le.x,g.root.position.z=re.z+le.z)}}else C>0&&(C-=x,C<=0&&(g.setPose("dung"),g.setExpr("vui")));g.root.position.y=u(g.root.position.x,g.root.position.z),g.update(x),b.update(x,u),D.material.opacity*=Math.pow(.2,x),D.scale.setScalar(1+(1-D.material.opacity)*.6),ne*=Math.pow(.5,x),P.rotation.x=Math.sin(A*1.6)*(.06+ne*.35),P.rotation.z=Math.sin(A*.9)*.03,de(x),y?y.render():o.render(i,r),++Pe===3&&Q()}q(),oe(),r.position.copy(K),ae=requestAnimationFrame(ve);const we=new ResizeObserver(q);we.observe(a);const Me={ready:Le,setQuality(w){s=w,oe()},resize:q,stats(){return{tris:o.info.render.triangles,calls:o.info.render.calls,fps:Y}},dispose(){cancelAnimationFrame(ae),we.disconnect(),a.removeEventListener("pointerdown",fe),y==null||y.dispose(),i.traverse(w=>{var E,k;const x=w;(k=(E=x.geometry)==null?void 0:E.dispose)==null||k.call(E);const A=x.material;A&&(Array.isArray(A)?A:[A]).forEach(V=>{var X;return(X=V.dispose)==null?void 0:X.call(V)})}),o.dispose(),n.dispose()}};return Object.defineProperty(Me,"onEvent",{set(w){U=w},get(){return U}}),Me}export{Gi as autoQuality,ji as createFarmScene};
