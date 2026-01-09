// Initialize Lucide Icons
document.addEventListener('DOMContentLoaded', function () {
    lucide.createIcons();

    // Handle SVG object load events
    const svgObjects = document.querySelectorAll('object[type="image/svg+xml"]');
    svgObjects.forEach(svg => {
        svg.addEventListener('load', function () {
            // Reinitialize icons after SVG loads
            setTimeout(() => lucide.createIcons(), 100);
        });
    });
});