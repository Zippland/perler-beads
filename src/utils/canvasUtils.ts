/**
 * 画布坐标计算工具函数
 */

/**
 * 计算预览画布的像素尺寸：格子数不超过 100 时宽 500；
 * 更多时按每格约 6px 放大（不超过视口 90% 与 1200），但每格至少 4px。
 * @param N 横向格子数
 * @param aspectRatio 高 / 宽
 * @param viewportWidth 当前视口宽度
 */
export function computePreviewCanvasSize(
  N: number,
  aspectRatio: number,
  viewportWidth: number
): { width: number; height: number } {
  const baseWidth = 500;
  const minCellSize = 4;
  const recommendedCellSize = 6;

  let width = baseWidth;
  if (N > 100) {
    const maxWidth = Math.min(1200, viewportWidth * 0.9);
    width = Math.min(maxWidth, Math.max(baseWidth, N * recommendedCellSize));
    width = Math.max(width, N * minCellSize);
  }
  return { width, height: Math.round(width * aspectRatio) };
}

/**
 * 将鼠标/触摸坐标转换为画布内的格子坐标
 * @param clientX 客户端X坐标
 * @param clientY 客户端Y坐标
 * @param canvas 画布元素
 * @param gridDimensions 网格尺寸
 * @returns 格子坐标 {i, j} 或 null（如果超出范围）
 */
export function clientToGridCoords(
  clientX: number,
  clientY: number,
  canvas: HTMLCanvasElement,
  gridDimensions: { N: number; M: number }
): { i: number; j: number } | null {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const canvasX = (clientX - rect.left) * scaleX;
  const canvasY = (clientY - rect.top) * scaleY;

  const { N, M } = gridDimensions;
  const cellWidthOutput = canvas.width / N;
  const cellHeightOutput = canvas.height / M;

  const i = Math.floor(canvasX / cellWidthOutput);
  const j = Math.floor(canvasY / cellHeightOutput);

  // 检查是否在有效范围内
  if (i >= 0 && i < N && j >= 0 && j < M) {
    return { i, j };
  }

  return null;
}

/**
 * 检查触摸是否被认为是移动而不是点击
 * @param startPos 开始位置
 * @param currentPos 当前位置
 * @param threshold 移动阈值（像素）
 * @returns 是否是移动
 */
export function isTouchMove(
  startPos: { x: number; y: number },
  currentPos: { x: number; y: number },
  threshold: number = 10
): boolean {
  const dx = Math.abs(currentPos.x - startPos.x);
  const dy = Math.abs(currentPos.y - startPos.y);
  return dx > threshold || dy > threshold;
} 