let reports = [];

// Dark Mode
$("#darkToggle").click(() => {
  $("body").toggleClass("dark");
  localStorage.setItem("mode", $("body").hasClass("dark") ? "dark" : "light");
});
if (localStorage.getItem("mode") === "dark") $("body").addClass("dark");

// Form Submit
$("#lostForm").submit(function(e){
  e.preventDefault();

  reports.push({
    name: $("#name").val(),
    area: $("#area").val(),
    status: "قيد البحث"
  });

  $("#status").text("تم إرسال البلاغ بنجاح");
  this.reset();
  renderTable();
});

// Render Table
function renderTable(){
  $("#reportTable").html("");
  reports.forEach((r,i) => {
    $("#reportTable").append(`
      <tr>
        <td>${r.name}</td>
        <td>${r.area}</td>
        <td>${r.status}</td>
        <td>
          <button class="btn btn-info btn-sm" onclick="openModal(${i})">
            عرض
          </button>
        </td>
      </tr>
    `);
  });
}

// Modal
function openModal(i){
  $("#modalBody").html(`
    <p><b>الاسم:</b> ${reports[i].name}</p>
    <p><b>المكان:</b> ${reports[i].area}</p>
    <p><b>الحالة:</b> ${reports[i].status}</p>
  `);
  $("#detailsModal").modal("show");
}

// Search Filter
$("#search").on("keyup", function(){
  let value = $(this).val().toLowerCase();
  $("#reportTable tr").filter(function(){
    $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
  });
});