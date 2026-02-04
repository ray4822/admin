if (sessionStorage.getItem('isAdmin') !== 'true') window.location.href = "login.html";

document.getElementById('product-form').onsubmit = async (e) => {
    e.preventDefault();
    await db.collection("products").add({
        name: document.getElementById('name').value,
        price: document.getElementById('price').value,
        image: document.getElementById('image-url').value,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    });
    alert("Produit ajouté! ✅");
    e.target.reset();
};

function syncData() {
    db.collection("orders").orderBy("date", "desc").onSnapshot(snap => {
        document.getElementById('admin-orders-list').innerHTML = snap.docs.map(doc => {
            const o = doc.data();
            return `<div class="order-card" style="border-left:5px solid orange; padding:10px; margin-bottom:10px; background:#f9f9f9;">
                <b>👤 Client:</b> ${o.client} <br>
                <b>📞 Tel:</b> ${o.tel} <br>
                <b>📦 Produits:</b> <span style="color:#e67e22">${o.items}</span> <br>
                <b>💰 Total:</b> ${o.total} DT <br>
                <button onclick="deleteDoc('orders', '${doc.id}')" style="background:green; color:white; border:none; padding:5px; margin-top:5px; cursor:pointer;">Terminé</button>
            </div>`;
        }).join('');
    });

    db.collection("products").orderBy("timestamp", "desc").onSnapshot(snap => {
        document.getElementById('admin-product-list').innerHTML = snap.docs.map(doc => `
            <div style="display:flex; justify-content:space-between; padding:5px; border-bottom:1px solid #eee;">
                <span>${doc.data().name}</span>
                <button onclick="deleteDoc('products', '${doc.id}')">❌</button>
            </div>`).join('');
    });
}

window.deleteDoc = (coll, id) => { if(confirm("Supprimer?")) db.collection(coll).doc(id).delete(); }
syncData();