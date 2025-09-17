import { HttpEvent, HttpHandlerFn , HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize, Observable } from 'rxjs';
import { LoadingServiceTsService } from '../LoadingSrcService/loading-service.ts.service';


export const handleInteceptorTsService

  //constructor(public loading: LoadingServiceTsService) { }

  =(req: HttpRequest<any>, next: HttpHandlerFn ): Observable<HttpEvent<any>> => {
    console.log("inside the innterceptors?")
      const loading = inject(LoadingServiceTsService);
      if(!req.headers.get('backgroundRequest') && req.headers.get('backgroundRequest')!='true')
          {
            console.log("inside interceptor if")
            loading.startEvent();
          }
          else{
            console.log("inside interceptor else")
            loading.eventCount--;
          }
      return next(req).pipe(
        finalize(()=>{
          if(!req.headers.get('backgroundRequest') && req.headers.get('backgroundRequest')!='true')
          {
            console.log("inside interceptor if")
            loading.endEvent();
          }
          else{
            console.log("inside interceptor else")
            loading.eventCount++;
          }
        })
      );
  }

