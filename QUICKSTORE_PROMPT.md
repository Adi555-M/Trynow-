# QuickStore: The "Classy" No-Code Store Builder Prompt

If you want to recreate or explain the "QuickStore" aesthetic and functionality to another AI or developer, use this comprehensive "Master Prompt."

## 1. The Core Vision
Build a ultra-lightweight, single-file HTML store builder designed specifically for small business owners (grocery, boutique, cafes) to take orders via WhatsApp. The goal is to make a "mockup" feel like a "high-end mobile app."

## 2. Design Philosophy (The "Classy" Look)
*   **Typography**: Use "Outfit" for bold, high-end headings and "Inter" for clean, readable body text.
*   **Color Palette**: Default to "Slate & Pearl" (#0f172a / #f8fafc). Avoid "cheap" bright colors; use deep tones and soft off-whites.
*   **Depth & Elevation**: Use "Airy Shadows" (very light, large blur) instead of harsh borders. 
*   **Corner Radius**: Large, friendly radiuses (24px to 32px) for a modern "app-like" feel.
*   **Tactile Feedback**: Every button and card should have a "haptic" scale effect (scale: 0.96) on click/tap.

## 3. Key Features to Implement
*   **Interactive Preview**: A side-by-side builder where clicking an element in the phone preview automatically opens its specific settings tab.
*   **WhatsApp Integration**: A cart system that calculates totals and generates a pre-filled, formatted WhatsApp message:
    ```text
    *New Order from [Name]*
    📍 [Address]
    
    *Order Details:*
    - Item A (2 kg) : ₹100
    - Item B (1 pc) : ₹50
    
    *Total: ₹150*
    ```
*   **Single-File Export**: The entire website (CSS, JS, and Data) must be exported as one single `.html` file that works offline and requires no hosting setup.

## 4. Technical Constraints
*   **Mobile-First**: The generated store must be perfectly centered and optimized for a 500px width (standard phone).
*   **No Backend**: Use LocalStorage for cart persistence and simple JavaScript for all logic.
*   **Zero Dependencies**: The exported file should use vanilla JS and CSS variables so it loads instantly.

## 5. Layout Templates
1.  **Modern Row**: Single-column premium cards.
2.  **Elite Grid**: Professional 2-column layout.
3.  **Pure Minimal**: High-end boutique list with no borders.
4.  **Impact Pro**: Bold colors with slanted, dynamic sections.

---
*Created by Replit Agent for QuickStore*
