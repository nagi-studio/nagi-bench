// 是否为软件渲染(无显卡)。是则合并材质种类、降低阴影刷新率,缩短着色器编译与每帧耗时
export const LITE = (() => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /swiftshader|llvmpipe|softpipe|basic render/i.test(name);
  } catch { return false; }
})();
