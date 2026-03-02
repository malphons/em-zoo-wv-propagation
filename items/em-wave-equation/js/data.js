/* ============================================================
   EM Wave Equation — Item Data
   1D wave propagation with adjustable mu and eps.
   Wave equation: nabla^2 E - mu*eps * d^2E/dt^2 = 0
   ============================================================ */
window.EMZoo = window.EMZoo || {};
window.EMZoo.itemData = {
    config: {
        width: 800,
        height: 500,
        xDomain: [0, 10],
        yDomain: [-2, 2],
        accentColor: '#3fb950',
        xLabel: 'z (m)',
        yLabel: 'E (V/m)',
        showAxes: true,
        showGrid: true
    },

    /* Medium parameters (relative, normalized) */
    mu_r: 1.0,
    eps_r: 1.0,

    /* Wave parameters */
    omega: 2 * Math.PI,   /* angular frequency */
    amplitude: 1.0,

    /* Derived: phase velocity v = 1/sqrt(mu*eps) */
    phaseVelocity: function () {
        return 1.0 / Math.sqrt(this.mu_r * this.eps_r);
    },

    /* Derived: wavenumber k = omega / v */
    wavenumber: function () {
        return this.omega / this.phaseVelocity();
    },

    /* Derived: wavelength */
    wavelength: function () {
        return 2 * Math.PI / this.wavenumber();
    },

    /* Generate 1D wave snapshot at time t */
    waveSnapshot: function (t) {
        var k = this.wavenumber();
        var A = this.amplitude;
        var w = this.omega;
        var points = [];
        var nPoints = 200;
        var zMax = 10;
        for (var i = 0; i < nPoints; i++) {
            var z = (i / nPoints) * zMax;
            var E = A * Math.sin(w * t - k * z);
            points.push({ x: z, y: E });
        }
        return points;
    },

    /* Generate wave data for drawWave */
    waveParams: function (t) {
        return {
            amplitude: this.amplitude,
            frequency: this.omega / (2 * Math.PI),
            wavelength: this.wavelength(),
            phase: -this.omega * (t || 0),
            xStart: 0,
            xEnd: 10
        };
    }
};
