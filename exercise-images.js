'use strict';
const EXERCISE_AVATAR_IMAGES={
 "Ab_Roller": [
  "assets/ex-avatar/Ab_Roller_0.webp",
  "assets/ex-avatar/Ab_Roller_1.webp"
 ],
 "Band_Pull_Apart": [
  "assets/ex-avatar/Band_Pull_Apart_0.webp",
  "assets/ex-avatar/Band_Pull_Apart_1.webp"
 ],
 "Barbell_Bench_Press_-_Medium_Grip": [
  "assets/ex-avatar/Barbell_Bench_Press_-_Medium_Grip_0.webp",
  "assets/ex-avatar/Barbell_Bench_Press_-_Medium_Grip_1.webp"
 ],
 "Barbell_Incline_Bench_Press_-_Medium_Grip": [
  "assets/ex-avatar/Barbell_Incline_Bench_Press_-_Medium_Grip_0.webp",
  "assets/ex-avatar/Barbell_Incline_Bench_Press_-_Medium_Grip_1.webp"
 ],
 "Bench_Dips": [
  "assets/ex-avatar/Bench_Dips_0.webp",
  "assets/ex-avatar/Bench_Dips_1.webp"
 ],
 "Bent_Over_Barbell_Row": [
  "assets/ex-avatar/Bent_Over_Barbell_Row_0.webp",
  "assets/ex-avatar/Bent_Over_Barbell_Row_1.webp"
 ],
 "Bicycling_Stationary": [
  "assets/ex-avatar/Bicycling_Stationary_0.webp",
  "assets/ex-avatar/Bicycling_Stationary_1.webp"
 ],
 "Bodyweight_Squat": [
  "assets/ex-avatar/Bodyweight_Squat_0.webp",
  "assets/ex-avatar/Bodyweight_Squat_1.webp"
 ],
 "Calf_Raise_On_A_Dumbbell": [
  "assets/ex-avatar/Calf_Raise_On_A_Dumbbell_0.webp",
  "assets/ex-avatar/Calf_Raise_On_A_Dumbbell_1.webp"
 ],
 "Dumbbell_Alternate_Bicep_Curl": [
  "assets/ex-avatar/Dumbbell_Alternate_Bicep_Curl_0.webp",
  "assets/ex-avatar/Dumbbell_Alternate_Bicep_Curl_1.webp"
 ],
 "Dumbbell_Lunges": [
  "assets/ex-avatar/Dumbbell_Lunges_0.webp",
  "assets/ex-avatar/Dumbbell_Lunges_1.webp"
 ],
 "Dumbbell_One-Arm_Triceps_Extension": [
  "assets/ex-avatar/Dumbbell_One-Arm_Triceps_Extension_0.webp",
  "assets/ex-avatar/Dumbbell_One-Arm_Triceps_Extension_1.webp"
 ],
 "Dumbbell_Shoulder_Press": [
  "assets/ex-avatar/Dumbbell_Shoulder_Press_0.webp",
  "assets/ex-avatar/Dumbbell_Shoulder_Press_1.webp"
 ],
 "Dynamic_Chest_Stretch": [
  "assets/ex-avatar/Dynamic_Chest_Stretch_0.webp",
  "assets/ex-avatar/Dynamic_Chest_Stretch_1.webp"
 ],
 "External_Rotation_with_Band": [
  "assets/ex-avatar/External_Rotation_with_Band_0.webp",
  "assets/ex-avatar/External_Rotation_with_Band_1.webp"
 ],
 "Face_Pull": [
  "assets/ex-avatar/Face_Pull_0.webp",
  "assets/ex-avatar/Face_Pull_1.webp"
 ],
 "Front_Dumbbell_Raise": [
  "assets/ex-avatar/Front_Dumbbell_Raise_0.webp",
  "assets/ex-avatar/Front_Dumbbell_Raise_1.webp"
 ],
 "Goblet_Squat": [
  "assets/ex-avatar/Goblet_Squat_0.webp",
  "assets/ex-avatar/Goblet_Squat_1.webp"
 ],
 "Hammer_Curls": [
  "assets/ex-avatar/Hammer_Curls_0.webp",
  "assets/ex-avatar/Hammer_Curls_1.webp"
 ],
 "Hamstring_Stretch": [
  "assets/ex-avatar/Hamstring_Stretch_0.webp",
  "assets/ex-avatar/Hamstring_Stretch_1.webp"
 ],
 "Incline_Dumbbell_Curl": [
  "assets/ex-avatar/Incline_Dumbbell_Curl_0.webp",
  "assets/ex-avatar/Incline_Dumbbell_Curl_1.webp"
 ],
 "Incline_Dumbbell_Press": [
  "assets/ex-avatar/Incline_Dumbbell_Press_0.webp",
  "assets/ex-avatar/Incline_Dumbbell_Press_1.webp"
 ],
 "Jackknife_Sit-Up": [
  "assets/ex-avatar/Jackknife_Sit-Up_0.webp",
  "assets/ex-avatar/Jackknife_Sit-Up_1.webp"
 ],
 "One-Arm_Dumbbell_Row": [
  "assets/ex-avatar/One-Arm_Dumbbell_Row_0.webp",
  "assets/ex-avatar/One-Arm_Dumbbell_Row_1.webp"
 ],
 "Plank": [
  "assets/ex-avatar/Plank_0.webp",
  "assets/ex-avatar/Plank_1.webp"
 ],
 "Pushups": [
  "assets/ex-avatar/Pushups_0.webp",
  "assets/ex-avatar/Pushups_1.webp"
 ],
 "Reverse_Grip_Bent-Over_Rows": [
  "assets/ex-avatar/Reverse_Grip_Bent-Over_Rows_0.webp",
  "assets/ex-avatar/Reverse_Grip_Bent-Over_Rows_1.webp"
 ],
 "Romanian_Deadlift": [
  "assets/ex-avatar/Romanian_Deadlift_0.webp",
  "assets/ex-avatar/Romanian_Deadlift_1.webp"
 ],
 "Seated_Bent-Over_Rear_Delt_Raise": [
  "assets/ex-avatar/Seated_Bent-Over_Rear_Delt_Raise_0.webp",
  "assets/ex-avatar/Seated_Bent-Over_Rear_Delt_Raise_1.webp"
 ],
 "Shoulder_Circles": [
  "assets/ex-avatar/Shoulder_Circles_0.webp",
  "assets/ex-avatar/Shoulder_Circles_1.webp"
 ],
 "Side_Lateral_Raise": [
  "assets/ex-avatar/Side_Lateral_Raise_0.webp",
  "assets/ex-avatar/Side_Lateral_Raise_1.webp"
 ],
 "Split_Squat_with_Dumbbells": [
  "assets/ex-avatar/Split_Squat_with_Dumbbells_0.webp",
  "assets/ex-avatar/Split_Squat_with_Dumbbells_1.webp"
 ],
 "Standing_Dumbbell_Triceps_Extension": [
  "assets/ex-avatar/Standing_Dumbbell_Triceps_Extension_0.webp",
  "assets/ex-avatar/Standing_Dumbbell_Triceps_Extension_1.webp"
 ],
 "Walking_Treadmill": [
  "assets/ex-avatar/Walking_Treadmill_0.webp",
  "assets/ex-avatar/Walking_Treadmill_1.webp"
 ],
 "Weighted_Crunches": [
  "assets/ex-avatar/Weighted_Crunches_0.webp",
  "assets/ex-avatar/Weighted_Crunches_1.webp"
 ],
 "__curl": [
  "assets/ex-avatar/__curl_0.webp",
  "assets/ex-avatar/__curl_1.webp"
 ]
};
if(typeof module!=='undefined')module.exports=EXERCISE_AVATAR_IMAGES;
