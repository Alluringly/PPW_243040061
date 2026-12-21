package tugas;

import javax.swing.*;
import java.awt.*;
import java.awt.event.*;
import java.util.regex.Pattern;

public class FormPendaftaranApp extends JFrame {
    // CardLayout untuk Navigasi Halaman
    private CardLayout cardLayout;
    private JPanel mainPanel;

    // Komponen Formulir (Input)
    private JTextField txtNama;
    private JTextField txtEmail;
    private JTextField txtUmur;
    private JTextField txtTelp;
    private JRadioButton rbMale;
    private JRadioButton rbFemale;
    private ButtonGroup bgGender;
    private JComboBox<String> cbSesi;
    private JCheckBox chkSertifikat;
    private JCheckBox chkKonsumsi;
    private JTextArea txtCatatan;

    // Komponen Ringkasan (Output Display)
    private JTextArea txtRingkasan;

    // Flag Penanda Perubahan Data yang Belum Disimpan
    private boolean isDataChanged = false;

    public FormPendaftaranApp() {
        setTitle("Aplikasi Pendaftaran Kegiatan");
        setSize(600, 700);
        setDefaultCloseOperation(JFrame.DO_NOTHING_ON_CLOSE); // Ditangani oleh WindowListener khusus
        setLocationRelativeTo(null);

        // Menangani Event Penutupan Jendela (Konfirmasi Keluar)
        addWindowListener(new WindowAdapter() {
            @Override
            public void windowClosing(WindowEvent e) {
                konfirmasiKeluar();
            }
        });

        // Inisialisasi CardLayout
        cardLayout = new CardLayout();
        mainPanel = new JPanel(cardLayout);

        // Menambahkan Halaman-Halaman (Card)
        mainPanel.add(buatPanelFormulir(), "FORMULIR");
        mainPanel.add(buatPanelRingkasan(), "RINGKASAN");
        mainPanel.add(buatPanelBantuan(), "BANTUAN");

        add(mainPanel);

        // Menampilkan Halaman Formulir Pertama Kali
        cardLayout.show(mainPanel, "FORMULIR");
    }

    // --- HALAMAN 1: FORMULIR ---
    private JPanel buatPanelFormulir() {
        JPanel panel = new JPanel(new BorderLayout(10, 10));

        // Header + Tombol Bantuan
        JPanel panelHeader = new JPanel(new BorderLayout());
        JLabel lblTitle = new JLabel("FORMULIR PENDAFTARAN KEGIATAN", JLabel.CENTER);
        lblTitle.setFont(new Font("Arial", Font.BOLD, 16));
        lblTitle.setBorder(BorderFactory.createEmptyBorder(10, 10, 10, 10));
        panelHeader.add(lblTitle, BorderLayout.CENTER);

        JButton btnBantuan = new JButton("Bantuan (?)");
        btnBantuan.addActionListener(e -> cardLayout.show(mainPanel, "BANTUAN"));
        panelHeader.add(btnBantuan, BorderLayout.EAST);
        panel.add(panelHeader, BorderLayout.NORTH);

        // Panel Konten Isian
        JPanel panelContent = new JPanel();
        panelContent.setLayout(new BoxLayout(panelContent, BoxLayout.Y_AXIS));
        panelContent.setBorder(BorderFactory.createEmptyBorder(10, 10, 10, 10));

        // 1. Identitas Peserta
        JPanel panelIdentitas = new JPanel(new GridLayout(5, 2, 5, 10));
        panelIdentitas.setBorder(BorderFactory.createTitledBorder("Identitas Peserta"));

        panelIdentitas.add(new JLabel("Nama Lengkap (*):"));
        txtNama = new JTextField();
        panelIdentitas.add(txtNama);

        panelIdentitas.add(new JLabel("Email (*):"));
        txtEmail = new JTextField();
        panelIdentitas.add(txtEmail);

        panelIdentitas.add(new JLabel("Umur (15-100) (*):"));
        txtUmur = new JTextField();
        panelIdentitas.add(txtUmur);

        panelIdentitas.add(new JLabel("Jenis Kelamin:"));
        JPanel panelGender = new JPanel(new FlowLayout(FlowLayout.LEFT, 0, 0));
        rbMale = new JRadioButton("Laki-laki", true);
        rbFemale = new JRadioButton("Perempuan");
        bgGender = new ButtonGroup();
        bgGender.add(rbMale);
        bgGender.add(rbFemale);
        panelGender.add(rbMale);
        panelGender.add(rbFemale);
        panelIdentitas.add(panelGender);

        panelIdentitas.add(new JLabel("Nomor Telepon:"));
        txtTelp = new JTextField();
        panelIdentitas.add(txtTelp);

        panelContent.add(panelIdentitas);
        panelContent.add(Box.createRigidArea(new Dimension(0, 10)));

        // 2. Pilihan Kegiatan & Fasilitas
        JPanel panelKegiatan = new JPanel(new GridLayout(2, 1, 5, 5));
        panelKegiatan.setBorder(BorderFactory.createTitledBorder("Pilihan Kegiatan & Fasilitas"));

        JPanel panelSesi = new JPanel(new FlowLayout(FlowLayout.LEFT, 5, 0));
        panelSesi.add(new JLabel("Pilih Sesi (*):"));
        String[] sesiOptions = { "-- Pilih Sesi Kegiatan --", "Sesi 1: Workshop UI/UX", "Sesi 2: Backend Development",
                "Sesi 3: Cloud Computing" };
        cbSesi = new JComboBox<>(sesiOptions);
        panelSesi.add(cbSesi);
        panelKegiatan.add(panelSesi);

        JPanel panelFasilitas = new JPanel(new FlowLayout(FlowLayout.LEFT, 5, 0));
        panelFasilitas.add(new JLabel("Fasilitas: "));
        chkSertifikat = new JCheckBox("Sertifikat");
        chkKonsumsi = new JCheckBox("Konsumsi");
        panelFasilitas.add(chkSertifikat);
        panelFasilitas.add(chkKonsumsi);
        panelKegiatan.add(panelFasilitas);

        panelContent.add(panelKegiatan);
        panelContent.add(Box.createRigidArea(new Dimension(0, 10)));

        // 3. Catatan / Alasan
        JPanel panelCatatan = new JPanel(new BorderLayout(5, 5));
        panelCatatan.setBorder(BorderFactory.createTitledBorder("Catatan / Alasan Mengikuti"));
        txtCatatan = new JTextArea(3, 20);
        JScrollPane scrollCatatan = new JScrollPane(txtCatatan);
        panelCatatan.add(scrollCatatan, BorderLayout.CENTER);

        panelContent.add(panelCatatan);

        // Penanda Perubahan Data (Change Listener / Document Listener)
        KeyAdapter changeAdapter = new KeyAdapter() {
            @Override
            public void keyTyped(KeyEvent e) {
                isDataChanged = true;
            }
        };
        txtNama.addKeyListener(changeAdapter);
        txtEmail.addKeyListener(changeAdapter);
        txtUmur.addKeyListener(changeAdapter);
        txtTelp.addKeyListener(changeAdapter);
        txtCatatan.addKeyListener(changeAdapter);

        JScrollPane mainScroll = new JScrollPane(panelContent);
        panel.add(mainScroll, BorderLayout.CENTER);

        // Panel Tombol Aksi Formulir
        JPanel panelButton = new JPanel(new FlowLayout(FlowLayout.RIGHT, 10, 10));
        JButton btnReset = new JButton("Reset");
        JButton btnSimpan = new JButton("Simpan / Tampilkan Ringkasan");
        JButton btnKeluar = new JButton("Keluar");

        // Listener Tombol
        btnSimpan.addActionListener(e -> prosesSimpanDanTampilkan());
        btnReset.addActionListener(e -> prosesResetForm());

        // PERBAIKAN: Hubungkan tombol Keluar dengan method konfirmasiKeluar()

        btnKeluar.addActionListener(e -> konfirmasiKeluar());
        panelButton.add(btnReset);
        panelButton.add(btnSimpan);
        panelButton.add(btnKeluar);
        panel.add(panelButton, BorderLayout.SOUTH);

        return panel;
    }

    private void konfirmasiKeluar() {
        // Dialog konfirmasi selalu muncul untuk menguji opsi pembatalan (Yes/No)
        String pesan = isDataChanged 
            ? "Ada perubahan pada formulir yang belum disimpan. Yakin ingin keluar?" 
            : "Apakah Anda yakin ingin keluar dari aplikasi?";

        int opsi = JOptionPane.showConfirmDialog(
            this,
            pesan,
            "Konfirmasi Keluar",
            JOptionPane.YES_NO_OPTION,
            JOptionPane.WARNING_MESSAGE
        );

        // Jika pengguna memilih YES (0), aplikasi ditutup. 
        // Jika NO (1), dialog tertutup dan pengguna tetap berada di aplikasi (pembatalan berhasil).
        if (opsi == JOptionPane.YES_OPTION) {
            System.exit(0);
        }
    }

    // --- HALAMAN 2: RINGKASAN ---
    private JPanel buatPanelRingkasan() {
        JPanel panel = new JPanel(new BorderLayout(10, 10));
        panel.setBorder(BorderFactory.createEmptyBorder(10, 10, 10, 10));

        JLabel lblTitle = new JLabel("RINGKASAN DATA PENDAFTARAN", JLabel.CENTER);
        lblTitle.setFont(new Font("Arial", Font.BOLD, 16));
        panel.add(lblTitle, BorderLayout.NORTH);

        txtRingkasan = new JTextArea();
        txtRingkasan.setEditable(false);
        txtRingkasan.setFont(new Font("Monospaced", Font.PLAIN, 12));
        panel.add(new JScrollPane(txtRingkasan), BorderLayout.CENTER);

        JPanel panelButton = new JPanel(new FlowLayout(FlowLayout.LEFT, 10, 10));
        JButton btnKembali = new JButton("<- Kembali ke Formulir");
        btnKembali.addActionListener(e -> cardLayout.show(mainPanel, "FORMULIR"));
        panelButton.add(btnKembali);

        panel.add(panelButton, BorderLayout.SOUTH);
        return panel;
    }

    // --- HALAMAN 3: BANTUAN ---
    private JPanel buatPanelBantuan() {
        JPanel panel = new JPanel(new BorderLayout(10, 10));
        panel.setBorder(BorderFactory.createEmptyBorder(10, 10, 10, 10));

        JLabel lblTitle = new JLabel("PANDUAN & BANTUAN", JLabel.CENTER);
        lblTitle.setFont(new Font("Arial", Font.BOLD, 16));
        panel.add(lblTitle, BorderLayout.NORTH);

        JTextArea txtBantuan = new JTextArea();
        txtBantuan.setEditable(false);
        txtBantuan.setText(
                "PANDUAN PENGISIAN FORMULIR PENDAFTARAN:\n\n" +
                        "1. Nama Lengkap wajib diisi (tidak boleh kosong).\n" +
                        "2. Email harus berformat valid (contoh: nama@domain.com).\n" +
                        "3. Umur berupa angka bulat dalam rentang 15 hingga 100 tahun.\n" +
                        "4. Pilih salah satu Sesi Kegiatan yang wajib diikuti.\n" +
                        "5. Tekan tombol 'Simpan / Tampilkan Ringkasan' untuk memvalidasi dan melihat hasil data.\n" +
                        "6. Tekan tombol 'Reset' jika ingin mengosongkan formulir setelah konfirmasi.\n" +
                        "7. Data Anda di formulir akan tetap tersimpan saat Anda menavigasi antar halaman.");
        panel.add(new JScrollPane(txtBantuan), BorderLayout.CENTER);

        JPanel panelButton = new JPanel(new FlowLayout(FlowLayout.LEFT, 10, 10));
        JButton btnKembali = new JButton("<- Kembali ke Formulir");
        btnKembali.addActionListener(e -> cardLayout.show(mainPanel, "FORMULIR"));
        panelButton.add(btnKembali);

        panel.add(panelButton, BorderLayout.SOUTH);
        return panel;
    }

    // --- LOGIKA VALIDASI DAN EVENT HANDLING ---
    private void prosesSimpanDanTampilkan() {
        String nama = txtNama.getText().trim();
        String email = txtEmail.getText().trim();
        String umurStr = txtUmur.getText().trim();

        // 1. Validasi Nama (Wajib Diisi)
        if (nama.isEmpty()) {
            tampilkanPesanError("Nama Lengkap wajib diisi!", txtNama);
            return;
        }

        // 2. Validasi Email (Format Valid)
        String emailRegex = "^[A-Za-z0-9+_.-]+@(.+)$";
        if (email.isEmpty() || !Pattern.matches(emailRegex, email)) {
            tampilkanPesanError("Format Email tidak valid! (Contoh: user@domain.com)", txtEmail);
            return;
        }

        // 3. Validasi Umur (Angka dan Rentang 15 - 100)
        int umur = 0;
        try {
            umur = Integer.parseInt(umurStr);
            if (umur < 15 || umur > 100) {
                tampilkanPesanError("Umur harus berada dalam rentang 15 hingga 100 tahun!", txtUmur);
                return;
            }
        } catch (NumberFormatException e) {
            tampilkanPesanError("Umur harus berupa angka bulat valid!", txtUmur);
            return;
        }

        // 4. Validasi Pilihan Kegiatan (Sesi Wajib Dipilih)
        if (cbSesi.getSelectedIndex() == 0) {
            tampilkanPesanError("Silakan pilih Sesi Kegiatan yang akan diikuti!", cbSesi);
            return;
        }

        // --- PENYUSUNAN DATA RINGKASAN JIKA VALIDASI BERHASIL ---
        StringBuilder sb = new StringBuilder();
        sb.append("=================================================\n");
        sb.append("         RINGKASAN DATA PENDAFTARAN             \n");
        sb.append("=================================================\n\n");
        sb.append("Nama Lengkap   : ").append(nama).append("\n");
        sb.append("Email          : ").append(email).append("\n");
        sb.append("Umur           : ").append(umur).append(" tahun\n");
        sb.append("Jenis Kelamin  : ").append(rbMale.isSelected() ? "Laki-laki" : "Perempuan").append("\n");
        sb.append("Nomor Telepon  : ").append(txtTelp.getText().trim().isEmpty() ? "-" : txtTelp.getText().trim())
                .append("\n");
        sb.append("Sesi Kegiatan  : ").append(cbSesi.getSelectedItem()).append("\n");
        sb.append("Fasilitas      : ");

        boolean adaFasilitas = false;
        if (chkSertifikat.isSelected()) {
            sb.append("Sertifikat ");
            adaFasilitas = true;
        }
        if (chkKonsumsi.isSelected()) {
            sb.append("Konsumsi ");
            adaFasilitas = true;
        }
        if (!adaFasilitas)
            sb.append("-");

        sb.append("\nCatatan        : ")
                .append(txtCatatan.getText().trim().isEmpty() ? "-" : txtCatatan.getText().trim()).append("\n");
        sb.append("\n=================================================\n");

        txtRingkasan.setText(sb.toString());
        isDataChanged = false; // Reset flag karena data sudah disimpan

        // Pindah Halaman ke Ringkasan
        cardLayout.show(mainPanel, "RINGKASAN");
    }

    private void tampilkanPesanError(String pesan, JComponent focusTarget) {
        JOptionPane.showMessageDialog(this, pesan, "Kesalahan Input", JOptionPane.ERROR_MESSAGE);
        focusTarget.requestFocusInWindow();
    }

    private void prosesResetForm() {
        int opsi = JOptionPane.showConfirmDialog(
                this,
                "Apakah Anda yakin ingin mengosongkan seluruh formulir?",
                "Konfirmasi Reset",
                JOptionPane.YES_NO_OPTION);

        if (opsi == JOptionPane.YES_OPTION) {
            txtNama.setText("");
            txtEmail.setText("");
            txtUmur.setText("");
            txtTelp.setText("");
            rbMale.setSelected(true);
            cbSesi.setSelectedIndex(0);
            chkSertifikat.setSelected(false);
            chkKonsumsi.setSelected(false);
            txtCatatan.setText("");
            isDataChanged = false;
            txtNama.requestFocusInWindow();
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            new FormPendaftaranApp().setVisible(true);
        });
    }
}