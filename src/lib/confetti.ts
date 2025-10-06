const colors = [
  '#ff6b6b', '#4ecdc4', '#45b7d1', '#f7b731', '#5f27cd',
  '#00d2d3', '#ff9ff3', '#54a0ff', '#5f27cd', '#feca57'
]

interface ConfettiPiece {
  element: HTMLElement
  x: number
  y: number
  rotation: number
  color: string
}

export function createConfetti() {
  const container = document.body
  const pieces: ConfettiPiece[] = []
  const pieceCount = 50

  for (let i = 0; i < pieceCount; i++) {
    const piece = document.createElement('div')
    piece.className = 'confetti'
    
    const color = colors[Math.floor(Math.random() * colors.length)]
    const x = Math.random() * window.innerWidth
    const delay = Math.random() * 2000 // Random delay up to 2 seconds
    
    piece.style.backgroundColor = color
    piece.style.left = `${x}px`
    piece.style.animationDelay = `${delay}ms`
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0'
    
    // Random size variation
    const size = 6 + Math.random() * 8
    piece.style.width = `${size}px`
    piece.style.height = `${size}px`
    
    container.appendChild(piece)
    
    pieces.push({
      element: piece,
      x,
      y: -20,
      rotation: 0,
      color
    })
  }

  // Clean up after animation completes
  setTimeout(() => {
    pieces.forEach(piece => {
      if (piece.element.parentNode) {
        piece.element.parentNode.removeChild(piece.element)
      }
    })
  }, 4000)
}