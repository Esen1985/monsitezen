function closeAllLists() {
            var allLists = ['liste-12-18', 'liste-mois', 'liste-18-24', 'liste-mois-18-24'];
            allLists.forEach(function(id) {
                var el = document.getElementById(id);
                if(el) el.style.display = 'none';
            });
        }

        function clicTranche(e) {
            e.preventDefault(); e.stopPropagation();
            var target = document.getElementById('liste-12-18');
            var isVisible = (target.style.display === 'flex');
            closeAllLists(); 
            if(!isVisible) target.style.display = 'flex';
        }

        function toggleMois(e) {
            e.preventDefault(); e.stopPropagation();
            var target = document.getElementById('liste-mois');
            var isVisible = (target.style.display === 'block');
            closeAllLists(); 
            document.getElementById('liste-12-18').style.display = 'flex';
            if(!isVisible) target.style.display = 'block';
        }

        function clicTranche1824(e) {
            e.preventDefault(); e.stopPropagation();
            var target = document.getElementById('liste-18-24');
            var isVisible = (target.style.display === 'flex');
            closeAllLists();
            if(!isVisible) target.style.display = 'flex';
        }

        function toggleMois1824(e) {
            e.preventDefault(); e.stopPropagation();
            var target = document.getElementById('liste-mois-18-24');
            var isVisible = (target.style.display === 'block');
            closeAllLists();
            document.getElementById('liste-18-24').style.display = 'flex';
            if(!isVisible) target.style.display = 'block';
        }

        document.addEventListener('click', function() {
            closeAllLists();
        });