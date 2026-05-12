//generators

import { receive_weather_response, send_weather_request } from "./weatherType";
import {call,put,takeEvery} from 'redux-saga/effects'
import axios from "axios";
import { receiveWeatherError, receiveWeatherResponse } from "./weatherAction";

const getWeatherRequest=(query)=>{
    return axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${query}&units=metric&appid=7a12e0b6f4228aec3ddf5bc1f4f6ff0f`)
}
//بچای Then catch استفاده میشه
// تایپ اون اکشن رو رداکس ساگا از پایین فرستاده
function* handleGetWeather(action){
    try{
        //یک درخواست را از متدی که ریداکس ساگا بهمون میده رو میره و اجازع میدع از اون استفاده بکنیم و ریکوعست را به سمت سرور میفرسته
        const response= yield call(getWeatherRequest , action.payload)
        //دیتا دریافت میشه
        //اکشن بعد از رسپانس
            yield put(receiveWeatherResponse(response.data))
    }catch(error){
        yield put(receiveWeatherError(error.message ))
    }
}

// بشین و تماشا کن ببین اون اکشن ای که میگم کی صدا زده میشه و بعد کارتو شروع کن
export function* watcherSaga(){
    // منتظر چه تایپی از اکشن شماباشم؟
    //جواب: send_weather_request 
    //درواقع میگه هروقت اکشنی فراخوانی شد که تایپش send_weather_request بود تو برو اون جنریتور رو صدا بزن
 yield takeEvery(send_weather_request, handleGetWeather)
}

//نکته:
//در takeEvery هر چقدر درخواست بفرستیم ارسال میشه.
//میخوایم یک درخواست تکراری اینطوری سرور رو مشغول نکنه
 yield takeLatest(send_weather_request, handleGetWeather)
