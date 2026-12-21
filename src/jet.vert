attribute float part;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vView;
varying vec2 vUv;
varying float vPart;
void main() {
  vec4 world = modelMatrix*vec4(position,1.);
  vPosition = position;
  vNormal = mat3(modelMatrix)*normal;
  vView = cameraPosition-world.xyz;
  vUv = uv;
  vPart = part;
  gl_Position = projectionMatrix*viewMatrix*world;
}