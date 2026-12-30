/** Each spore is a square that turns into a cell in the second shader. All of them are drawn at once. */
export const VERTEX = /* glsl */ `#version 300 es
in vec2 position;
in vec4 place;   // x, y and radius in pixels, and a number of its own
in vec4 state;   // how much it is stretched to x and y, its kind, how much of it shows
uniform vec2 room;
out vec2 at;
out vec4 vState;
out float vSeed;
out float vRadius;
const float REACH = 1.9;  // The glow goes that far
void main() {
	at = position * REACH;
	vState = state;
	vSeed = place.w;
	vRadius = place.z;
	vec2 pixel = place.xy + position * vec2(1.0, -1.0) * place.z * REACH;
	gl_Position = vec4(pixel / room * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
}`;

/** The colors and proportions are those of the cells that drift on the launcher's first page. */
export const FRAGMENT = /* glsl */ `#version 300 es
precision highp float;
in vec2 at;
in vec4 vState;
in float vSeed;
in float vRadius;
uniform float time;
out vec4 color;

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

// How far out a point lies, where 1 is the edge of a blob that breathes
float blob(vec2 p, float seed, float rough) {
	float turn = atan(p.y, p.x);
	float edge = 1.0 + rough * (0.55 * sin(turn * 2.0 + seed * 6.3 + time * 0.45) + 0.4 * sin(turn * 3.0 - seed * 4.1 - time * 0.32) + 0.2 * sin(turn * 5.0 + seed * 9.7 + time * 0.2));
	return length(p) / edge;
}

float inside(float d, float soft) { return 1.0 - smoothstep(1.0 - soft, 1.0 + soft, d); }

vec3 ramp(vec3 a, vec3 b, vec3 c, float middle, float t) { return t < middle ? mix(a, b, t / middle) : mix(b, c, min(1.0, (t - middle) / (1.0 - middle))); }

void main() {
	// Whoever is pushed gets longer to where they go, and thinner
	float push = min(length(vState.xy), 0.32);
	vec2 along = push > 0.001 ? normalize(vState.xy) : vec2(1.0, 0.0);
	vec2 across = vec2(-along.y, along.x);
	vec2 p = along * dot(at, along) / (1.0 + push) + across * dot(at, across) * (1.0 + push * 0.6);

	float soft = 1.3 / vRadius;
	float d = blob(p, vSeed, 0.055);
	float glow = pow(clamp(1.0 - (length(p) - 0.7) / 1.15, 0.0, 1.0), 2.4);
	vec4 result;

	if (vState.z < 0.5) {  // A green one
		vec3 body = ramp(vec3(0.84, 1.0, 0.49), vec3(0.50, 0.77, 0.14), vec3(0.17, 0.36, 0.08), 0.55, length(p - vec2(-0.24, 0.36)) / 1.5);
		body = mix(body, vec3(0.72, 0.93, 0.42), smoothstep(0.88, 0.97, d) * 0.55);
		float core = blob((p - vec2(0.05, -0.12)) / 0.44, vSeed + 3.0, 0.13);
		body = mix(body, vec3(0.114, 0.267, 0.075), inside(core, soft / 0.44));
		float shine = blob((p - vec2(0.42, 0.40)) / 0.18, vSeed + 7.0, 0.08);
		body = mix(body, vec3(0.90, 1.0, 0.69), inside(shine, soft / 0.18) * 0.85);
		float solid = inside(d, soft);
		result = vec4(body * solid, solid) + vec4(vec3(0.604, 0.902, 0.18), 0.25) * glow * 0.42 * (1.0 - solid);
	} else {  // A blue one with craters, and a green line around it
		vec3 body = ramp(vec3(0.31, 0.60, 0.71), vec3(0.11, 0.30, 0.40), vec3(0.03, 0.10, 0.15), 0.45, length(p - vec2(-0.28, 0.40)) / 1.56);
		for (int i = 0; i < 7; ++i) {
			float n = vSeed * 17.0 + float(i) * 3.7;
			float turn = float(i) * 2.399 + vSeed;
			vec2 c = vec2(cos(turn), sin(turn)) * (0.16 + 0.52 * sqrt(float(i) / 7.0));
			float size = 0.10 + 0.15 * hash(n);
			vec2 q = (p - c) / size;
			body = mix(body, vec3(0.043, 0.133, 0.20), inside(blob(q, n, 0.12), soft / size));
			body = mix(body, vec3(0.027, 0.09, 0.133), inside(blob((q - vec2(0.08, -0.12)) / 0.7, n + 1.0, 0.12), soft / (size * 0.7)));
		}
		float solid = inside(d, soft);
		float line = inside(d / 1.05, soft) * (1.0 - inside(d / (1.05 - max(0.012, 1.6 / vRadius)), soft));
		result = vec4(body * solid, solid);
		result = mix(result, vec4(0.651, 0.925, 0.165, 1.0), line);
		result += vec4(vec3(0.604, 0.902, 0.18), 0.2) * glow * 0.22 * (1.0 - solid);
	}
	color = result * vState.w;
}`;
