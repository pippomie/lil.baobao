// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.innerHTML = navMenu.classList.contains('active') ? 
                '<i class="fas fa-times"></i>' : 
                '<i class="fas fa-bars"></i>';
        });
    }
    
    // Set current year in footer
    const currentYear = new Date().getFullYear();
    const yearElements = document.querySelectorAll('#currentYear');
    yearElements.forEach(el => {
        el.textContent = currentYear;
    });
    
    // Sales data - YOU CAN EDIT THESE VALUES
    // This array contains sales data for weeks 1-14 (in RM)
    const salesData = [120, 150, 180, 200, 220, 250, 280, 300, 320, 350, 380, 400, 420, 450];
    
    // Generate forecast data (next 5 weeks based on trend)
    const forecastData = [];
    if (salesData.length >= 2) {
        const lastValue = salesData[salesData.length - 1];
        const secondLastValue = salesData[salesData.length - 2];
        const trend = lastValue - secondLastValue;
        
        for (let i = 1; i <= 5; i++) {
            forecastData.push(lastValue + (trend * i));
        }
    }
    
    // Populate sales table if on sales page
    const salesTableBody = document.getElementById('salesTableBody');
    if (salesTableBody) {
        for (let i = 0; i < salesData.length; i++) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>Week ${i + 1}</td>
                <td>RM ${salesData[i]}</td>
                <td>${getSalesNote(salesData[i], i)}</td>
            `;
            salesTableBody.appendChild(row);
        }
    }
    
    // Calculate and display sales stats
    calculateSalesStats(salesData);
    
    // Create sales chart if on sales page
    const salesChartCanvas = document.getElementById('salesChart');
    if (salesChartCanvas) {
        createSalesChart(salesData, forecastData);
    }
    
    // Form submission handling
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your order! We will contact you within 24 hours.');
            orderForm.reset();
        });
    }
    
    // Helper function to get a note for sales based on value
    function getSalesNote(value, weekIndex) {
        if (weekIndex === 0) return "Launch week!";
        if (value > 400) return "Excellent week!";
        if (value > 300) return "Great performance!";
        if (value > 200) return "Good sales";
        if (value > 100) return "Steady growth";
        return "Starting out";
    }
    
    // Calculate sales statistics
    function calculateSalesStats(data) {
        if (data.length === 0) return;
        
        const totalSales = data.reduce((sum, value) => sum + value, 0);
        const avgSales = totalSales / data.length;
        
        let highestSales = 0;
        let highestWeek = 0;
        data.forEach((value, index) => {
            if (value > highestSales) {
                highestSales = value;
                highestWeek = index + 1;
            }
        });
        
        const salesGrowth = data.length > 1 ? 
            ((data[data.length - 1] - data[0]) / data[0] * 100).toFixed(1) : 0;
        
        // Update stats in the DOM
        const totalSalesEl = document.getElementById('totalSales');
        const avgSalesEl = document.getElementById('avgSales');
        const highestSalesEl = document.getElementById('highestSales');
        const salesGrowthEl = document.getElementById('salesGrowth');
        
        if (totalSalesEl) totalSalesEl.textContent = `RM ${totalSales}`;
        if (avgSalesEl) avgSalesEl.textContent = `RM ${avgSales.toFixed(2)}`;
        if (highestSalesEl) highestSalesEl.textContent = `Week ${highestWeek}: RM ${highestSales}`;
        if (salesGrowthEl) salesGrowthEl.textContent = `${salesGrowth}%`;
    }
    
    // Create the sales chart
    function createSalesChart(salesData, forecastData) {
        const ctx = salesChartCanvas.getContext('2d');
        
        // Prepare data for chart
        const weeks = [];
        for (let i = 1; i <= salesData.length; i++) {
            weeks.push(`Week ${i}`);
        }
        
        for (let i = 1; i <= forecastData.length; i++) {
            weeks.push(`Week ${salesData.length + i} (F)`);
        }
        
        const allData = [...salesData, ...forecastData];
        const backgroundColors = [];
        
        // Color actual sales and forecast differently
        for (let i = 0; i < allData.length; i++) {
            if (i < salesData.length) {
                backgroundColors.push('rgba(255, 105, 180, 0.7)');
            } else {
                backgroundColors.push('rgba(255, 182, 193, 0.7)');
            }
        }
        
        const salesChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: weeks,
                datasets: [{
                    label: 'Sales (RM)',
                    data: allData,
                    backgroundColor: backgroundColors,
                    borderColor: 'rgba(255, 105, 180, 1)',
                    borderWidth: 1,
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Sales (RM)'
                        },
                        grid: {
                            color: 'rgba(255, 182, 193, 0.2)'
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(255, 182, 193, 0.2)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `Sales: RM ${context.raw}`;
                            }
                        }
                    }
                }
            }
        });
    }
});