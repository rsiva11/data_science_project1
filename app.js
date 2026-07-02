// ==========================================================================
// CLINICAL COHORT DATASET (100 Patient Records matching CSV)
// ==========================================================================
const patientDataset = [
    { id: "PT1000", age: 45, gender: "Male", bmi: 28.4, glucose: 115.2, cholesterol: 210.5, sbp: 135.2, dbp: 88.4, hr: 72.5, smoking: 0, alcohol: 1, activity: 120, diet: 6, family: 0, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1001", age: 62, gender: "Female", bmi: 31.2, glucose: 165.4, cholesterol: 245.1, sbp: 142.6, dbp: 90.2, hr: 78.1, smoking: 1, alcohol: 0, activity: 45, diet: 4, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1002", age: 28, gender: "Male", bmi: 22.1, glucose: 88.4, cholesterol: 175.2, sbp: 112.5, dbp: 70.1, hr: 65.2, smoking: 0, alcohol: 0, activity: 180, diet: 8, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1003", age: 55, gender: "Female", bmi: 26.8, glucose: 98.1, cholesterol: 195.4, sbp: 128.4, dbp: 80.5, hr: 70.2, smoking: 0, alcohol: 1, activity: 150, diet: 7, family: 1, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1004", age: 71, gender: "Male", bmi: 34.5, glucose: 210.8, cholesterol: 280.2, sbp: 158.4, dbp: 98.6, hr: 82.4, smoking: 1, alcohol: 1, activity: 30, diet: 3, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1005", age: 35, gender: "Female", bmi: 24.2, glucose: 92.5, cholesterol: 185.1, sbp: 118.2, dbp: 74.5, hr: 68.4, smoking: 0, alcohol: 0, activity: 200, diet: 9, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1006", age: 50, gender: "Male", bmi: 29.8, glucose: 140.2, cholesterol: 225.4, sbp: 136.8, dbp: 86.2, hr: 74.1, smoking: 0, alcohol: 1, activity: 90, diet: 5, family: 1, diabetes: 1, hypertension: 1, heartDisease: 0 },
    { id: "PT1007", age: 68, gender: "Female", bmi: 27.5, glucose: 110.4, cholesterol: 215.8, sbp: 138.5, dbp: 85.4, hr: 71.5, smoking: 0, alcohol: 0, activity: 100, diet: 6, family: 0, diabetes: 0, hypertension: 1, heartDisease: 1 },
    { id: "PT1008", age: 23, gender: "Male", bmi: 19.8, glucose: 85.2, cholesterol: 160.4, sbp: 108.4, dbp: 68.2, hr: 62.1, smoking: 1, alcohol: 1, activity: 240, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1009", age: 58, gender: "Female", bmi: 33.1, glucose: 185.6, cholesterol: 260.1, sbp: 148.2, dbp: 92.4, hr: 80.6, smoking: 0, alcohol: 0, activity: 60, diet: 4, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1010", age: 48, gender: "Male", bmi: 25.6, glucose: 96.4, cholesterol: 198.5, sbp: 124.5, dbp: 78.2, hr: 71.2, smoking: 0, alcohol: 1, activity: 140, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1011", age: 60, gender: "Female", bmi: 28.9, glucose: 130.5, cholesterol: 230.4, sbp: 134.6, dbp: 84.1, hr: 75.4, smoking: 0, alcohol: 0, activity: 110, diet: 6, family: 1, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1012", age: 32, gender: "Male", bmi: 23.5, glucose: 90.1, cholesterol: 180.2, sbp: 116.4, dbp: 72.5, hr: 66.8, smoking: 1, alcohol: 0, activity: 160, diet: 8, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1013", age: 67, gender: "Male", bmi: 30.4, glucose: 155.8, cholesterol: 240.5, sbp: 145.2, dbp: 91.2, hr: 76.5, smoking: 1, alcohol: 1, activity: 50, diet: 5, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1014", age: 42, gender: "Female", bmi: 27.1, glucose: 102.4, cholesterol: 205.1, sbp: 126.8, dbp: 81.4, hr: 69.5, smoking: 0, alcohol: 0, activity: 130, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1015", age: 53, gender: "Male", bmi: 32.4, glucose: 170.2, cholesterol: 255.4, sbp: 140.5, dbp: 88.6, hr: 79.2, smoking: 0, alcohol: 1, activity: 80, diet: 4, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1016", age: 29, gender: "Female", bmi: 21.8, glucose: 87.6, cholesterol: 168.4, sbp: 110.2, dbp: 70.5, hr: 64.1, smoking: 0, alcohol: 0, activity: 210, diet: 9, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1017", age: 64, gender: "Male", bmi: 26.2, glucose: 105.1, cholesterol: 212.5, sbp: 132.4, dbp: 82.6, hr: 72.4, smoking: 0, alcohol: 0, activity: 120, diet: 6, family: 0, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1018", age: 38, gender: "Female", bmi: 25.1, glucose: 94.2, cholesterol: 190.8, sbp: 120.5, dbp: 76.4, hr: 67.8, smoking: 1, alcohol: 1, activity: 150, diet: 8, family: 1, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1019", age: 75, gender: "Male", bmi: 35.8, glucose: 225.4, cholesterol: 295.6, sbp: 165.4, dbp: 102.5, hr: 85.1, smoking: 1, alcohol: 0, activity: 20, diet: 3, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1020", age: 44, gender: "Female", bmi: 28.6, glucose: 120.5, cholesterol: 218.4, sbp: 136.2, dbp: 85.4, hr: 73.5, smoking: 0, alcohol: 1, activity: 110, diet: 6, family: 0, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1021", age: 57, gender: "Male", bmi: 30.1, glucose: 148.2, cholesterol: 235.1, sbp: 139.8, dbp: 87.6, hr: 76.2, smoking: 0, alcohol: 0, activity: 90, diet: 5, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1022", age: 26, gender: "Female", bmi: 20.5, glucose: 86.1, cholesterol: 162.5, sbp: 106.8, dbp: 66.4, hr: 63.2, smoking: 0, alcohol: 0, activity: 220, diet: 9, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1023", age: 61, gender: "Male", bmi: 29.2, glucose: 138.4, cholesterol: 228.6, sbp: 137.5, dbp: 86.1, hr: 73.8, smoking: 1, alcohol: 0, activity: 75, diet: 5, family: 0, diabetes: 0, hypertension: 1, heartDisease: 1 },
    { id: "PT1024", age: 49, gender: "Female", bmi: 27.8, glucose: 112.5, cholesterol: 208.4, sbp: 129.4, dbp: 82.1, hr: 70.4, smoking: 0, alcohol: 0, activity: 125, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1025", age: 66, gender: "Male", bmi: 31.6, glucose: 160.8, cholesterol: 250.2, sbp: 144.6, dbp: 90.5, hr: 77.5, smoking: 1, alcohol: 1, activity: 40, diet: 4, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1026", age: 34, gender: "Female", bmi: 23.8, glucose: 91.4, cholesterol: 182.6, sbp: 115.4, dbp: 72.1, hr: 67.1, smoking: 0, alcohol: 1, activity: 170, diet: 8, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1027", age: 52, gender: "Male", bmi: 28.1, glucose: 125.6, cholesterol: 220.8, sbp: 133.2, dbp: 83.8, hr: 74.2, smoking: 0, alcohol: 0, activity: 105, diet: 6, family: 1, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1028", age: 73, gender: "Female", bmi: 33.5, glucose: 195.2, cholesterol: 275.4, sbp: 154.8, dbp: 96.2, hr: 81.4, smoking: 0, alcohol: 0, activity: 45, diet: 4, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1029", age: 40, gender: "Male", bmi: 26.4, glucose: 100.2, cholesterol: 202.5, sbp: 125.4, dbp: 79.5, hr: 71.1, smoking: 1, alcohol: 1, activity: 135, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1030", age: 59, gender: "Female", bmi: 29.5, glucose: 135.4, cholesterol: 232.1, sbp: 136.5, dbp: 85.2, hr: 74.8, smoking: 0, alcohol: 0, activity: 100, diet: 5, family: 1, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1031", age: 31, gender: "Male", bmi: 22.8, glucose: 89.5, cholesterol: 178.4, sbp: 114.2, dbp: 71.5, hr: 65.8, smoking: 0, alcohol: 0, activity: 190, diet: 9, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1032", age: 65, gender: "Female", bmi: 30.8, glucose: 152.1, cholesterol: 242.8, sbp: 142.4, dbp: 89.6, hr: 76.2, smoking: 1, alcohol: 0, activity: 60, diet: 5, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1033", age: 46, gender: "Male", bmi: 28.2, glucose: 118.5, cholesterol: 214.2, sbp: 134.8, dbp: 84.5, hr: 72.9, smoking: 0, alcohol: 1, activity: 115, diet: 6, family: 0, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1034", age: 54, gender: "Female", bmi: 27.2, glucose: 106.2, cholesterol: 206.5, sbp: 128.2, dbp: 80.4, hr: 69.8, smoking: 0, alcohol: 0, activity: 140, diet: 7, family: 1, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1035", age: 78, gender: "Male", bmi: 36.2, glucose: 230.5, cholesterol: 302.4, sbp: 168.5, dbp: 104.2, hr: 86.5, smoking: 1, alcohol: 1, activity: 15, diet: 2, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1036", age: 41, gender: "Female", bmi: 25.8, glucose: 97.6, cholesterol: 196.4, sbp: 122.8, dbp: 77.5, hr: 70.2, smoking: 0, alcohol: 1, activity: 130, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1037", age: 63, gender: "Male", bmi: 31.4, glucose: 162.8, cholesterol: 248.5, sbp: 143.6, dbp: 90.4, hr: 78.5, smoking: 0, alcohol: 0, activity: 80, diet: 5, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1038", age: 27, gender: "Female", bmi: 21.2, glucose: 87.2, cholesterol: 166.5, sbp: 108.5, dbp: 68.1, hr: 64.5, smoking: 0, alcohol: 0, activity: 200, diet: 9, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1039", age: 56, gender: "Male", bmi: 29.0, glucose: 132.4, cholesterol: 228.1, sbp: 135.8, dbp: 85.1, hr: 73.4, smoking: 1, alcohol: 0, activity: 95, diet: 6, family: 0, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1040", age: 47, gender: "Female", bmi: 27.5, glucose: 110.5, cholesterol: 210.2, sbp: 131.2, dbp: 82.4, hr: 71.5, smoking: 0, alcohol: 0, activity: 120, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1041", age: 69, gender: "Male", bmi: 32.1, glucose: 175.4, cholesterol: 262.8, sbp: 150.4, dbp: 93.5, hr: 80.1, smoking: 1, alcohol: 1, activity: 50, diet: 4, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1042", age: 33, gender: "Female", bmi: 24.0, glucose: 92.8, cholesterol: 184.6, sbp: 117.5, dbp: 73.8, hr: 68.2, smoking: 0, alcohol: 1, activity: 165, diet: 8, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1043", age: 51, gender: "Male", bmi: 28.5, glucose: 122.4, cholesterol: 218.2, sbp: 132.6, dbp: 83.1, hr: 72.6, smoking: 0, alcohol: 0, activity: 110, diet: 6, family: 1, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1044", age: 72, gender: "Female", bmi: 34.2, glucose: 205.8, cholesterol: 282.5, sbp: 160.2, dbp: 99.4, hr: 83.4, smoking: 0, alcohol: 0, activity: 35, diet: 3, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1045", age: 39, gender: "Male", bmi: 26.1, glucose: 98.6, cholesterol: 200.4, sbp: 124.2, dbp: 78.5, hr: 70.5, smoking: 1, alcohol: 1, activity: 145, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1046", age: 62, gender: "Female", bmi: 29.9, glucose: 142.5, cholesterol: 236.8, sbp: 138.6, dbp: 86.5, hr: 75.9, smoking: 0, alcohol: 0, activity: 90, diet: 5, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1047", age: 24, gender: "Male", bmi: 20.2, glucose: 85.8, cholesterol: 162.4, sbp: 110.2, dbp: 69.1, hr: 62.8, smoking: 0, alcohol: 0, activity: 230, diet: 9, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1048", age: 55, gender: "Female", bmi: 27.0, glucose: 104.2, cholesterol: 202.1, sbp: 127.4, dbp: 80.1, hr: 69.5, smoking: 0, alcohol: 1, activity: 135, diet: 7, family: 1, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1049", age: 76, gender: "Male", bmi: 36.5, glucose: 235.2, cholesterol: 308.5, sbp: 172.4, dbp: 106.5, hr: 88.2, smoking: 1, alcohol: 1, activity: 10, diet: 2, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1050", age: 43, gender: "Female", bmi: 28.2, glucose: 115.4, cholesterol: 215.1, sbp: 133.5, dbp: 83.4, hr: 72.4, smoking: 0, alcohol: 1, activity: 120, diet: 6, family: 0, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1051", age: 58, gender: "Male", bmi: 30.5, glucose: 150.5, cholesterol: 238.4, sbp: 141.2, dbp: 88.4, hr: 77.1, smoking: 0, alcohol: 0, activity: 85, diet: 5, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1052", age: 25, gender: "Female", bmi: 20.8, glucose: 86.5, cholesterol: 164.2, sbp: 108.2, dbp: 67.4, hr: 63.5, smoking: 0, alcohol: 0, activity: 215, diet: 9, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1053", age: 60, gender: "Male", bmi: 29.5, glucose: 136.2, cholesterol: 226.5, sbp: 136.4, dbp: 85.5, hr: 74.2, smoking: 1, alcohol: 0, activity: 80, diet: 5, family: 0, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1054", age: 48, gender: "Female", bmi: 27.4, glucose: 110.1, cholesterol: 206.2, sbp: 128.5, dbp: 80.8, hr: 70.1, smoking: 0, alcohol: 0, activity: 130, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1055", age: 67, gender: "Male", bmi: 31.8, glucose: 164.5, cholesterol: 254.2, sbp: 146.2, dbp: 91.5, hr: 78.2, smoking: 1, alcohol: 1, activity: 45, diet: 4, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1056", age: 35, gender: "Female", bmi: 23.5, glucose: 90.8, cholesterol: 180.5, sbp: 116.2, dbp: 72.4, hr: 67.5, smoking: 0, alcohol: 1, activity: 175, diet: 8, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1057", age: 53, gender: "Male", bmi: 28.4, glucose: 128.2, cholesterol: 224.5, sbp: 134.5, dbp: 84.2, hr: 73.9, smoking: 0, alcohol: 0, activity: 100, diet: 6, family: 1, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1058", age: 74, gender: "Female", bmi: 33.8, glucose: 198.5, cholesterol: 278.4, sbp: 156.2, dbp: 97.4, hr: 82.5, smoking: 0, alcohol: 0, activity: 40, diet: 4, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1059", age: 38, gender: "Male", bmi: 25.8, glucose: 97.2, cholesterol: 196.5, sbp: 121.5, dbp: 76.5, hr: 69.5, smoking: 1, alcohol: 1, activity: 150, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1060", age: 57, gender: "Female", bmi: 29.2, glucose: 132.8, cholesterol: 229.4, sbp: 135.2, dbp: 84.5, hr: 74.1, smoking: 0, alcohol: 0, activity: 105, diet: 5, family: 1, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1061", age: 30, gender: "Male", bmi: 22.4, glucose: 88.8, cholesterol: 174.5, sbp: 112.5, dbp: 70.5, hr: 65.2, smoking: 0, alcohol: 0, activity: 195, diet: 9, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1062", age: 64, gender: "Female", bmi: 30.4, glucose: 148.5, cholesterol: 238.2, sbp: 140.5, dbp: 88.1, hr: 75.4, smoking: 1, alcohol: 0, activity: 65, diet: 5, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1063", age: 45, gender: "Male", bmi: 27.8, glucose: 116.2, cholesterol: 210.4, sbp: 132.4, dbp: 83.2, hr: 72.1, smoking: 0, alcohol: 1, activity: 120, diet: 6, family: 0, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1064", age: 52, gender: "Female", bmi: 26.8, glucose: 104.5, cholesterol: 202.8, sbp: 126.5, dbp: 79.4, hr: 68.9, smoking: 0, alcohol: 0, activity: 145, diet: 7, family: 1, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1065", age: 79, gender: "Male", bmi: 36.8, glucose: 234.5, cholesterol: 310.2, sbp: 170.5, dbp: 105.4, hr: 87.6, smoking: 1, alcohol: 1, activity: 12, diet: 2, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1066", age: 42, gender: "Female", bmi: 26.2, glucose: 98.5, cholesterol: 198.2, sbp: 123.5, dbp: 77.8, hr: 70.5, smoking: 0, alcohol: 1, activity: 125, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1067", age: 61, gender: "Male", bmi: 31.0, glucose: 158.4, cholesterol: 244.5, sbp: 142.2, dbp: 89.5, hr: 77.8, smoking: 0, alcohol: 0, activity: 85, diet: 5, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1068", age: 28, gender: "Female", bmi: 21.5, glucose: 87.8, cholesterol: 168.2, sbp: 109.2, dbp: 68.5, hr: 64.8, smoking: 0, alcohol: 0, activity: 205, diet: 9, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1069", age: 56, gender: "Male", bmi: 29.4, glucose: 134.5, cholesterol: 230.1, sbp: 136.5, dbp: 85.6, hr: 73.9, smoking: 1, alcohol: 0, activity: 90, diet: 6, family: 0, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1070", age: 46, gender: "Female", bmi: 27.2, glucose: 108.5, cholesterol: 208.2, sbp: 129.5, dbp: 81.4, hr: 70.9, smoking: 0, alcohol: 0, activity: 125, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1071", age: 68, gender: "Male", bmi: 32.5, glucose: 178.4, cholesterol: 266.5, sbp: 152.4, dbp: 94.5, hr: 81.2, smoking: 1, alcohol: 1, activity: 48, diet: 4, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1072", age: 32, gender: "Female", bmi: 23.8, glucose: 92.1, cholesterol: 182.4, sbp: 116.5, dbp: 73.1, hr: 67.9, smoking: 0, alcohol: 1, activity: 170, diet: 8, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1073", age: 50, gender: "Male", bmi: 28.2, glucose: 120.4, cholesterol: 215.5, sbp: 131.2, dbp: 82.4, hr: 72.1, smoking: 0, alcohol: 0, activity: 115, diet: 6, family: 1, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1074", age: 71, gender: "Female", bmi: 34.5, glucose: 208.5, cholesterol: 285.4, sbp: 162.4, dbp: 100.5, hr: 84.1, smoking: 0, alcohol: 0, activity: 30, diet: 3, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1075", age: 40, gender: "Male", bmi: 26.4, glucose: 100.5, cholesterol: 202.1, sbp: 124.5, dbp: 78.4, hr: 70.8, smoking: 1, alcohol: 1, activity: 140, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1076", age: 63, gender: "Female", bmi: 30.1, glucose: 144.5, cholesterol: 240.2, sbp: 139.8, dbp: 87.2, hr: 76.5, smoking: 0, alcohol: 0, activity: 85, diet: 5, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1077", age: 23, gender: "Male", bmi: 19.9, glucose: 85.4, cholesterol: 160.8, sbp: 108.5, dbp: 68.4, hr: 62.4, smoking: 0, alcohol: 0, activity: 235, diet: 9, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1078", age: 54, gender: "Female", bmi: 26.8, glucose: 102.5, cholesterol: 200.5, sbp: 126.4, dbp: 79.5, hr: 69.1, smoking: 0, alcohol: 1, activity: 140, diet: 7, family: 1, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1079", age: 75, gender: "Male", bmi: 36.1, glucose: 232.4, cholesterol: 305.2, sbp: 170.2, dbp: 105.1, hr: 87.4, smoking: 1, alcohol: 1, activity: 8, diet: 2, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1080", age: 44, gender: "Female", bmi: 28.5, glucose: 116.4, cholesterol: 216.2, sbp: 134.2, dbp: 83.8, hr: 72.9, smoking: 0, alcohol: 1, activity: 118, diet: 6, family: 0, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1081", age: 59, gender: "Male", bmi: 30.8, glucose: 152.4, cholesterol: 240.5, sbp: 142.4, dbp: 89.1, hr: 77.5, smoking: 0, alcohol: 0, activity: 82, diet: 5, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1082", age: 26, gender: "Female", bmi: 21.0, glucose: 86.8, cholesterol: 165.4, sbp: 108.5, dbp: 67.8, hr: 63.9, smoking: 0, alcohol: 0, activity: 210, diet: 9, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1083", age: 60, gender: "Male", bmi: 29.8, glucose: 138.2, cholesterol: 228.4, sbp: 137.2, dbp: 85.8, hr: 74.5, smoking: 1, alcohol: 0, activity: 78, diet: 5, family: 0, diabetes: 0, hypertension: 1, heartDisease: 1 },
    { id: "PT1084", age: 47, gender: "Female", bmi: 27.2, glucose: 108.2, cholesterol: 204.5, sbp: 127.4, dbp: 80.1, hr: 69.8, smoking: 0, alcohol: 0, activity: 132, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1085", age: 66, gender: "Male", bmi: 31.5, glucose: 162.4, cholesterol: 250.8, sbp: 145.4, dbp: 90.8, hr: 77.9, smoking: 1, alcohol: 1, activity: 42, diet: 4, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1086", age: 34, gender: "Female", bmi: 23.2, glucose: 89.8, cholesterol: 178.5, sbp: 115.2, dbp: 71.8, hr: 67.2, smoking: 0, alcohol: 1, activity: 178, diet: 8, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1087", age: 52, gender: "Male", bmi: 28.2, glucose: 126.4, cholesterol: 222.4, sbp: 133.8, dbp: 83.9, hr: 74.1, smoking: 0, alcohol: 0, activity: 102, diet: 6, family: 1, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1088", age: 73, gender: "Female", bmi: 33.9, glucose: 200.5, cholesterol: 280.4, sbp: 158.2, dbp: 98.2, hr: 82.9, smoking: 0, alcohol: 0, activity: 38, diet: 4, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1089", age: 39, gender: "Male", bmi: 25.9, glucose: 97.8, cholesterol: 198.2, sbp: 122.4, dbp: 76.8, hr: 69.9, smoking: 1, alcohol: 1, activity: 148, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1090", age: 58, gender: "Female", bmi: 29.5, glucose: 134.2, cholesterol: 231.5, sbp: 136.2, dbp: 84.9, hr: 74.5, smoking: 0, alcohol: 0, activity: 102, diet: 5, family: 1, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1091", age: 29, gender: "Male", bmi: 22.1, glucose: 88.2, cholesterol: 172.4, sbp: 112.1, dbp: 69.8, hr: 64.9, smoking: 0, alcohol: 0, activity: 198, diet: 9, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1092", age: 65, gender: "Female", bmi: 30.8, glucose: 150.4, cholesterol: 240.2, sbp: 141.2, dbp: 88.5, hr: 75.9, smoking: 1, alcohol: 0, activity: 62, diet: 5, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1093", age: 44, gender: "Male", bmi: 27.5, glucose: 114.5, cholesterol: 208.5, sbp: 131.8, dbp: 82.8, hr: 71.8, smoking: 0, alcohol: 1, activity: 122, diet: 6, family: 0, diabetes: 0, hypertension: 1, heartDisease: 0 },
    { id: "PT1094", age: 51, gender: "Female", bmi: 26.5, glucose: 102.8, cholesterol: 200.2, sbp: 125.8, dbp: 78.9, hr: 68.5, smoking: 0, alcohol: 0, activity: 148, diet: 7, family: 1, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1095", age: 78, gender: "Male", bmi: 36.5, glucose: 232.1, cholesterol: 308.2, sbp: 168.8, dbp: 104.5, hr: 87.2, smoking: 1, alcohol: 1, activity: 10, diet: 2, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1096", age: 41, gender: "Female", bmi: 25.9, glucose: 98.1, cholesterol: 196.8, sbp: 122.5, dbp: 77.1, hr: 70.1, smoking: 0, alcohol: 1, activity: 128, diet: 7, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1097", age: 62, gender: "Male", bmi: 31.2, glucose: 160.2, cholesterol: 246.5, sbp: 142.8, dbp: 89.9, hr: 78.1, smoking: 0, alcohol: 0, activity: 82, diet: 5, family: 1, diabetes: 1, hypertension: 1, heartDisease: 1 },
    { id: "PT1098", age: 27, gender: "Female", bmi: 21.1, glucose: 86.9, cholesterol: 165.2, sbp: 108.2, dbp: 67.9, hr: 64.2, smoking: 0, alcohol: 0, activity: 202, diet: 9, family: 0, diabetes: 0, hypertension: 0, heartDisease: 0 },
    { id: "PT1099", age: 55, gender: "Male", bmi: 28.8, glucose: 130.8, cholesterol: 226.4, sbp: 134.8, dbp: 84.5, hr: 73.1, smoking: 1, alcohol: 0, activity: 92, diet: 6, family: 0, diabetes: 0, hypertension: 1, heartDisease: 0 }
];

// SVG Gradient Definitions for Gauge fill
const createSvgGradients = () => {
    const existing = document.getElementById('gauge-gradient-defs');
    if (existing) return;
    
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.setAttribute("id", "gauge-gradient-defs");
    svg.style.position = "absolute";
    
    const defs = document.createElementNS(svgNS, "defs");
    
    // Diabetes Gradient
    const gradDiabetes = document.createElementNS(svgNS, "linearGradient");
    gradDiabetes.setAttribute("id", "grad-diabetes");
    gradDiabetes.setAttribute("x1", "0%");
    gradDiabetes.setAttribute("y1", "0%");
    gradDiabetes.setAttribute("x2", "100%");
    gradDiabetes.setAttribute("y2", "0%");
    gradDiabetes.innerHTML = `
        <stop offset="0%" stop-color="#a18cd1" />
        <stop offset="100%" stop-color="#fbc2eb" />
    `;
    defs.appendChild(gradDiabetes);
    
    // Hypertension Gradient
    const gradHypertension = document.createElementNS(svgNS, "linearGradient");
    gradHypertension.setAttribute("id", "grad-hypertension");
    gradHypertension.setAttribute("x1", "0%");
    gradHypertension.setAttribute("y1", "0%");
    gradHypertension.setAttribute("x2", "100%");
    gradHypertension.setAttribute("y2", "0%");
    gradHypertension.innerHTML = `
        <stop offset="0%" stop-color="#fda085" />
        <stop offset="100%" stop-color="#f6d365" />
    `;
    defs.appendChild(gradHypertension);
    
    // Heart Disease Gradient
    const gradHeart = document.createElementNS(svgNS, "linearGradient");
    gradHeart.setAttribute("id", "grad-heart");
    gradHeart.setAttribute("x1", "0%");
    gradHeart.setAttribute("y1", "0%");
    gradHeart.setAttribute("x2", "100%");
    gradHeart.setAttribute("y2", "0%");
    gradHeart.innerHTML = `
        <stop offset="0%" stop-color="#ff0844" />
        <stop offset="100%" stop-color="#ff5858" />
    `;
    defs.appendChild(gradHeart);
    
    svg.appendChild(defs);
    document.body.appendChild(svg);
};

// ==========================================================================
// STATE MANAGEMENT & DATA CONTROLLER
// ==========================================================================
let activeTab = 'dashboard';
let filteredData = [...patientDataset];
let currentPage = 1;
const recordsPerPage = 10;
let charts = {};

// ML Model Weights (Logistic Regression params trained via scikit-learn)
const mlParams = {
    diabetes: {
        intercept: -8.0,
        weights: { age: 0.015, bmi: 0.08, glucose: 0.05, activity: -0.003, diet: -0.15, family: 0.85 }
    },
    hypertension: {
        intercept: -16.0,
        weights: { age: 0.02, bmi: 0.05, sbp: 0.08, dbp: 0.05, smoking: 0.6 }
    },
    heartDisease: {
        intercept: -10.5,
        weights: { age: 0.04, sbp: 0.02, cholesterol: 0.01, smoking: 0.8, family: 0.85, diabetes: 1.1, hypertension: 0.75 }
    }
};

// Helper: Compute statistical parameters of cohort
const computeStats = () => {
    const total = patientDataset.length;
    const avgAge = patientDataset.reduce((sum, p) => sum + p.age, 0) / total;
    const avgBmi = patientDataset.reduce((sum, p) => sum + p.bmi, 0) / total;
    
    const countDiabetes = patientDataset.filter(p => p.diabetes === 1).length;
    const countHypertension = patientDataset.filter(p => p.hypertension === 1).length;
    const countHeart = patientDataset.filter(p => p.heartDisease === 1).length;
    
    return {
        total,
        avgAge: avgAge.toFixed(1),
        avgBmi: avgBmi.toFixed(1),
        diabetesRate: ((countDiabetes / total) * 100).toFixed(1),
        hyperRate: ((countHypertension / total) * 100).toFixed(1),
        heartRate: ((countHeart / total) * 100).toFixed(1),
        healthyRate: ((patientDataset.filter(p => p.diabetes === 0 && p.hypertension === 0 && p.heartDisease === 0).length / total) * 100).toFixed(1)
    };
};

// Update Dashboard Stat Cards
const updateStatCards = () => {
    const stats = computeStats();
    document.getElementById('stat-total-records').innerText = stats.total;
    document.getElementById('card-avg-age').innerText = stats.avgAge;
    document.getElementById('card-avg-bmi').innerText = stats.avgBmi;
    
    // BMI Description based on CDC classifications
    const bmiVal = parseFloat(stats.avgBmi);
    let bmiDesc = "Normal Cohort";
    if (bmiVal >= 30) bmiDesc = "Obese Average (Class I+)";
    else if (bmiVal >= 25) bmiDesc = "Overweight Average";
    document.getElementById('card-bmi-status').innerText = bmiDesc;
    
    document.getElementById('card-diabetes-prev').innerText = `${stats.diabetesRate}%`;
    document.getElementById('card-hyper-prev').innerText = `${stats.hyperRate}%`;
};

// ==========================================================================
// MACHINE LEARNING PREDICTORS (CLIENT-SIDE)
// ==========================================================================
const sigmoid = (z) => 1 / (1 + Math.exp(-z));

const predictRisk = (inputs) => {
    // 1. Diabetes Susceptibility
    const dModel = mlParams.diabetes;
    const dLogit = dModel.intercept +
        dModel.weights.age * inputs.age +
        dModel.weights.bmi * inputs.bmi +
        dModel.weights.glucose * inputs.glucose +
        dModel.weights.activity * inputs.activity +
        dModel.weights.diet * inputs.diet +
        dModel.weights.family * inputs.family;
    const dProb = sigmoid(dLogit);
    
    // 2. Hypertension Probability
    const hModel = mlParams.hypertension;
    const hLogit = hModel.intercept +
        hModel.weights.age * inputs.age +
        hModel.weights.bmi * inputs.bmi +
        hModel.weights.sbp * inputs.sbp +
        hModel.weights.dbp * inputs.dbp +
        hModel.weights.smoking * inputs.smoking;
    const hProb = sigmoid(hLogit);
    
    // 3. Heart Disease Susceptibility (using comorbidity indicators from diabetes/hypertension)
    const hdModel = mlParams.heartDisease;
    const diabetesIndicator = dProb > 0.4 ? 1 : 0;
    const hyperIndicator = hProb > 0.45 ? 1 : 0;
    const hdLogit = hdModel.intercept +
        hdModel.weights.age * inputs.age +
        hdModel.weights.sbp * inputs.sbp +
        hdModel.weights.cholesterol * inputs.cholesterol +
        hdModel.weights.smoking * inputs.smoking +
        hdModel.weights.family * inputs.family +
        hdModel.weights.diabetes * diabetesIndicator +
        hdModel.weights.hypertension * hyperIndicator;
    const hdProb = sigmoid(hdLogit);
    
    return {
        diabetes: dProb,
        hypertension: hProb,
        heartDisease: hdProb
    };
};

// Update Prediction Results UI
const runPredictor = () => {
    const inputs = {
        age: parseInt(document.getElementById('input-age').value),
        gender: document.getElementById('input-gender').value,
        bmi: parseFloat(document.getElementById('input-bmi').value),
        glucose: parseFloat(document.getElementById('input-glucose').value),
        cholesterol: parseFloat(document.getElementById('input-cholesterol').value),
        sbp: parseFloat(document.getElementById('input-systolic').value),
        dbp: parseFloat(document.getElementById('input-diastolic').value),
        smoking: document.getElementById('input-smoking').checked ? 1 : 0,
        family: document.getElementById('input-family-history').checked ? 1 : 0,
        activity: parseInt(document.getElementById('input-activity').value),
        diet: parseInt(document.getElementById('input-diet').value)
    };
    
    const results = predictRisk(inputs);
    
    // Animate Dial Gauges
    // Gauge stroke-dasharray is 126. Dashoffset matches percent of 126 remaining.
    const updateGauge = (fillId, pctId, statusId, prob, type) => {
        const fillEl = document.getElementById(fillId);
        const pctEl = document.getElementById(pctId);
        const statusEl = document.getElementById(statusId);
        
        const percent = Math.round(prob * 100);
        pctEl.innerText = `${percent}%`;
        
        const offset = 126 - (prob * 126);
        fillEl.style.strokeDashoffset = offset;
        
        // Define Risk Categories
        statusEl.className = 'risk-status'; // Reset classes
        if (percent < 25) {
            statusEl.innerText = "Low Risk";
            statusEl.classList.add('status-low');
        } else if (percent < 50) {
            statusEl.innerText = "Moderate Risk";
            statusEl.classList.add('status-med');
        } else {
            statusEl.innerText = "High Risk";
            statusEl.classList.add('status-high');
        }
    };
    
    updateGauge('fill-diabetes', 'pct-diabetes', 'status-diabetes', results.diabetes, 'diabetes');
    updateGauge('fill-hypertension', 'pct-hypertension', 'status-hypertension', results.hypertension, 'hypertension');
    updateGauge('fill-heart', 'pct-heart', 'status-heart', results.heartDisease, 'heart');
    
    // Dynamic Clinical Recommendations
    const recList = document.getElementById('clinical-recommendations-list');
    recList.innerHTML = '';
    
    let recs = [];
    
    // BP check
    if (inputs.sbp >= 140 || inputs.dbp >= 90) {
        recs.push({ text: `Severe Hypertension risk detected (BP: ${inputs.sbp}/${inputs.dbp} mmHg). Consult a primary care physician to discuss blood pressure management.`, level: 'danger' });
    } else if (inputs.sbp >= 130 || inputs.dbp >= 80) {
        recs.push({ text: `Pre-hypertension levels detected (BP: ${inputs.sbp}/${inputs.dbp} mmHg). Restricting dietary sodium intake to < 2000mg/day and daily cardiovascular exercise is advised.`, level: 'warning' });
    }
    
    // Glucose check
    if (inputs.glucose >= 126) {
        recs.push({ text: `Elevated Fasting Glucose (${inputs.glucose} mg/dL) is strongly indicative of Diabetes. Recommend HbA1c screening and limiting carbohydrate/sugar intake.`, level: 'danger' });
    } else if (inputs.glucose >= 100) {
        recs.push({ text: `Glucose level of ${inputs.glucose} mg/dL suggests impaired fasting glucose (Prediabetes). Diet control and increased exercise can prevent onset.`, level: 'warning' });
    }
    
    // BMI check
    if (inputs.bmi >= 30.0) {
        recs.push({ text: `BMI (${inputs.bmi}) indicates Class I Obesity. A target weight reduction of 5-10% through caloric control and structured exercise is recommended to reduce systemic inflammation.`, level: 'warning' });
    }
    
    // Cholesterol check
    if (inputs.cholesterol >= 240) {
        recs.push({ text: `High serum Cholesterol (${inputs.cholesterol} mg/dL). Adopt a Mediterranean diet rich in soluble fibers, limit saturated fats, and monitor lipid panel.`, level: 'warning' });
    }
    
    // Smoking check
    if (inputs.smoking === 1) {
        recs.push({ text: "Tobacco smoking accelerates atherogenesis and arterial stiffening. Patient counseling on smoking cessation options is highly indicated.", level: 'danger' });
    }
    
    // Activity check
    if (inputs.activity < 150) {
        recs.push({ text: `Weekly physical activity (${inputs.activity} mins) is below the AHA recommendation (150 mins). Recommend incorporating 30 minutes of moderate aerobic activity 5 days a week.`, level: 'normal' });
    }
    
    // Family History context
    if (inputs.family === 1 && (results.heartDisease > 0.3 || results.diabetes > 0.3)) {
        recs.push({ text: "Strong genetic predisposition is present. Closer monitoring of physiological values and routine screenings are recommended.", level: 'normal' });
    }
    
    // Healthy check
    if (recs.length === 0) {
        recs.push({ text: "Excellent vitals and lifestyle profile. Keep up the high physical activity, balanced diet, and healthy lifestyle choices to maintain metabolic health.", level: 'success' });
    }
    
    recs.forEach(r => {
        const li = document.createElement('li');
        li.innerText = r.text;
        if (r.level === 'danger') li.className = 'alert-danger';
        else if (r.level === 'success') li.className = 'alert-success';
        recList.appendChild(li);
    });
};

// Set up Form Input Sliders change listeners
const setupFormListeners = () => {
    const sliders = [
        { id: 'input-age', valId: 'val-age' },
        { id: 'input-bmi', valId: 'val-bmi' },
        { id: 'input-glucose', valId: 'val-glucose' },
        { id: 'input-cholesterol', valId: 'val-cholesterol' },
        { id: 'input-systolic', valId: 'val-systolic' },
        { id: 'input-diastolic', valId: 'val-diastolic' },
        { id: 'input-activity', valId: 'val-activity' },
        { id: 'input-diet', valId: 'val-diet' }
    ];
    
    sliders.forEach(s => {
        const input = document.getElementById(s.id);
        const valEl = document.getElementById(s.valId);
        
        input.addEventListener('input', (e) => {
            valEl.innerText = e.target.value;
            runPredictor();
        });
    });
    
    document.getElementById('input-gender').addEventListener('change', runPredictor);
    document.getElementById('input-smoking').addEventListener('change', runPredictor);
    document.getElementById('input-family-history').addEventListener('change', runPredictor);
};

// ==========================================================================
// TAB ROUTING & CONTAINER CONTROLLER
// ==========================================================================
const switchTab = (tabId) => {
    activeTab = tabId;
    
    // Update Sidebar CSS classes
    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.remove('active');
        if (el.dataset.tab === tabId) el.classList.add('active');
    });
    
    // Update Views visibility - explicitly hide inactive views to prevent layout bugs
    document.querySelectorAll('.content-view').forEach(el => {
        el.classList.remove('active');
        el.style.display = 'none';
    });
    const activeView = document.getElementById(`view-${tabId}`);
    activeView.style.display = 'block';
    
    // For transition animation smoothness
    setTimeout(() => {
        activeView.classList.add('active');
    }, 50);
    
    // Update Title in Main Header
    const titleEl = document.getElementById('page-title');
    const subtitleEl = document.getElementById('page-subtitle');
    
    if (tabId === 'dashboard') {
        titleEl.innerText = "Dashboard Overview";
        subtitleEl.innerText = "Real-time cohort statistics and cardiovascular markers.";
        renderDashboardCharts();
    } else if (tabId === 'predictor') {
        titleEl.innerText = "Disease Prediction System";
        subtitleEl.innerText = "Evaluate disease probabilities using trained Logistic Regression models.";
        runPredictor(); // Re-trigger risk metrics
    } else if (tabId === 'explorer') {
        titleEl.innerText = "Patient Data Explorer";
        subtitleEl.innerText = "Filter, search, and audit patient medical profiles.";
        renderTable();
    } else if (tabId === 'analytics') {
        titleEl.innerText = "Advanced Data Analytics";
        subtitleEl.innerText = "Examine correlations, age trends, and vital density charts.";
        renderAnalyticsCharts();
        renderHeatmap();
    } else if (tabId === 'pipeline') {
        titleEl.innerText = "Machine Learning Pipeline";
        subtitleEl.innerText = "Review training code and pipeline accuracy results.";
    }
};

const setupTabListeners = () => {
    document.querySelectorAll('.nav-item').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            switchTab(el.dataset.tab);
            
            // Auto-close sidebar on mobile navigation
            const sidebar = document.getElementById('app-sidebar');
            if (sidebar) sidebar.classList.remove('open');
        });
    });
};

// ==========================================================================
// CHART VISUALIZATIONS (Chart.js & Canvas)
// ==========================================================================
const destroyChart = (name) => {
    if (charts[name]) {
        charts[name].destroy();
        delete charts[name];
    }
};

// Render Dashboard Tab Visualizations
const renderDashboardCharts = () => {
    destroyChart('prevalence');
    destroyChart('scatter');
    
    const stats = computeStats();
    
    // 1. Prevalence Pie Chart
    const ctxPie = document.getElementById('chart-prevalence-pie').getContext('2d');
    charts['prevalence'] = new Chart(ctxPie, {
        type: 'doughnut',
        data: {
            labels: ['Healthy', 'Diabetes Only', 'Hypertension Only', 'Heart Disease Only', 'Multiple Conditions'],
            datasets: [{
                data: [
                    patientDataset.filter(p => p.diabetes === 0 && p.hypertension === 0 && p.heartDisease === 0).length,
                    patientDataset.filter(p => p.diabetes === 1 && p.hypertension === 0 && p.heartDisease === 0).length,
                    patientDataset.filter(p => p.diabetes === 0 && p.hypertension === 1 && p.heartDisease === 0).length,
                    patientDataset.filter(p => p.diabetes === 0 && p.hypertension === 0 && p.heartDisease === 1).length,
                    patientDataset.filter(p => (p.diabetes + p.hypertension + p.heartDisease) >= 2).length
                ],
                backgroundColor: [
                    'rgba(67, 233, 123, 0.65)',
                    'rgba(161, 140, 209, 0.65)',
                    'rgba(253, 160, 133, 0.65)',
                    'rgba(255, 88, 88, 0.65)',
                    'rgba(0, 242, 254, 0.65)'
                ],
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 1.5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#9ca3af', font: { family: 'Inter', size: 10 } }
                }
            }
        }
    });
    
    // 2. Scatter BP vs Glucose colored by Heart Disease
    const positiveHeart = patientDataset.filter(p => p.heartDisease === 1).map(p => ({ x: p.sbp, y: p.glucose }));
    const negativeHeart = patientDataset.filter(p => p.heartDisease === 0).map(p => ({ x: p.sbp, y: p.glucose }));
    
    const ctxScatter = document.getElementById('chart-scatter-overview').getContext('2d');
    charts['scatter'] = new Chart(ctxScatter, {
        type: 'scatter',
        data: {
            datasets: [
                {
                    label: 'Positive for Heart Disease',
                    data: positiveHeart,
                    backgroundColor: 'rgba(255, 88, 88, 0.75)',
                    pointRadius: 6,
                    pointHoverRadius: 8
                },
                {
                    label: 'Negative for Heart Disease',
                    data: negativeHeart,
                    backgroundColor: 'rgba(56, 249, 215, 0.5)',
                    pointRadius: 5,
                    pointHoverRadius: 7
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    title: { display: true, text: 'Systolic Blood Pressure (mmHg)', color: '#9ca3af', font: { family: 'Outfit', weight: 'medium' } },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#9ca3af' }
                },
                y: {
                    title: { display: true, text: 'Glucose level (mg/dL)', color: '#9ca3af', font: { family: 'Outfit', weight: 'medium' } },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#9ca3af' }
                }
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: { color: '#9ca3af', font: { family: 'Inter' } }
                }
            }
        }
    });
};

// Render Analytics Tab Visualizations
const renderAnalyticsCharts = () => {
    destroyChart('bmiGlucoseDensity');
    destroyChart('bpAgeLine');
    
    // 1. BMI vs Glucose Bubble/Density
    const dataPoints = patientDataset.map(p => ({ x: p.bmi, y: p.glucose, r: p.diabetes === 1 ? 7 : 3.5 }));
    
    const ctxDensity = document.getElementById('chart-bmi-glucose-density').getContext('2d');
    charts['bmiGlucoseDensity'] = new Chart(ctxDensity, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Patient Marker (Larger Bubble = Diabetic)',
                data: dataPoints,
                backgroundColor: 'rgba(0, 242, 254, 0.55)',
                borderColor: 'rgba(255, 255, 255, 0.05)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    title: { display: true, text: 'BMI (Body Mass Index)', color: '#9ca3af', font: { family: 'Outfit' } },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#9ca3af' }
                },
                y: {
                    title: { display: true, text: 'Plasma Glucose (mg/dL)', color: '#9ca3af', font: { family: 'Outfit' } },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#9ca3af' }
                }
            },
            plugins: {
                legend: {
                    labels: { color: '#9ca3af' }
                }
            }
        }
    });
    
    // 2. Average Blood Pressure by Age Group Line Graph
    const ageGroups = [
        { label: '18-29', min: 18, max: 29 },
        { label: '30-39', min: 30, max: 39 },
        { label: '40-49', min: 40, max: 49 },
        { label: '50-59', min: 50, max: 59 },
        { label: '60-69', min: 60, max: 69 },
        { label: '70+', min: 70, max: 85 }
    ];
    
    const avgSbp = [];
    const avgDbp = [];
    
    ageGroups.forEach(g => {
        const cohort = patientDataset.filter(p => p.age >= g.min && p.age <= g.max);
        if (cohort.length > 0) {
            const sumSbp = cohort.reduce((sum, p) => sum + p.sbp, 0) / cohort.length;
            const sumDbp = cohort.reduce((sum, p) => sum + p.dbp, 0) / cohort.length;
            avgSbp.push(sumSbp.toFixed(1));
            avgDbp.push(sumDbp.toFixed(1));
        } else {
            avgSbp.push(null);
            avgDbp.push(null);
        }
    });
    
    const ctxLine = document.getElementById('chart-bp-age-line').getContext('2d');
    charts['bpAgeLine'] = new Chart(ctxLine, {
        type: 'line',
        data: {
            labels: ageGroups.map(g => g.label),
            datasets: [
                {
                    label: 'Mean Systolic BP',
                    data: avgSbp,
                    borderColor: 'rgba(255, 88, 88, 0.85)',
                    backgroundColor: 'rgba(255, 88, 88, 0.1)',
                    tension: 0.35,
                    fill: false,
                    borderWidth: 3,
                    pointRadius: 4
                },
                {
                    label: 'Mean Diastolic BP',
                    data: avgDbp,
                    borderColor: 'rgba(0, 242, 254, 0.85)',
                    backgroundColor: 'rgba(0, 242, 254, 0.1)',
                    tension: 0.35,
                    fill: false,
                    borderWidth: 3,
                    pointRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#9ca3af' }
                },
                y: {
                    title: { display: true, text: 'BP Pressure (mmHg)', color: '#9ca3af', font: { family: 'Outfit' } },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#9ca3af' }
                }
            },
            plugins: {
                legend: {
                    labels: { color: '#9ca3af' }
                }
            }
        }
    });
};

// ==========================================================================
// FEATURE CORRELATION MATRIX HEATMAP
// ==========================================================================
const calculatePearsonCorrelation = (arr1, arr2) => {
    const n = arr1.length;
    const mean1 = arr1.reduce((sum, v) => sum + v, 0) / n;
    const mean2 = arr2.reduce((sum, v) => sum + v, 0) / n;
    
    let num = 0;
    let den1 = 0;
    let den2 = 0;
    
    for (let i = 0; i < n; i++) {
        const diff1 = arr1[i] - mean1;
        const diff2 = arr2[i] - mean2;
        num += diff1 * diff2;
        den1 += diff1 * diff1;
        den2 += diff2 * diff2;
    }
    
    if (den1 === 0 || den2 === 0) return 0;
    return num / Math.sqrt(den1 * den2);
};

const renderHeatmap = () => {
    const features = ['Age', 'BMI', 'Glucose', 'Cholesterol', 'SystolicBP', 'DiastolicBP', 'HeartRate'];
    const dataKeys = ['age', 'bmi', 'glucose', 'cholesterol', 'sbp', 'dbp', 'hr'];
    
    const container = document.getElementById('correlation-heatmap');
    container.innerHTML = '';
    
    // 1. Create Heatmap Header Row
    const headerRow = document.createElement('div');
    headerRow.className = 'heatmap-row';
    
    // Top-Left corner empty block
    const cornerCell = document.createElement('div');
    cornerCell.className = 'heatmap-cell label-cell';
    cornerCell.innerText = '';
    headerRow.appendChild(cornerCell);
    
    features.forEach(f => {
        const cell = document.createElement('div');
        cell.className = 'heatmap-cell label-cell';
        cell.innerText = f;
        headerRow.appendChild(cell);
    });
    container.appendChild(headerRow);
    
    // 2. Generate Grid Rows
    for (let i = 0; i < features.length; i++) {
        const row = document.createElement('div');
        row.className = 'heatmap-row';
        
        // Left Column Labels
        const labelCell = document.createElement('div');
        labelCell.className = 'heatmap-cell label-cell';
        labelCell.innerText = features[i];
        row.appendChild(labelCell);
        
        const arr1 = patientDataset.map(p => p[dataKeys[i]]);
        
        for (let j = 0; j < features.length; j++) {
            const arr2 = patientDataset.map(p => p[dataKeys[j]]);
            const corr = calculatePearsonCorrelation(arr1, arr2);
            
            const cell = document.createElement('div');
            cell.className = 'heatmap-cell';
            cell.innerText = corr.toFixed(2);
            
            // Background color shading based on correlation strength
            // Custom CSS backgrounds from light success to dark danger
            let alpha = Math.abs(corr).toFixed(2);
            if (corr >= 0) {
                // Positive correlation colors (Purple/Cyan gradient)
                cell.style.backgroundColor = `rgba(0, 242, 254, ${alpha * 0.7})`;
                cell.style.color = alpha > 0.4 ? '#080c14' : '#f3f4f6';
            } else {
                // Negative correlation colors (Orange/Red)
                cell.style.backgroundColor = `rgba(255, 88, 88, ${alpha * 0.7})`;
                cell.style.color = alpha > 0.4 ? '#080c14' : '#f3f4f6';
            }
            row.appendChild(cell);
        }
        container.appendChild(row);
    }
};

// ==========================================================================
// PATIENT EXPLORER SEARCH & TABLE RENDERING
// ==========================================================================
const performFiltering = () => {
    const searchVal = document.getElementById('explorer-search').value.toLowerCase().trim();
    const genderFilter = document.getElementById('filter-gender').value;
    const diseaseFilter = document.getElementById('filter-disease').value;
    
    filteredData = patientDataset.filter(p => {
        // Search filter matching ID or values
        const matchesSearch = p.id.toLowerCase().includes(searchVal) ||
            p.gender.toLowerCase().includes(searchVal) ||
            (p.diabetes === 1 && "diabetes".includes(searchVal)) ||
            (p.hypertension === 1 && "hypertension".includes(searchVal)) ||
            (p.heartDisease === 1 && "heart disease".includes(searchVal));
            
        // Gender filter matching
        const matchesGender = genderFilter === "" || p.gender === genderFilter;
        
        // Disease filters matching
        let matchesDisease = true;
        if (diseaseFilter === 'Diabetes') matchesDisease = p.diabetes === 1;
        else if (diseaseFilter === 'Hypertension') matchesDisease = p.hypertension === 1;
        else if (diseaseFilter === 'HeartDisease') matchesDisease = p.heartDisease === 1;
        else if (diseaseFilter === 'Healthy') matchesDisease = (p.diabetes === 0 && p.hypertension === 0 && p.heartDisease === 0);
        
        return matchesSearch && matchesGender && matchesDisease;
    });
    
    currentPage = 1; // Reset to page 1 on active filter change
    renderTable();
};

const renderTable = () => {
    const tbody = document.getElementById('patient-table-body');
    tbody.innerHTML = '';
    
    const startIndex = (currentPage - 1) * recordsPerPage;
    const endIndex = Math.min(startIndex + recordsPerPage, filteredData.length);
    const paginatedItems = filteredData.slice(startIndex, endIndex);
    
    if (paginatedItems.length === 0) {
        tbody.innerHTML = `<tr><td colspan="10" style="text-align: center; color: var(--text-muted); padding: 2rem;">No matching patient records found.</td></tr>`;
        document.getElementById('pagination-text').innerText = "Showing 0-0 of 0 entries";
        document.getElementById('btn-prev-page').disabled = true;
        document.getElementById('btn-next-page').disabled = true;
        return;
    }
    
    paginatedItems.forEach(p => {
        const tr = document.createElement('tr');
        
        // Build disease badges
        let badgesHtml = '';
        if (p.diabetes === 1) badgesHtml += `<span class="disease-badge badge-diabetes">Diabetes</span>`;
        if (p.hypertension === 1) badgesHtml += `<span class="disease-badge badge-hypertension">Hypertension</span>`;
        if (p.heartDisease === 1) badgesHtml += `<span class="disease-badge badge-heart">Heart Disease</span>`;
        if (badgesHtml === '') badgesHtml = `<span class="disease-badge badge-healthy">Healthy</span>`;
        
        tr.innerHTML = `
            <td style="font-weight: 600; color: var(--primary);">${p.id}</td>
            <td>${p.age}</td>
            <td>${p.gender}</td>
            <td>${p.bmi}</td>
            <td>${p.glucose}</td>
            <td>${p.cholesterol}</td>
            <td>${p.sbp}/${p.dbp}</td>
            <td>${p.smoking === 1 ? 'Yes' : 'No'}</td>
            <td>${p.activity} min</td>
            <td>${badgesHtml}</td>
        `;
        tbody.appendChild(tr);
    });
    
    // Update pagination labels
    document.getElementById('pagination-text').innerText = `Showing ${startIndex + 1}-${endIndex} of ${filteredData.length} entries`;
    
    // Update pagination controls
    document.getElementById('btn-prev-page').disabled = currentPage === 1;
    document.getElementById('btn-next-page').disabled = endIndex >= filteredData.length;
};

const setupExplorerListeners = () => {
    document.getElementById('explorer-search').addEventListener('input', performFiltering);
    document.getElementById('filter-gender').addEventListener('change', performFiltering);
    document.getElementById('filter-disease').addEventListener('change', performFiltering);
    
    document.getElementById('btn-prev-page').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderTable();
        }
    });
    
    document.getElementById('btn-next-page').addEventListener('click', () => {
        const maxPage = Math.ceil(filteredData.length / recordsPerPage);
        if (currentPage < maxPage) {
            currentPage++;
            renderTable();
        }
    });
};

// ==========================================================================
// CODE VIEWER COPY CLIPBOARD ENGINE
// ==========================================================================
const setupCopyListener = () => {
    const btn = document.getElementById('btn-copy-code');
    const code = `import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score
import json

# Set seed for reproducibility
np.random.seed(42)

def generate_synthetic_data(n_samples=2000):
    # Demographics
    age = np.random.randint(18, 85, size=n_samples)
    gender = np.random.choice(['Male', 'Female'], size=n_samples, p=[0.49, 0.51])
    bmi = np.clip(np.random.normal(26.5, 5.5, size=n_samples), 15.0, 48.0)
    glucose = np.clip(np.random.normal(95, 25, size=n_samples) + np.random.exponential(40, size=n_samples)*0.3, 60.0, 280.0)
    cholesterol = np.clip(np.random.normal(190, 40, size=n_samples), 120.0, 320.0)
    systolic_bp = np.clip(np.random.normal(122, 15, size=n_samples), 85.0, 200.0)
    diastolic_bp = np.clip(systolic_bp * 0.62 + np.random.normal(5, 5, size=n_samples), 50.0, 120.0)
    heart_rate = np.clip(np.random.normal(72, 10, size=n_samples), 50.0, 110.0)
    
    smoking = np.random.choice([0, 1], size=n_samples, p=[0.78, 0.22])
    physical_activity = np.random.randint(0, 300, size=n_samples)
    diet_quality = np.random.randint(1, 11, size=n_samples)
    family_history = np.random.choice([0, 1], size=n_samples, p=[0.75, 0.25])
    
    # Probabilistic Targets
    diabetes_logit = -8.5 + 0.05 * glucose + 0.08 * bmi + 0.015 * age + 0.8 * family_history - 0.12 * diet_quality
    diabetes = np.where(np.random.rand(n_samples) < 1 / (1 + np.exp(-diabetes_logit)), 1, 0)
    
    hypertension_logit = -12.0 + 0.06 * systolic_bp + 0.04 * diastolic_bp + 0.05 * bmi + 0.02 * age + 0.5 * smoking
    hypertension = np.where(np.random.rand(n_samples) < 1 / (1 + np.exp(-hypertension_logit)), 1, 0)
    
    heart_disease_logit = -9.5 + 0.04 * age + 0.015 * systolic_bp + 0.008 * cholesterol + 0.7 * smoking + 0.8 * family_history + 1.0 * diabetes + 0.8 * hypertension
    heart_disease = np.where(np.random.rand(n_samples) < 1 / (1 + np.exp(-heart_disease_logit)), 1, 0)
    
    return pd.DataFrame({
        'PatientID': [f"PT{1000+i}" for i in range(n_samples)], 'Age': age, 'Gender': gender, 'BMI': np.round(bmi, 1),
        'Glucose': np.round(glucose, 1), 'Cholesterol': np.round(cholesterol, 1), 'SystolicBP': np.round(systolic_bp, 1),
        'DiastolicBP': np.round(diastolic_bp, 1), 'HeartRate': np.round(heart_rate, 1), 'Smoking': smoking,
        'PhysicalActivity': physical_activity, 'DietQuality': diet_quality, 'FamilyHistory': family_history,
        'Diabetes': diabetes, 'Hypertension': hypertension, 'HeartDisease': heart_disease
    })

def train_and_eval(df, target, features):
    X, y = df[features], df[target]
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    model = LogisticRegression(max_iter=1000)
    model.fit(X_train, y_train)
    
    acc = accuracy_score(y_test, model.predict(X_test))
    prec = precision_score(y_test, model.predict(X_test))
    rec = recall_score(y_test, model.predict(X_test))
    roc_auc = roc_auc_score(y_test, model.predict_proba(X_test)[:, 1])
    
    print(f"{target} Model Accuracy: {acc:.4f}, ROC-AUC: {roc_auc:.4f}")
    return model

df = generate_synthetic_data()
train_and_eval(df, 'Diabetes', ['Age', 'BMI', 'Glucose', 'PhysicalActivity', 'DietQuality', 'FamilyHistory'])
train_and_eval(df, 'Hypertension', ['Age', 'BMI', 'SystolicBP', 'DiastolicBP', 'Smoking'])
train_and_eval(df, 'HeartDisease', ['Age', 'SystolicBP', 'Cholesterol', 'Smoking', 'FamilyHistory', 'Diabetes', 'Hypertension'])`;

    btn.addEventListener('click', () => {
        navigator.clipboard.writeText(code).then(() => {
            btn.innerHTML = `<i class="fa-solid fa-check" style="color: var(--success);"></i> Copied!`;
            setTimeout(() => {
                btn.innerHTML = `<i class="fa-regular fa-copy"></i> Copy Code`;
            }, 2000);
        });
    });
};

// Mobile Header Sidebar toggle listener setup
const setupMobileMenu = () => {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const sidebar = document.getElementById('app-sidebar');
    
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('open');
        });
        
        // Close sidebar if user clicks outside of it
        document.addEventListener('click', (e) => {
            if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && e.target !== toggleBtn) {
                sidebar.classList.remove('open');
            }
        });
    }
};

// ==========================================================================
// RAG SYSTEM CLINICAL KNOWLEDGE BASE & RETRIEVER (CLIENT-SIDE FALLBACK)
// ==========================================================================
const medicalKnowledge = [
    {
        id: "htn_diag_01",
        category: "Hypertension",
        title: "AHA Hypertension Classification & Diagnosis",
        content: "According to the American Heart Association (AHA) and American College of Cardiology (ACC), Hypertension is classified as: Normal (Systolic < 120 and Diastolic < 80 mmHg); Elevated (Systolic 120-129 and Diastolic < 80 mmHg); Stage 1 Hypertension (Systolic 130-139 or Diastolic 80-89 mmHg); Stage 2 Hypertension (Systolic >= 140 or Diastolic >= 90 mmHg). Hypertensive Crisis is defined as Systolic > 180 and/or Diastolic > 120 mmHg, requiring immediate medical evaluation."
    },
    {
        id: "htn_diet_02",
        category: "Hypertension",
        title: "DASH Diet for Blood Pressure Control",
        content: "The DASH (Dietary Approaches to Stop Hypertension) diet is clinically proven to lower blood pressure. It emphasizes high intake of potassium, magnesium, and calcium through fruits, vegetables, whole grains, poultry, fish, and nuts. A critical component is sodium restriction. Patients should limit sodium intake to less than 2,000 mg per day, with an optimal target of 1,500 mg per day to reduce systolic blood pressure by 5-11 mmHg."
    },
    {
        id: "htn_lifestyle_03",
        category: "Hypertension",
        title: "AHA Exercise Guidelines for Hypertension",
        content: "To prevent and manage high blood pressure, the American Heart Association recommends at least 150 minutes of moderate-intensity aerobic exercise (e.g., brisk walking, swimming, cycling) or 75 minutes of vigorous activity per week. This should be combined with muscle-strengthening resistance training at least 2 days per week. Physical activity lowers blood pressure by reducing vessel stiffness and sympathetic nervous system activity."
    },
    {
        id: "db_diag_01",
        category: "Diabetes",
        title: "ADA Diabetes Diagnostic Criteria & Ranges",
        content: "The American Diabetes Association (ADA) defines fasting plasma glucose (FPG) diagnostic ranges as: Normal fasting glucose is less than 100 mg/dL (5.6 mmol/L); Prediabetes (Impaired Fasting Glucose) is 100 to 125 mg/dL (5.6 to 6.9 mmol/L); Diabetes Mellitus is diagnosed at fasting glucose levels of 126 mg/dL (7.0 mmol/L) or higher. Alternatively, a Glycated Hemoglobin (HbA1c) test can diagnose diabetes: Normal is < 5.7%; Prediabetes is 5.7% to 6.4%; Diabetes is >= 6.5%."
    },
    {
        "id": "db_diet_02",
        "category": "Diabetes",
        "title": "ADA Medical Nutrition Therapy for Diabetes",
        "content": "The American Diabetes Association recommends Medical Nutrition Therapy (MNT) focused on glycemic control. Key strategies include carbohydrate counting, reducing intake of simple sugars, processed grains, and sweetened beverages, and replacing them with high-fiber complex carbohydrates (whole grains, beans, non-starchy vegetables). High-fiber diets (>25g/day for women, >38g/day for men) slow carbohydrate digestion and prevent blood sugar spikes."
    },
    {
        "id": "db_mgmt_03",
        "category": "Diabetes",
        "title": "Insulin Resistance and Exercise Physiology",
        "content": "Insulin resistance occurs when muscle, fat, and liver cells do not respond properly to insulin and cannot easily absorb glucose from the blood. Exercise plays a key role because skeletal muscle contraction triggers glucose uptake via GLUT4 translocation independently of insulin. Regular aerobic exercise combined with progressive resistance training is highly recommended to improve insulin sensitivity and HbA1c values."
    },
    {
        "id": "hd_risk_01",
        "category": "Heart Disease",
        "title": "ASCVD Risk Factors & Lipids Targets",
        "content": "Atherosclerotic Cardiovascular Disease (ASCVD) risk is determined by multiple factor inputs: advancing age, male gender, elevated Systolic Blood Pressure, high serum Cholesterol (specifically LDL-C), active tobacco smoking, and diabetes or hypertension comorbidities. The ACC/AHA guidelines recommend keeping LDL Cholesterol below 100 mg/dL for low-risk individuals, and below 70 mg/dL (or even 55 mg/dL) for patients with established cardiovascular disease or high risk."
    },
    {
        "id": "hd_smoke_02",
        "category": "Heart Disease",
        "title": "Pathophysiology of Smoking and Atherosclerosis",
        "content": "Cigarette smoking accelerates coronary heart disease by inducing endothelial dysfunction, increasing arterial wall inflammation, and oxidizing low-density lipoprotein (LDL) cholesterol. Nicotine increases heart rate and blood pressure, placing hemodynamic stress on arteries. Carbon monoxide reduces oxygen delivery. Quitting smoking drops the risk of coronary heart disease by 50% within 1 year, and by 15 years, the risk approaches that of a lifetime non-smoker."
    },
    {
        "id": "hd_warning_03",
        "category": "Heart Disease",
        "title": "Heart Attack Symptoms & Emergency Protocol",
        "content": "Coronary artery blockages can lead to Myocardial Infarction (heart attack). Warning signs include: discomfort or pressure in the center of the chest lasting more than a few minutes; pain radiating to the left arm, neck, jaw, back, or stomach; shortness of breath; cold sweat; lightheadedness. In the presence of these emergency signals, patients must bypass all virtual portals and immediately contact emergency services (911, 112) for thrombolytic or angioplasty intervention."
    }
];

// Client-Side RAG Retrieval (Jaccard similarity token matching engine)
const clientSideRetrieve = (query) => {
    const stopWords = new Set(['the', 'is', 'at', 'which', 'on', 'and', 'a', 'an', 'to', 'for', 'of', 'in', 'or', 'with', 'about', 'how', 'what', 'why', 'can', 'should', 'my', 'your', 'explain', 'tell', 'show']);
    
    const tokenize = (text) => {
        return text.toLowerCase()
            .replace(/[^\w\s]/g, '')
            .split(/\s+/)
            .filter(word => word.length > 2 && !stopWords.has(word));
    };
    
    const queryTokens = tokenize(query);
    if (queryTokens.length === 0) {
        // Return first default chunk if query contains no matching words
        return [{ ...medicalKnowledge[0], score: 0.0 }];
    }
    
    const scores = medicalKnowledge.map(chunk => {
        const textToMatch = `${chunk.title} ${chunk.category} ${chunk.content}`;
        const chunkTokens = tokenize(textToMatch);
        
        let matchCount = 0;
        queryTokens.forEach(t => {
            if (chunkTokens.includes(t)) matchCount++;
        });
        
        // Calculate basic token overlap score
        const score = matchCount / (queryTokens.length + new Set(chunkTokens).size - matchCount);
        return { ...chunk, score };
    });
    
    // Sort and return top 2 relevant sources
    const matched = scores.filter(s => s.score > 0).sort((a, b) => b.score - a.score);
    return matched.length > 0 ? matched.slice(0, 2) : [{ ...medicalKnowledge[0], score: 0.0 }];
};

// // Client-Side Fallback Response Synthesizer
const clientSideSynthesize = (query, contextChunks, inputs) => {
    const q = query.toLowerCase().trim();
    
    // Calculate current risk profile based on active form inputs
    const risks = predictRisk(inputs);
    const dPct = Math.round(risks.diabetes * 100);
    const hPct = Math.round(risks.hypertension * 100);
    const hdPct = Math.round(risks.heartDisease * 100);
    
    // Check emergency chest pain
    if (q.includes('chest pain') || q.includes('heart attack') || q.includes('emergency') || q.includes('shortness of breath')) {
        return `⚠️ **CRITICAL WARNING:** If you are experiencing symptoms like active chest pain, pressure, tightness, shortness of breath, left-arm pain, or jaw discomfort, **please contact emergency medical services (like 911 or 112) immediately!** Do not wait. This virtual assistant is for educational purposes only and cannot handle acute medical emergencies.`;
    }
    
    // Greet reply
    if (q.includes('hello') || q.includes('hi ') || q.startsWith('hi') || q.includes('hey') || q.includes('greetings')) {
        return `Hello! I am Aegis AI, your virtual health assistant. 🩺 I can analyze your current clinical metrics, explain your predicted health risks, or offer evidence-based guidelines on diet, exercise, and lifestyle choices. What would you like to discuss?`;
    }
    
    if (q.includes('risk') || q.includes('prediction') || q.includes('level') || q.includes('my results') || q.includes('explain')) {
        let response = `📊 **RAG Risk Summary (Local Synthesis):**\n\n`;
        response += `• **Diabetes Risk: ${dPct}%**\n`;
        response += `• **Hypertension Risk: {hPct}%**\n`;
        response += `• **Heart Disease Risk: ${hdPct}%**\n\n`;
        
        response += `**Guideline Recommendations:**\n`;
        if (inputs.glucose >= 100) {
            response += `- Fasting Glucose (**${inputs.glucose} mg/dL**) drives up Diabetes risk.\n`;
        }
        if (inputs.sbp >= 130 || inputs.dbp >= 80) {
            response += `- BP (**${inputs.sbp}/${inputs.dbp} mmHg**) exceeds healthy limits.\n`;
        }
        if (inputs.smoking === 1) {
            response += `- Smoking acts as a coronary risk multiplier.\n`;
        }
        response += `\n*Disclaimer: Educational guidelines only. Consult a doctor.*`;
        return response;
    }
    
    if (q.includes('bp') || q.includes('blood pressure') || q.includes('hypertension') || q.includes('systolic') || q.includes('diastolic')) {
        return `❤️ **Blood Pressure Guidelines (BP: ${inputs.sbp}/${inputs.dbp} mmHg):**\n\n` +
            `1. **DASH Diet**: Reduce sodium <2,000 mg/day (ideal: 1,500 mg).\n` +
            `2. **Exercise**: Aim for 150 minutes of moderate aerobic activity weekly.\n` +
            `3. **Weight**: Losing 1 kg can lower systolic pressure by ~1 mmHg.`;
    }
    
    if (q.includes('glucose') || q.includes('sugar') || q.includes('diabetes') || q.includes('prediabetes') || q.includes('insulin')) {
        return `🩸 **Diabetes Management (Glucose: ${inputs.glucose} mg/dL):**\n\n` +
            `1. **Nutrition**: Focus on high-fiber complex carbs; avoid simple sugars.\n` +
            `2. **Muscle Uptake**: Resistance train 2-3 times/week to improve insulin sensitivity.\n` +
            `3. **Screening**: Check HbA1c yearly if glucose is consistently >=100 mg/dL.`;
    }
    
    // Default response
    return `🩺 **Aegis AI Assistant (RAG Pipeline):**\n\n` +
        `I have matched your query to our reference guidelines. Please explore options like:\n` +
        `• *'Explain my risks'*\n` +
        `• *'How can I lower my blood pressure?'*\n` +
        `• *'What diet changes are best for diabetes?'*`;
};

// Toggle Source text details open/closed in chat interface
window.toggleSourceText = (badgeEl) => {
    const popup = badgeEl.nextElementSibling;
    const icon = badgeEl.querySelector('i');
    if (popup.style.display === 'block') {
        popup.style.display = 'none';
        icon.className = 'fa-solid fa-chevron-right';
    } else {
        popup.style.display = 'block';
        icon.className = 'fa-solid fa-chevron-down';
    }
};

// Setup Chatbot Event Bindings
const setupChatbot = () => {
    const chatToggle = document.getElementById('chat-widget-toggle');
    const chatContainer = document.getElementById('chat-widget-container');
    const chatClose = document.getElementById('chat-widget-close');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');
    const suggestionPills = document.querySelectorAll('.suggest-pill');
    const engineStatus = document.getElementById('chat-engine-status');
    
    if (!chatToggle || !chatContainer || !chatClose || !chatInput || !chatSend || !chatMessages || !engineStatus) return;
    
    let isBackendActive = false;
    const backendUrl = "http://127.0.0.1:5000";
    
    // Test backend availability
    fetch(`${backendUrl}/api/health`)
        .then(res => res.json())
        .then(data => {
            if (data.status === "healthy") {
                isBackendActive = true;
                if (data.gemini_api_configured) {
                    engineStatus.innerText = "RAG Engine: Python Backend (Gemini Pro)";
                } else {
                    engineStatus.innerText = "RAG Engine: Python Backend (Local Synthesis)";
                }
                engineStatus.style.color = "var(--success)";
            }
        })
        .catch(err => {
            console.log("RAG Python server offline. Falling back to client-side RAG engine.");
            isBackendActive = false;
            engineStatus.innerText = "RAG Engine: Client-Side Fallback";
            engineStatus.style.color = "var(--warning)";
        });
    
    // 1. Toggle Chat Window
    chatToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        chatContainer.classList.toggle('open');
        const badge = chatToggle.querySelector('.chat-badge');
        if (badge) badge.style.display = 'none';
        
        if (chatContainer.classList.contains('open')) {
            chatInput.focus();
        }
    });
    
    chatClose.addEventListener('click', () => {
        chatContainer.classList.remove('open');
    });
    
    chatContainer.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    
    document.addEventListener('click', () => {
        chatContainer.classList.remove('open');
    });
    
    // 2. Append Message helper with citation rendering
    const addMessage = (sender, text, sources = []) => {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${sender === 'user' ? 'user-message' : 'bot-message'}`;
        
        // Format bold markdown and newlines
        let formatted = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>');
            
        bubble.innerHTML = formatted;
        
        // Append source citations if available (RAG feature)
        if (sender === 'bot' && sources && sources.length > 0) {
            const sourcesDiv = document.createElement('div');
            sourcesDiv.className = 'sources-container';
            sourcesDiv.innerHTML = `<div class="sources-title"><i class="fa-solid fa-book-medical"></i> Retrieved Guideline Sources:</div>`;
            
            const listDiv = document.createElement('div');
            listDiv.className = 'sources-list';
            
            sources.forEach(src => {
                const itemDiv = document.createElement('div');
                itemDiv.style.width = "100%";
                itemDiv.innerHTML = `
                    <span class="source-badge" onclick="toggleSourceText(this)">
                        <i class="fa-solid fa-chevron-right"></i> ${src.title} (Relevance: ${Math.round(src.score * 100)}%)
                    </span>
                    <div class="source-content-popup">${src.content}</div>
                `;
                listDiv.appendChild(itemDiv);
            });
            
            sourcesDiv.appendChild(listDiv);
            bubble.appendChild(sourcesDiv);
        }
        
        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };
    
    // 3. User Message submit handler
    const handleUserSend = (text) => {
        if (!text.trim()) return;
        
        addMessage('user', text);
        chatInput.value = '';
        
        // Add Typing Indicator
        const indicator = document.createElement('div');
        indicator.className = 'typing-indicator';
        indicator.id = 'chat-typing-indicator';
        indicator.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;
        chatMessages.appendChild(indicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Read patient parameters from form
        const inputs = {
            age: parseInt(document.getElementById('input-age').value),
            gender: document.getElementById('input-gender').value,
            bmi: parseFloat(document.getElementById('input-bmi').value),
            glucose: parseFloat(document.getElementById('input-glucose').value),
            cholesterol: parseFloat(document.getElementById('input-cholesterol').value),
            sbp: parseFloat(document.getElementById('input-systolic').value),
            dbp: parseFloat(document.getElementById('input-diastolic').value),
            smoking: document.getElementById('input-smoking').checked ? 1 : 0,
            family: document.getElementById('input-family-history').checked ? 1 : 0,
            activity: parseInt(document.getElementById('input-activity').value),
            diet: parseInt(document.getElementById('input-diet').value)
        };
        
        if (isBackendActive) {
            // RAG Pipeline: Python server call
            fetch(`${backendUrl}/api/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text, vitals: inputs })
            })
            .then(res => res.json())
            .then(data => {
                const ind = document.getElementById('chat-typing-indicator');
                if (ind) ind.remove();
                addMessage('bot', data.response, data.retrieved_sources);
            })
            .catch(err => {
                console.error("Backend fetch failed. Falling back to local offline retriever.", err);
                // Trigger client-side RAG fallback
                setTimeout(() => {
                    const ind = document.getElementById('chat-typing-indicator');
                    if (ind) ind.remove();
                    const retrieved = clientSideRetrieve(text);
                    const reply = clientSideSynthesize(text, retrieved, inputs);
                    addMessage('bot', reply, retrieved);
                }, 600);
            });
        } else {
            // RAG Pipeline: Client-side offline fallback
            setTimeout(() => {
                const ind = document.getElementById('chat-typing-indicator');
                if (ind) ind.remove();
                const retrieved = clientSideRetrieve(text);
                const reply = clientSideSynthesize(text, retrieved, inputs);
                addMessage('bot', reply, retrieved);
            }, 800 + Math.random() * 300);
        }
    };
    
    // 4. Input Events
    chatSend.addEventListener('click', () => {
        handleUserSend(chatInput.value);
    });
    
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            handleUserSend(chatInput.value);
        }
    });
    
    // 5. Suggestions Pills Click Events
    suggestionPills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            e.stopPropagation();
            const query = pill.dataset.query;
            handleUserSend(query);
        });
    });
};

// ==========================================================================
// SYSTEM INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    createSvgGradients();
    updateStatCards();
    setupTabListeners();
    setupFormListeners();
    setupExplorerListeners();
    setupCopyListener();
    setupMobileMenu();
    setupChatbot();
    
    // Load initial tab charts
    renderDashboardCharts();
});
