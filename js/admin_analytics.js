// Admin Analytics JS

// Utility function to format currency
function formatCurrency(value) {
    return new Intl.NumberFormat('en-SG', {
        style: 'currency',
        currency: 'SGD'
    }).format(value);
}

// Utility function to format dates
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-SG', {
        month: 'short',
        day: 'numeric'
    });
}

// Chart configuration defaults
const chartDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'top',
            labels: {
                boxWidth: 12,
                padding: 20,
                font: {
                    family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
                }
            }
        }
    }
};

// Weekly Revenue Chart
async function initRevenueChart() {
    try {
        const response = await fetch('admin_analytics.php?action=weekly_revenue');
        const data = await response.json();
        
        const ctx = document.getElementById('revenueChart').getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels.map(formatDate),
                datasets: [{
                    label: 'Daily Revenue',
                    data: data.values,
                    borderColor: '#2D6A4F',
                    backgroundColor: 'rgba(45, 106, 79, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                ...chartDefaults,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: value => formatCurrency(value)
                        }
                    }
                },
                plugins: {
                    ...chartDefaults.plugins,
                    tooltip: {
                        callbacks: {
                            label: context => formatCurrency(context.raw)
                        }
                    }
                }
            }
        });
    } catch (error) {
        console.error('Error loading revenue data:', error);
    }
}

// Popular Items Chart
async function initPopularItemsChart() {
    try {
        const response = await fetch('admin_analytics.php?action=top_items');
        const data = await response.json();
        
        const ctx = document.getElementById('popularItemsChart').getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Orders',
                    data: data.values,
                    backgroundColor: '#FF8C42',
                    borderColor: '#FF7F32',
                    borderWidth: 1
                }]
            },
            options: {
                ...chartDefaults,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    } catch (error) {
        console.error('Error loading popular items data:', error);
    }
}

// Weekly Delivery Orders Chart
async function initDeliveryChart() {
    try {
        const response = await fetch('admin_analytics.php?action=weekly_deliveries');
        const data = await response.json();
        
        const ctx = document.getElementById('deliveryChart').getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels.map(formatDate),
                datasets: [{
                    label: 'Delivery Orders',
                    data: data.values,
                    backgroundColor: '#40916C',
                    borderColor: '#2D6A4F',
                    borderWidth: 1
                }]
            },
            options: {
                ...chartDefaults,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    } catch (error) {
        console.error('Error loading delivery data:', error);
    }
}

// Monthly Revenue Comparison Chart
async function initMonthlyComparisonChart() {
    try {
        const response = await fetch('admin_analytics.php?action=monthly_revenue');
        const data = await response.json();
        
        const ctx = document.getElementById('monthlyComparisonChart').getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Monthly Revenue',
                    data: data.values,
                    borderColor: '#FF8C42',
                    backgroundColor: 'rgba(255, 140, 66, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                ...chartDefaults,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: value => formatCurrency(value)
                        }
                    }
                },
                plugins: {
                    ...chartDefaults.plugins,
                    tooltip: {
                        callbacks: {
                            label: context => formatCurrency(context.raw)
                        }
                    }
                }
            }
        });
    } catch (error) {
        console.error('Error loading monthly comparison data:', error);
    }
}

// Initialize all charts when the page loads
document.addEventListener('DOMContentLoaded', () => {
    initRevenueChart();
    initPopularItemsChart();
    initDeliveryChart();
    initMonthlyComparisonChart();
});